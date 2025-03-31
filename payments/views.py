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
    if request.method == "POST":
        try:
            amount = Decimal(request.data.get('amount'))
            email = request.data.get('email')
            phone = request.data.get('phonenumber')
            name = request.data.get('fullName')
            anonymous = request.data.get('anonymous')

            if isinstance(anonymous, str):
                anonymous = anonymous.lower() == 'true'

            currency = 'GHS'
            campaign_id = int(pk)

            if request.user.is_authenticated:
                user = request.user
                if anonymous:
                    name = 'Anonymous'
            else:
                user = None
                if anonymous:
                    name = 'Anonymous'

            campaign_instance = get_object_or_404(Campaign, id=campaign_id)

            paystack = Paystack()

            # Create the Payment object to get a reference
            payment = Payment.objects.create(
                amount=amount, 
                email=email, 
                user=user, 
                phone=phone, 
                name=name, 
                currency=currency, 
                campaign=campaign_instance
            )

            # Build the callback URL with the actual reference
            callback_url = request.build_absolute_uri(reverse("verify_payment"))

            # Initialize the transaction with the callback URL
            response = paystack.initialize_transaction(amount, email, callback_url, payment.ref)
            if response.status_code == 200:
                data = response.json()
                authorization_url = data["data"]["authorization_url"]
                access_code = data["data"]["access_code"]
                reference = data["data"]["reference"]

                payment.ref = reference
                payment.save()

                response_data = {
                    "status": True,
                    "message": "Authorization URL created",
                    "data": {
                        "authorization_url": authorization_url,
                        "access_code": access_code,
                        "reference": reference,
                        "payment_id": payment.id,
                    },
                }
                return Response(response_data, status=status.HTTP_200_OK)
            else:
                error_message = response.json().get("message", "Error initiating payment with Paystack")
                return Response({"error": error_message}, status=response.status_code)

        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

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
