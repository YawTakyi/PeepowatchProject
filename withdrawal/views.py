from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.exceptions import PermissionDenied
from .serializers import WithdrawalSerializer
from payments.models import Payment
from campaign.models import Campaign
from patron.models import PatronCampaign
from staff.models import TeamMember
from .models import Withdrawal  # Import your Withdrawal model if it's not imported yet
from django.db.models import Sum

import logging

logger = logging.getLogger(__name__)

class WithdrawalCreateView(generics.CreateAPIView):
    serializer_class = WithdrawalSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_total_donations(self, campaign=None, patron_campaign=None):
        if campaign:
            total_donations = Payment.objects.filter(campaign=campaign, verified=True).aggregate(total=Sum('amount'))['total'] or 0
        elif patron_campaign:
            # total_donations = PatronCampaign.objects.filter(patron_campaign=patron_campaign, verified=True).aggregate(total=Sum('funding_amount'))['total'] or 0
            campaign = PatronCampaign.objects.get(id=patron_campaign)
            total_donations = campaign.funding_amount
        return total_donations
    

    def get_total_withdrawn(self, campaign=None, patron_campaign=None):
        if campaign:
            total_withdrawn = Withdrawal.objects.filter(campaign=campaign).aggregate(total=Sum('amount'))['total'] or 0
        elif patron_campaign:
            total_withdrawn = Withdrawal.objects.filter(patron_campaign=patron_campaign).aggregate(total=Sum('amount'))['total'] or 0
        return total_withdrawn

    def post(self, request, *args, **kwargs):
        user = request.user
        data = request.data
        campaign_id = data.get('campaign')
        patron_campaign_id = data.get('campaign')
        campaign_type = data.get("campaignType")
        try:
            if campaign_type == 'campaign':
                patron_campaign_id = None
                campaign = Campaign.objects.get(id=campaign_id)
                if not (campaign.user == user or TeamMember.objects.filter(user=user, campaign=campaign, is_withdrawal=True).exists()):
                    raise PermissionDenied("You do not have permission to withdraw funds from this campaign.")
                
                total_donations = self.get_total_donations(campaign=campaign)
                total_withdrawn = self.get_total_withdrawn(campaign=campaign)
            elif campaign_type == 'patron_campaign':
                campaign_id = None
                patron_campaign = PatronCampaign.objects.get(id=patron_campaign_id)
                if not (patron_campaign.user == user or TeamMember.objects.filter(user=user, patron_campaign=patron_campaign, is_withdrawal=True).exists()):
                    raise PermissionDenied("You do not have permission to withdraw funds from this patron campaign.")
                
                total_donations = self.get_total_donations(patron_campaign=patron_campaign_id)
                total_withdrawn = self.get_total_withdrawn(patron_campaign=patron_campaign)
            else:
                raise PermissionDenied("No campaign specified for withdrawal.")

            remaining_donations = total_donations - total_withdrawn

            if int(data['amount']) > remaining_donations:
                return Response({"detail": "Insufficient funds"}, status=status.HTTP_400_BAD_REQUEST)

            data['user'] = user.pk
            data['campaign'] = campaign_id
            data['patron_campaign'] = patron_campaign_id
            data['withdrawal_method'] = data.get('withdrawalMethod', '')
            data['mobile_money_provider'] = data.get('mobile_money_provider', None)
            data['bank_name'] = data.get('bankName', None)
            data['account_number'] = data.get('accountNumber', None)
            data['purpose'] = data.get('purpose', '')

            serializer = self.get_serializer(data=data)
            if not serializer.is_valid():
                logger.error(f"Serializer errors: {serializer.errors}")
                return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

            serializer.save()

            return Response(serializer.data, status=status.HTTP_201_CREATED)
        
        except (Campaign.DoesNotExist, PatronCampaign.DoesNotExist):
            logger.error(f"Campaign not found: {campaign_id or patron_campaign_id}")
            return Response({"detail": "Campaign not found"}, status=status.HTTP_404_NOT_FOUND)
