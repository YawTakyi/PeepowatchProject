from decimal import Decimal
from rest_framework.views import APIView
from campaign.models import Campaign, MessageOrganizer
from campaign.serializers import CampaignSerializer, MessageOrganizerSerializer
from rest_framework.response import Response
from rest_framework import status
from rest_framework import authentication, permissions
from payments.models import Payment
from payments.models import PaymentTransaction
from payments.serializers import PaymentSerializer
from payments.serializers import PaymentTransactionSerializer
from django.core.mail import send_mail
from django.conf import settings
from accounts.models import CustomUser
from rest_framework.permissions import AllowAny
from rest_framework.permissions import IsAuthenticated
from django.db.models import Sum
from withdrawal.models import Withdrawal


# Create your views here.

class CampaignCreateView(APIView):
    permission_classes = [permissions.IsAuthenticated]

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

    def send_admin_email_for_approval(self, email, full_name):
        subject = 'New Campaign Created'
        message = (
            f'Hi Admin,\n\n'
            f'{full_name} with email {email} has created a campaign that is awaiting your approval.\n\n'
            'Thank you.'
        )
        from_email = settings.EMAIL_HOST_USER
        recipient_list = [from_email]  # Send to the admin's email

        send_mail(subject, message, from_email, recipient_list)

    def post(self, request):
        user = request.user
        # Handle POST request with image upload
        new_image = request.FILES.get('image')
        if not new_image:
            return Response({'message': "Image is required"}, status=status.HTTP_400_BAD_REQUEST)

        campaign_name = request.data.get('campaign_name')
        full_name = f"{user.first_name} {user.last_name}"
        email = user.email

        # Check if a campaign with the same name already exists
        if Campaign.objects.filter(campaign_name=campaign_name).exists():
            return Response({'message': "A campaign with the same name already exists"}, status=status.HTTP_400_BAD_REQUEST)

        # Create campaign using the data provided
        campaign = Campaign.objects.create(
            campaign_name=campaign_name,
            campaign_intro=request.data.get('campaign_intro'),
            campaign_description=request.data.get('campaign_description'),
            funding_goal=int(request.data.get('funding_goal')),
            image=new_image,
            user=user  # Assign the user to the campaign
        )
        self.send_creator_email(email, full_name)
        self.send_admin_email_for_approval(email, full_name)
        serializer = CampaignSerializer(campaign)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    

class CampaignView(APIView):


    def get(self, request):
        campaigns = Campaign.objects.filter(status='approved')
        campaign_data = []

        for campaign in campaigns:
            total_donations = PaymentTransaction.objects.filter(campaign=campaign, status__in=['COMPLETED']).aggregate(Sum('amount'))['amount__sum'] or 0
            funding_progress = min((total_donations / campaign.funding_goal) * 100, 100)
            serializer = CampaignSerializer(campaign, context={'total_donations': total_donations, 'funding_progress': funding_progress})
            campaign_data.append(serializer.data)

        return Response(campaign_data, status=status.HTTP_200_OK)
    

class CampaignDetailView(APIView):
    def get(self, request, pk):
        try:
            campaign = Campaign.objects.get(id=pk)
            total_donations = PaymentTransaction.objects.filter(campaign=campaign, status__in=['COMPLETED']).aggregate(Sum('amount'))['amount__sum'] or 0
            funding_progress = min((total_donations / campaign.funding_goal) * 100, 100)
            serializer = CampaignSerializer(campaign, context={'total_donations': total_donations, 'funding_progress': funding_progress})
            return Response(serializer.data)
        except Campaign.DoesNotExist:
            return Response({'detail': 'Campaign not found'}, status=status.HTTP_404_NOT_FOUND)
        except Exception as e:
            return Response({'detail': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        
    
class DonateView(APIView):
    def get(self, request, pk):
        donations = PaymentTransaction.objects.filter(campaign=pk, status__in=["COMPLETED"]).order_by("-created_at")
        if donations.exists():
            serializer = PaymentTransactionSerializer(donations, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
        else:
            return Response({"message": "No completed donations found for this campaign."}, status=status.HTTP_404_NOT_FOUND)


class UserDonationsView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        try:
            user = request.user
            payments = PaymentTransaction.objects.filter(user=user)
            serializer = PaymentTransactionSerializer(payments, many=True)
            return Response(serializer.data)
        except Exception as e:
            return Response({'detail': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class CampaignDeleteView(APIView):

    permission_classes = [permissions.IsAuthenticated]

    def delete(self, request, pk):
        try:
            campaign = Campaign.objects.get(id=pk)
            campaign.delete()
            return Response({"detail": "Campaign successfully deleted."}, status=status.HTTP_204_NO_CONTENT)
        except:
            return Response({"detail": "Not found."}, status=status.HTTP_404_NOT_FOUND)


class CampaignEditView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def put(self, request, pk):
        try:
            campaign = Campaign.objects.get(id=pk)
        except Campaign.DoesNotExist:
            return Response({'detail': 'Campaign not found.'}, status=status.HTTP_404_NOT_FOUND)
        
        serializer = CampaignSerializer(campaign, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        else:
            return Response({"detail": serializer.errors}, status=status.HTTP_400_BAD_REQUEST)


class MessageToOrganizerView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        name = request.data.get('name')
        sender_email = request.data.get('email')
        message_text = request.data.get('message')
        campaign = request.data.get('campaign')
        organizer_email = request.data.get('organizerEmail')

        # Validate the data
        if not name or not sender_email or not message_text:
            return Response({'error': 'All fields are required'}, status=status.HTTP_400_BAD_REQUEST)

        # Save the message to the database
        campaign_instance = Campaign.objects.get(id=campaign) 
        MessageOrganizer.objects.create(name=name, email=sender_email, message=message_text, campaign=campaign_instance)
       
        # Send email
        send_mail(
            'New Message from a Peepowatch',
            f'You have received a new message from {name}:\n\n{message_text}',
            sender_email,  # Replace with your email
            [organizer_email],  # Wrap organizer_email in a list or tuple
            fail_silently=True,
        )

        return Response({'success': True}, status=status.HTTP_201_CREATED)
    

class CampaignStatsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, campaign_id, *args, **kwargs):
        campaign = Campaign.objects.get(id=campaign_id)
        if not (campaign.user == request.user or campaign.team_members.filter(user=request.user, is_withdrawal=True).exists()):
            return Response({"detail": "You do not have permission to view this campaign's stats."}, status=403)

        total_donations = campaign.get_total_donations()
        total_withdrawals = campaign.get_total_withdrawals()
        # Convert total_withdrawals to Decimal if it's not already
        total_withdrawals_decimal = Decimal(total_withdrawals)

        # Perform arithmetic operation
        remaining_donations = total_donations - total_withdrawals_decimal
        most_recent_donation = campaign.get_most_recent_donation()

        data = {
            "total_donations": total_donations,
            "total_withdrawals": total_withdrawals,
            "remaining_donations": remaining_donations,
            "most_recent_donation": most_recent_donation.amount if most_recent_donation else 0
        }

        return Response(data, status=200)


class CampaignWithdrawalsView(APIView):

    def get(self, request, campaign_id, *args, **kwargs):
        try:
            campaign = Campaign.objects.get(id=campaign_id)
        except Campaign.DoesNotExist:
            return Response({"error": "Campaign not found"}, status=status.HTTP_404_NOT_FOUND)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

        try:
            withdrawals = Withdrawal.objects.filter(campaign=campaign)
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
        


