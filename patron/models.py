from django.db import models
from django.utils import timezone
from accounts.models import CustomUser
from django.utils.text import slugify

class PatronCampaign(models.Model):
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE)
    entity_name = models.CharField(max_length=255, blank=True, null=True)
    name_of_cause = models.CharField(max_length=255)
    introduction_of_cause = models.TextField()
    description_of_cause = models.TextField()
    funding_amount = models.DecimalField(max_digits=10, decimal_places=2)
    image = models.ImageField(upload_to='cause_images/')
    active = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    slug = models.SlugField(max_length=255, unique=True, editable=False, null=True)
    STATUS_CHOICES = (
        ('in_review', 'In Review'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
    )
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='in_review')
    
    def save(self, *args, **kwargs):
        self.slug = slugify(self.name_of_cause)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name_of_cause

    def get_total_withdrawals(self):
        from withdrawal.models import Withdrawal  # Local import to avoid circular dependency
        return Withdrawal.objects.filter(patron_campaign=self).aggregate(total=models.Sum('amount'))['total'] or 0

    def get_most_recent_withdrawal(self):
        from withdrawal.models import Withdrawal  # Local import to avoid circular dependency
        return Withdrawal.objects.filter(patron_campaign=self).order_by('-date_created').first()
    
    def get_user_full_name_and_email(self):
        if self.user:
            return f"{self.user.first_name} {self.user.last_name} {self.user.email}"
        return ""
    
    def get_campaign_type(self):
        return "patron_campaign"      