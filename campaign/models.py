
from django.db import models
from django.utils import timezone
from django.utils.text import slugify
from accounts.models import CustomUser

class Campaign(models.Model):
    campaign_name = models.CharField(max_length=150)
    campaign_intro = models.CharField(max_length=150)
    campaign_description = models.CharField(max_length=1000)
    funding_goal = models.DecimalField(max_digits=14, decimal_places=2)
    image = models.ImageField(upload_to='images/')
    user = models.ForeignKey(CustomUser, related_name='campaigns', on_delete=models.CASCADE, null=True, blank=True)
    created_at = models.DateTimeField(default=timezone.now)
    slug = models.SlugField(max_length=255, unique=True, editable=False, null=True)
    STATUS_CHOICES = (
        ('in_review', 'In Review'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
    )
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='in_review')
    def save(self, *args, **kwargs):
        self.slug = slugify(self.campaign_name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.campaign_name

    def get_total_donations(self):
        from payments.models import Payment  # Local import to avoid circular dependency
        return Payment.objects.filter(campaign=self, verified=True).aggregate(total=models.Sum('amount'))['total'] or 0

    def get_total_withdrawals(self):
        from withdrawal.models import Withdrawal  # Local import to avoid circular dependency
        return Withdrawal.objects.filter(campaign=self).aggregate(total=models.Sum('amount'))['total'] or 0

    def get_most_recent_donation(self):
        from payments.models import Payment  # Local import to avoid circular dependency
        return Payment.objects.filter(campaign=self, verified=True).order_by('-date_created').first()
    
    def get_user_full_name_and_email(self):
        if self.user:
            return f"{self.user.first_name} {self.user.last_name} {self.user.email}"
        return "" 
    
    def get_campaign_type(self):
        return "campaign"       

class MessageOrganizer(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    message = models.TextField()
    sent_at = models.DateTimeField(auto_now_add=True)
    campaign = models.ForeignKey(Campaign, on_delete=models.CASCADE, null=True)

    def __str__(self):
        return f"Message from {self.name} ({self.email})"


