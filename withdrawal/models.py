# withdrawal/models.py

from django.db import models
from django.utils import timezone
from accounts.models import CustomUser
from campaign.models import Campaign
from patron.models import PatronCampaign


class Withdrawal(models.Model):
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE)
    campaign = models.ForeignKey(Campaign, related_name='withdrawals', on_delete=models.CASCADE, null=True, blank=True)
    patron_campaign = models.ForeignKey(PatronCampaign, related_name='withdrawals', on_delete=models.CASCADE, null=True, blank=True)
    amount = models.DecimalField(max_digits=14, decimal_places=2)
    withdrawal_method = models.CharField(max_length=50, choices=(('mobile_money', 'Mobile Money'), ('bank', 'Bank')))
    mobile_money_provider = models.CharField(max_length=50, choices=(('MTN', 'MTN'), ('AirtelTigo', 'AirtelTigo')), null=True, blank=True)
    bank_name = models.CharField(max_length=100, null=True, blank=True)
    account_number = models.CharField(max_length=50, null=True, blank=True)
    purpose = models.TextField()
    date_created = models.DateTimeField(default=timezone.now)

    def __str__(self):
        return f"Withdrawal: {self.amount}"