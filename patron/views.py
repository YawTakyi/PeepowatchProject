import uuid
from django.shortcuts import get_object_or_404, redirect
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from django.urls import reverse
from django.core.mail import send_mail
from withdrawal.models import Withdrawal
from .models import PatronCampaign
from .serializers import PatronCampaignSerializer
import requests
import json
from django.conf import settings
from rest_framework.parsers import MultiPartParser, FormParser
from django.db.models import Sum
from rest_framework.views import APIView
from payments.models import PaymentTransaction
from accounts.models import CustomUser


class PatronCampaignCreateView(generics.CreateAPIView):
    queryset = PatronCampaign.objects.all()
    serializer_class = PatronCampaignSerializer
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = (MultiPartParser, FormParser)

    def send_creator_email(self, email, full_name):
        subject = 'Thank You for Creating a Campaign'
        message = (
        f'Hi {full_name},'
        'Thank you for creating a campaign with us. '
        'Your campaign will be reviewed before we make any decisions. '
        'We will notify you once the review process is complete.'
        )
        from_email = settings.EMAIL_HOST_USER
        send_mail(subject, message, from_email, [email])

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        user = request.user
        full_name = f"{user.first_name} {user.last_name}"
        email = user.email
        if serializer.is_valid():
            self.perform_create(serializer)
            self.send_creator_email(email, full_name)
            headers = self.get_success_headers(serializer.data)
            return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user, active=False)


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
@permission_classes([permissions.IsAuthenticated])
def initiate_payment(request, pk):
    if request.method == "POST":
        try:
            user = request.user
            amount = request.data.get('funding_amount')
            email = request.data.get('email')
            phone = request.data.get('phone')
            name = request.data.get('entity_name')
            currency='GHS'
            campaign_instance = get_object_or_404(PatronCampaign, id=pk)

            amount = campaign_instance.funding_amount
            email = request.user.email

            paystack = Paystack()

            # Create the Payment object to get a reference
            payment = Payment.objects.create(
                amount=amount, 
                email=email, 
                user=user, 
                phone=phone, 
                name=name, 
                currency=currency, 
                patron_campaign=campaign_instance
            )

            # Build the callback URL with the actual reference
            callback_url = request.build_absolute_uri(reverse("verify_patron_payment", kwargs={"pk": campaign_instance.id}))

            # Initialize the transaction with the callback URL
            response = paystack.initialize_transaction(amount, email, callback_url, payment.ref)
            if response.status_code == 200:
                data = response.json()
                authorization_url = data["data"]["authorization_url"]
                access_code = data["data"]["access_code"]
                reference = data["data"]["reference"]

                # Log the reference for debugging
                print(f"Initiated payment with reference: {reference}")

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
def verify_patron_payment(request, pk):
    try:
        ref = request.GET.get("reference")
        campaign_instance = PatronCampaign.objects.get(id=pk)  # Ensure the reference matches

        paystack = Paystack()
        headers = {
            "Authorization": f"Bearer {paystack.PAYSTACK_SK}",
            "Content-Type": "application/json",
        }
        response = requests.get(paystack.base_url + f"transaction/verify/{ref}", headers=headers)

        if response.status_code == 200:
            data = response.json()
            if data["data"]["status"] == "success":
                campaign_instance.active = True
                campaign_instance.save()
                frontend_url = " http://localhost:3000/"
                return redirect(frontend_url)  # redirect to the frontend
                # return Response({'message': 'Payment verified successfully.'}, status=status.HTTP_200_OK)
            else:
                return Response({'message': 'Payment verification failed.'}, status=status.HTTP_400_BAD_REQUEST)
        else:
            return Response({'message': 'Error verifying payment.'}, status=response.status_code)

    except PatronCampaign.DoesNotExist:
        return Response({'message': 'Campaign not found.'}, status=status.HTTP_404_NOT_FOUND)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)


    
class PatronCampaignView(APIView):
    def get(self, request):
        # Filter the PatronCampaigns to only include those where is_active is True
        patron_campaigns = PatronCampaign.objects.filter(active=True, status='approved')
        patron_campaign_data = []

        # Serialize each active PatronCampaign and add to the response data list
        for patron_campaign in patron_campaigns:
            serializer = PatronCampaignSerializer(patron_campaign)
            patron_campaign_data.append(serializer.data)

        # Return the serialized data with a 200 OK status
        return Response(patron_campaign_data, status=status.HTTP_200_OK)

class PatronCampaignDetailView(APIView):
    def get(self, request, pk):
        try:
            patron_campaign = PatronCampaign.objects.get(id=pk)
            serializer = PatronCampaignSerializer(patron_campaign)
            return Response(serializer.data)
        except PatronCampaign.DoesNotExist:
            return Response({'detail': 'Campaign not found'}, status=status.HTTP_404_NOT_FOUND)
        except Exception as e:
            return Response({'detail': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class PatronCampaignEditView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def put(self, request, pk):
        try:
            patron_campaign = PatronCampaign.objects.get(id=pk)
        except PatronCampaign.DoesNotExist:
            return Response({'detail': 'Campaign not found.'}, status=status.HTTP_404_NOT_FOUND)
        
        serializer = PatronCampaignSerializer(patron_campaign, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        else:
            return Response({"detail": serializer.errors}, status=status.HTTP_400_BAD_REQUEST)
        



class PatronCampaignStatsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, campaign_id, *args, **kwargs):
        try:
            campaign = PatronCampaign.objects.get(id=campaign_id)
        except PatronCampaign.DoesNotExist:
            return Response({"detail": "Campaign not found"}, status=status.HTTP_404_NOT_FOUND)

        if not (campaign.user == request.user or campaign.team_members.filter(user=request.user, is_withdrawal=True).exists()):
            return Response({"detail": "You do not have permission to view this campaign's stats."}, status=status.HTTP_403_FORBIDDEN)

        funding_amount = campaign.funding_amount
        total_withdrawals = campaign.get_total_withdrawals()
        remaining_funds = funding_amount - total_withdrawals
        most_recent_withdrawal = campaign.get_most_recent_withdrawal()

        data = {
            "funding_amount": funding_amount,
            "total_withdrawals": total_withdrawals,
            "remaining_funds": remaining_funds,
            "most_recent_withdrawal": {
                "amount": most_recent_withdrawal.amount if most_recent_withdrawal else 0,
                "date_created": most_recent_withdrawal.date_created if most_recent_withdrawal else None
            }
        }

        return Response(data, status=status.HTTP_200_OK)
    


class PatronCampaignWithdrawalsView(APIView):

    def get(self, request, campaign_id, *args, **kwargs):
        try:
            campaign = PatronCampaign.objects.get(id=campaign_id)
        except PatronCampaign.DoesNotExist:
            return Response({"error": "Campaign not found"}, status=status.HTTP_404_NOT_FOUND)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

        try:
            withdrawals = Withdrawal.objects.filter(patron_campaign=campaign)
            withdrawal_data = []
            for withdrawal in withdrawals:
                withdrawal_info = {
                    "user": f"{withdrawal.user.first_name} {withdrawal.user.last_name}",
                    "amount": withdrawal.amount,
                    "withdrawal_method": withdrawal.withdrawal_method,
                    "purpose": withdrawal.purpose,
                    "date_created": withdrawal.date_created
                }
                withdrawal_data.append(withdrawal_info)

            return Response(withdrawal_data, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)