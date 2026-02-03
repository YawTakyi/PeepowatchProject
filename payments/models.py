from django.db import models
from django.utils import timezone
import secrets
from .paystack import Paystack
from accounts.models import CustomUser
from campaign.models import Campaign
from patron.models import PatronCampaign

class UserWallet(models.Model):
    user = models.OneToOneField(CustomUser, null=True, on_delete=models.CASCADE)
    currency = models.CharField(max_length=50, default='GHS')
    created_at = models.DateTimeField(default=timezone.now, null=True)

    def __str__(self):
        return self.user.__str__()

class Payment(models.Model):
    user = models.ForeignKey(CustomUser, on_delete=models.SET_NULL, null=True, blank=True)
    amount = models.DecimalField(max_digits=10, decimal_places=2)  # Change to DecimalField
    ref = models.CharField(max_length=200, unique=True)
    email = models.EmailField()
    verified = models.BooleanField(default=False)
    date_created = models.DateTimeField(auto_now_add=True)
    name = models.CharField(max_length=100)
    currency = models.CharField(max_length=50)
    phone = models.CharField(max_length=50)
    campaign = models.ForeignKey(Campaign, on_delete=models.CASCADE, null=True, blank=True)
    patron_campaign = models.ForeignKey(PatronCampaign, on_delete=models.CASCADE, null=True, blank=True)
    
    class Meta:
        ordering = ('-date_created',)

    def __str__(self):
        return f"Payment: {self.amount}"

    def save(self, *args, **kwargs):
        while not self.ref:
            ref = secrets.token_urlsafe(50)
            object_with_similar_ref = Payment.objects.filter(ref=ref)
            if not object_with_similar_ref:
                self.ref = ref
        super().save(*args, **kwargs)

    def amount_value(self):
        return int(self.amount * 100)

    def verify_payment(self):
        paystack = Paystack()
        status, result = paystack.verify_payment(self.ref, self.amount_value())
        
        if status and result['data']['amount'] == self.amount_value() and result['data']['status'] == 'success':
            self.verified = True
            self.save()
        return self.verified
    


class PaymentTransaction(models.Model):

    STATUS_CHOICES = (
        ('PENDING', 'Pending'),
        ('SUCCESS', 'Success'),
        ('FAILED', 'Failed'),
    )

    NETWORK_CHOICES = (
        ('MTN', 'MTN'),
        ('AT', 'AirtelTigo'),
        ('TELECEL', 'Telecel'),
    )

    campaign = models.ForeignKey(
        Campaign,
        on_delete=models.CASCADE,
        related_name='payments'
    )

    user = models.ForeignKey(
        CustomUser,
        null=True,
        blank=True,
        on_delete=models.SET_NULL
    )

    is_anonymous = models.BooleanField(default=False)

    full_name = models.CharField(
        max_length=255,
        blank=True,
        null=True
    )

    phone_number = models.CharField(max_length=20)
    patron_campaign = models.ForeignKey(PatronCampaign, on_delete=models.CASCADE, null=True, blank=True)

    network = models.CharField(
        max_length=20,
        choices=NETWORK_CHOICES
    )

    email = models.EmailField(blank=True, null=True)

    amount = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    currency = models.CharField(
        max_length=10,
        default='GHS'
    )

    provider = models.CharField(
        max_length=20,
        default='NALOPAY'
    )

    reference = models.CharField(
        max_length=100,
        unique=True
    )

    provider_order_id = models.CharField(
        max_length=100,
        blank=True,
        null=True
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='PENDING'
    )

    provider_response = models.JSONField(
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
