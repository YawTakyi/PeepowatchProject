from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework import status
from campaign.models import Campaign
from patron.models import PatronCampaign
from django.core.mail import send_mail
from django.conf import settings
from rest_framework.permissions import BasePermission

class IsSuperUser(BasePermission):
    def has_permission(self, request, view):
        is_superuser = bool(request.user and request.user.is_authenticated and request.user.is_superuser)
        if not is_superuser:
            print(f"User is_superuser: {request.user.is_superuser} | is_authenticated: {request.user.is_authenticated} | User: {request.user}")
        return is_superuser
    

class AdminCampaignListView(APIView):
    permission_classes = [IsAuthenticated, IsSuperUser]

    def get(self, request):
        campaigns = Campaign.objects.all().values('id', 'campaign_name', 'funding_goal', 'campaign_description', 'status', 'created_at', 'image', 'user__first_name', 'user__last_name', 'user__email')
        for campaign in campaigns:
            campaign['type'] = "campaign"  # Or campaign['type'] = Campaign.objects.get(id=campaign['id']).get_campaign_type()

        patron_campaigns = PatronCampaign.objects.all().values('id', 'name_of_cause', 'description_of_cause', 'funding_amount', 'introduction_of_cause', 'status', 'created_at', 'image', 'user__first_name', 'user__last_name', 'user__email')
        for patron_campaign in patron_campaigns:
            patron_campaign['type'] = "patron_campaign"  # Or campaign['type'] = Campaign.objects.get(id=campaign['id']).get_campaign_type()

        return Response({
            'campaigns': list(campaigns),
            'patron_campaigns': list(patron_campaigns),
        })

class UpdateCampaignStatusView(APIView):

    def send_creator_email(self, email, full_name, status):
        if status == "approved":
            subject = 'Thank You for Creating a Campaign'
            message = (
                f'Hi {full_name},\n\n'
                'Your campaign has been approved. Log in to share it with friends and family.\n\n'
                'Thank you!'
            )
        elif status == "rejected":
            subject = 'Campaign Rejected'
            message = (
                f'Hi {full_name},\n\n'
                'We regret to inform you that your campaign has been rejected. '
                'Please contact support for further information.\n\n'
                'Thank you.'
            )
        from_email = settings.EMAIL_HOST_USER
        send_mail(subject, message, from_email, [email])

    def send_admin_email(self, email, full_name, status):
        if status == "approved":
            subject = 'Campaign Approved'
            message = (
                f'Hi Admin,\n\n'
                f'{full_name} with email {email} has had their campaign approved.\n\n'
                'Thank you!'
            )
        elif status == "rejected":
            subject = 'Campaign Rejected'
            message = (
                f'Hi Admin,\n\n'
                f'{full_name} with email {email} has had their campaign rejected.\n\n'
                'Thank you!'
            )
        from_email = settings.EMAIL_HOST_USER
        send_mail(subject, message, from_email, [from_email])

    def post(self, request, campaign_id):
        campaign_type = request.data.get('campaign_type')
        fname = request.data.get('fname')
        lname = request.data.get('lname') 
        email = request.data.get('email')
        full_name = f"{fname} {lname}"
        
        try:
            if campaign_type == "campaign":
                campaign = Campaign.objects.get(id=campaign_id)
            elif campaign_type == "patron_campaign":
                campaign = PatronCampaign.objects.get(id=campaign_id)
        except Campaign.DoesNotExist:
            return Response({'error': 'Campaign not found'}, status=status.HTTP_404_NOT_FOUND)

        status = request.data.get('status')
        if status not in ['in_review', 'approved', 'rejected']:
            return Response({'error': 'Invalid status'}, status=status.HTTP_400_BAD_REQUEST)

        campaign.status = status
        campaign.save()

        # Send emails to both the creator and admin based on the status
        if status in ["approved", "rejected"]:
            self.send_creator_email(email, full_name, status)
            self.send_admin_email(email, full_name, status)

        return Response({'success': 'Status updated'})


class UpdatePatronCampaignStatusView(APIView):
    permission_classes = [IsAdminUser]

    def post(self, request, campaign_id):
        try:
            campaign = PatronCampaign.objects.get(id=campaign_id)
        except PatronCampaign.DoesNotExist:
            return Response({'error': 'Campaign not found'}, status=status.HTTP_404_NOT_FOUND)
        
        status = request.data.get('status')
        if status not in ['in_review', 'approved', 'rejected']:
            return Response({'error': 'Invalid status'}, status=status.HTTP_400_BAD_REQUEST)
        
        campaign.status = status
        campaign.save()
        return Response({'success': 'Status updated'})
# Similarly, create UpdatePatronCampaignStatusView for PatronCampaign
