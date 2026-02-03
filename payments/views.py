from decimal import Decimal
import json
from django.shortcuts import render, redirect
from django.urls import reverse
import requests
from .models import Payment, UserWallet
from django.conf import settings
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated, IsAdminUser
from rest_framework.views import APIView
from rest_framework import authentication, permissions
from rest_framework import status
from django.contrib.auth.models import AnonymousUser
from django.shortcuts import get_object_or_404
from campaign.models import Campaign
import uuid
from .models import Campaign, PaymentTransaction
from payments.nalopay import (
    generate_payment_token,
    generate_trans_hash,
    create_collection
)
from django.http import JsonResponse, HttpResponse
from django.views.decorators.csrf import csrf_exempt
from django.test import RequestFactory
import logging
import hmac
import hashlib
# from .paystack import Paystack

class Paystack:
    PAYSTACK_SK = settings.PAYSTACK_SECRET_KEY
    base_url = "https://api.paystack.co/"

    def initialize_transaction(self, amount, email, callback_url, reference=None):
        headers = {
            "Authorization": f"Bearer {self.PAYSTACK_SK}",
            "Content-Type": "application/json",
        }
        data = {
            "email": email,
            "amount": int(amount) * 100,  # Paystack expects the amount in kobo
            "callback_url": callback_url,
        }
        if reference:
            data["reference"] = reference
        response = requests.post(self.base_url + "transaction/initialize", headers=headers, data=json.dumps(data))
        return response


@api_view(['POST'])
@permission_classes([AllowAny])
def initiate_payment(request, pk):
    try:
        # -----------------------
        # Extract & normalize input
        # -----------------------
        # Accept both `isAnonymous` (frontend camelCase) and `IsAnonymous` (legacy)
        amount_raw = request.data.get('amount')
        try:
            amount = Decimal(amount_raw)
        except Exception:
            return Response({"success": False, "error": "Invalid or missing amount."}, status=status.HTTP_400_BAD_REQUEST)

        email = request.data.get('email')
        # Allow common phone key variants
        phone = request.data.get('phonenumber') or request.data.get('phoneNumber') or request.data.get('phone')
        name = request.data.get('fullName') or request.data.get('full_name') or ''
        network = request.data.get('network')

        is_anonymous = request.data.get('isAnonymous', request.data.get('IsAnonymous', False))
        if isinstance(is_anonymous, str):
            is_anonymous = is_anonymous.lower() == 'true'

        currency = 'GHS'
        campaign_id = int(pk)

        if request.user.is_authenticated:
            user = request.user
            if is_anonymous:
                name = 'Anonymous'
        else:
            user = None
            if is_anonymous:
                name = 'Anonymous'

        # Basic validations
        if not phone:
            return Response({"success": False, "error": "Missing phone number."}, status=status.HTTP_400_BAD_REQUEST)
        if not network:
            return Response({"success": False, "error": "Missing network."}, status=status.HTTP_400_BAD_REQUEST)

        campaign = get_object_or_404(Campaign, id=int(pk))

        # -----------------------
        # Generate unique reference
        # -----------------------
        reference = f"CF-{campaign.id}-{uuid.uuid4().hex[:10]}"

        # -----------------------
        # CREATE PENDING TRANSACTION (IMPORTANT)
        # -----------------------
        transaction = PaymentTransaction.objects.create(
            campaign=campaign,
            user=request.user if request.user.is_authenticated else None,
            is_anonymous=is_anonymous,
            full_name=name,
            phone_number=phone,
            network=network,
            email=email,
            amount=amount,
            currency="GHS",
            reference=reference,
            status="PENDING"
        )

        # -----------------------
        # STEP 1 — Generate Token
        # -----------------------
        try:
            token = generate_payment_token()
        except Exception as e:
            return Response({"success": False, "error": f"Token generation failed: {str(e)}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

        # -----------------------
        # STEP 2 — Generate trans_hash
        # -----------------------
        trans_hash = generate_trans_hash(
            settings.NALOPAY_MERCHANT_ID,
            phone,
            amount,
            reference
        )

        payload = {
            "merchant_id": settings.NALOPAY_MERCHANT_ID,
            "service_name": "MOMO_TRANSACTION",
            "trans_hash": trans_hash,
            "account_number": phone,
            "account_name": name,
            "network": network,
            "amount": float(amount),
            "reference": reference,
            "callback": settings.NALOPAY_CALLBACK_URL,
            "description": f"Donation for {campaign.campaign_name}",
            "extra_data": {
                "campaign_id": campaign.id,
                "transaction_id": transaction.id,
                "email": email
            }
        }

        try:
            nalopay_response = create_collection(token, payload)
        except Exception as e:
            # Keep transaction but surface provider error
            return Response({"success": False, "error": f"Payment provider error: {str(e)}"}, status=status.HTTP_502_BAD_GATEWAY)

        # -----------------------
        # Update transaction with provider data
        # -----------------------
        transaction.provider_order_id = nalopay_response["data"]["order_id"]
        transaction.provider_response = nalopay_response
        transaction.save(update_fields=["provider_order_id", "provider_response"])

        # -----------------------
        # Response to frontend
        # -----------------------
        return Response({
            "success": True,
            "reference": reference,
            "transaction_id": transaction.id,
            "order_id": nalopay_response["data"]["order_id"],
            "status": nalopay_response["data"]["status"],
            "otp_code": nalopay_response["data"]["otp_code"]
        }, status=status.HTTP_200_OK)

    except Exception as e:
        return Response(
            {"success": False, "error": str(e)},
            status=status.HTTP_400_BAD_REQUEST
        )


@api_view(['GET'])
@permission_classes([AllowAny])  # change to IsAuthenticated if you require auth
def check_payment_status(request, reference):
    try:
        payment = PaymentTransaction.objects.get(reference=reference)  # adapt the lookup field
    except PaymentTransaction.DoesNotExist:
        return Response({'detail': 'Payment not found'}, status=status.HTTP_404_NOT_FOUND)

    return Response({
        'status': (payment.status or '').upper(),       # 'PENDING' | 'COMPLETED' | 'FAILED' | 'INITIATED'
        'reference': payment.reference,
        'amount': str(payment.amount) if hasattr(payment, 'amount') else None,
        # optional: add other fields the frontend might need
    }, status=status.HTTP_200_OK)


@csrf_exempt
@permission_classes([AllowAny])
def payment_callback(request):
    """Handle NaloPay callback/webhook.

    - Accepts HEAD/GET for provider validation (returns 200)
    - Verifies optional HMAC signature header (configurable)
    - Safely parses JSON payload, finds the corresponding PaymentTransaction
      by `order_id` or `reference`, updates its status and `provider_response`.
    """
    logger = logging.getLogger(__name__)

    # Allow NALO validation (HEAD / GET)
    if request.method in ["GET", "HEAD"]:
        return HttpResponse(status=200)

    # Real webhook call (POST)
    if request.method == "POST":
        raw_body = request.body or b""
        try:
            data = json.loads(raw_body.decode("utf-8") if isinstance(raw_body, (bytes, bytearray)) else raw_body)
        except Exception as e:
            logger.warning("Malformed JSON in NaloPay callback: %s", e)
            return JsonResponse({"received": False, "error": "malformed JSON"}, status=400)

        # Optional: verify signature header if configured
        header_name = getattr(settings, 'NALOPAY_SIGNATURE_HEADER', 'X-NALO-SIGNATURE')
        signature = request.headers.get(header_name) or request.META.get('HTTP_' + header_name.upper().replace('-', '_'))
        secret = getattr(settings, 'NALOPAY_SECRET_KEY', None)
        if signature and secret:
            expected = hmac.new(secret.encode(), raw_body, hashlib.sha256).hexdigest()
            if not hmac.compare_digest(expected, signature):
                logger.warning("Invalid NaloPay signature. Received %s expected %s", signature, expected)
                return HttpResponse(status=403)

        logger.info("NALO CALLBACK: %s", data)

        # Locate transaction by provider order id or our internal reference
        order_id = data.get('order_id') or data.get('data', {}).get('order_id')
        reference = data.get('reference') or data.get('data', {}).get('reference')

        transaction = None
        if order_id:
            try:
                transaction = PaymentTransaction.objects.get(provider_order_id=str(order_id))
            except PaymentTransaction.DoesNotExist:
                transaction = None

        if not transaction and reference:
            try:
                transaction = PaymentTransaction.objects.get(reference=str(reference))
            except PaymentTransaction.DoesNotExist:
                transaction = None

        if not transaction:
            logger.warning("PaymentTransaction not found for order_id=%s reference=%s", order_id, reference)
            return JsonResponse({"received": False, "error": "transaction not found"}, status=404)

        # Map provider status to local status
        provider_status = (data.get('status') or data.get('data', {}).get('status') or '').upper()
        if provider_status in ('SUCCESS', 'COMPLETED', 'SUCCESSFUL'):
            transaction.status = 'SUCCESS'
        elif provider_status in ('FAILED', 'ERROR', 'DECLINED'):
            transaction.status = 'FAILED'
        else:
            transaction.status = 'PENDING'

        transaction.provider_response = data
        transaction.provider_order_id = transaction.provider_order_id or order_id
        transaction.save(update_fields=['status', 'provider_response', 'provider_order_id'])

        return JsonResponse({"received": True}, status=200)

    return HttpResponse(status=200)

# @api_view(['POST'])
# @permission_classes([AllowAny])
# def initiate_payment(request, pk):
#     if request.method == "POST":
#         try:
#             amount = Decimal(request.data.get('amount'))
#             email = request.data.get('email')
#             phone = request.data.get('phonenumber')
#             name = request.data.get('fullName')
#             anonymous = request.data.get('anonymous')

#             if isinstance(anonymous, str):
#                 anonymous = anonymous.lower() == 'true'

#             currency = 'GHS'
#             campaign_id = int(pk)

#             if request.user.is_authenticated:
#                 user = request.user
#                 if anonymous:
#                     name = 'Anonymous'
#             else:
#                 user = None
#                 if anonymous:
#                     name = 'Anonymous'

#             campaign_instance = get_object_or_404(Campaign, id=campaign_id)

#             paystack = Paystack()

#             # Create the Payment object to get a reference
#             payment = Payment.objects.create(
#                 amount=amount, 
#                 email=email, 
#                 user=user, 
#                 phone=phone, 
#                 name=name, 
#                 currency=currency, 
#                 campaign=campaign_instance
#             )

#             # Build the callback URL with the actual reference
#             callback_url = request.build_absolute_uri(reverse("verify_payment"))

#             # Initialize the transaction with the callback URL
#             response = paystack.initialize_transaction(amount, email, callback_url, payment.ref)
#             if response.status_code == 200:
#                 data = response.json()
#                 authorization_url = data["data"]["authorization_url"]
#                 access_code = data["data"]["access_code"]
#                 reference = data["data"]["reference"]

#                 payment.ref = reference
#                 payment.save()

#                 response_data = {
#                     "status": True,
#                     "message": "Authorization URL created",
#                     "data": {
#                         "authorization_url": authorization_url,
#                         "access_code": access_code,
#                         "reference": reference,
#                         "payment_id": payment.id,
#                     },
#                 }
#                 return Response(response_data, status=status.HTTP_200_OK)
#             else:
#                 error_message = response.json().get("message", "Error initiating payment with Paystack")
#                 return Response({"error": error_message}, status=response.status_code)

#         except Exception as e:
#             return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

@api_view(["GET"])
@permission_classes([AllowAny])
def verify_payment(request):
    try:
        # Log the reference for debugging
        ref = request.GET.get("reference")
        payment = Payment.objects.get(ref=ref)
        verified = payment.verify_payment()

        if verified:
            # Perform necessary actions for successful payment verification
            if request.user.is_authenticated:
                user_id = request.user.id
                user_wallet = UserWallet.objects.get(user_id=user_id)
            else:
                user_wallet = None

            if user_wallet:
                user_wallet.balance += payment.amount
                user_wallet.save()

            # Redirect back to the donation page
            return redirect('donations/')  # Adjust the URL as needed

        else:
            return Response({'message': 'Payment verification failed.'}, status=status.HTTP_400_BAD_REQUEST)

    except Payment.DoesNotExist:
        return Response({'message': 'Payment not found.'}, status=status.HTTP_404_NOT_FOUND)
    except UserWallet.DoesNotExist:
        return Response({'message': 'User wallet not found.'}, status=status.HTTP_404_NOT_FOUND)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)


class CheckTokenValidation(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        return Response("Token is Valid", status=status.HTTP_200_OK)


# Development helper to simulate NaloPay callbacks locally without external webhooks
@api_view(['POST'])
@permission_classes([AllowAny])
def trigger_callback(request):
    if not settings.DEBUG:
        return Response({"success": False, "error": "Not allowed in production."}, status=status.HTTP_403_FORBIDDEN)

    tx_id = request.data.get('transaction_id') or request.data.get('id')
    order_id = request.data.get('order_id')
    reference = request.data.get('reference')
    status_override = 'COMPLETED'

    transaction = None
    if tx_id:
        try:
            transaction = PaymentTransaction.objects.get(id=int(tx_id))
        except Exception:
            transaction = None

    if not transaction and order_id:
        try:
            transaction = PaymentTransaction.objects.get(provider_order_id=str(order_id))
        except Exception:
            transaction = None

    if not transaction and reference:
        try:
            transaction = PaymentTransaction.objects.get(reference=str(reference))
        except Exception:
            transaction = None

    if not transaction:
        return Response({"success": False, "error": "transaction not found"}, status=status.HTTP_404_NOT_FOUND)

    payload = {
        "data": {
            "order_id": transaction.provider_order_id or f"SIM-{transaction.id}",
            "reference": transaction.reference,
            "status": status_override,
            "amount": float(transaction.amount)
        },
        "order_id": transaction.provider_order_id or f"SIM-{transaction.id}",
        "reference": transaction.reference,
        "status": status_override
    }

    raw_body = json.dumps(payload).encode('utf-8')

    # Compute signature if secret exists
    signature = None
    secret = getattr(settings, 'NALOPAY_SECRET_KEY', None)
    if secret:
        signature = hmac.new(secret.encode(), raw_body, hashlib.sha256).hexdigest()

    # Use RequestFactory to post internally to our callback view
    rf = RequestFactory()
    header_name = getattr(settings, 'NALOPAY_SIGNATURE_HEADER', 'X-NALO-SIGNATURE')
    http_header = 'HTTP_' + header_name.upper().replace('-', '_')
    extra = {http_header: signature} if signature else {}
    req = rf.post('/payment-callback', data=raw_body, content_type='application/json', **extra)

    # Call payment_callback directly and return its response status and payload
    resp = payment_callback(req)

    return Response({"success": True, "callback_status": resp.status_code, "payload": payload}, status=resp.status_code)
