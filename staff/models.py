from django.db import models
from django.contrib.auth.models import User
from accounts.models import CustomUser
from campaign.models import Campaign
from django.utils import timezone
import uuid
from datetime import timedelta
from patron.models import PatronCampaign

class Staff(models.Model):
    user = models.ForeignKey(CustomUser, related_name='staff_members', on_delete=models.CASCADE )
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    email = models.EmailField()
    phone_number = models.CharField(max_length=15)
    role = models.CharField(max_length=100)
    temporary_password = models.CharField(max_length=128)
    is_active = models.BooleanField(default=False)
    is_withdrawal = models.BooleanField(default=False)
    campaign = models.ForeignKey(Campaign, related_name='staff_campains', null=True, on_delete=models.CASCADE )


class Invitation(models.Model):
    email = models.EmailField()
    token = models.UUIDField(default=uuid.uuid4, editable=False)
    created_at = models.DateTimeField(default=timezone.now)
    expiry_date = models.DateTimeField(default=timezone.now() + timedelta(days=30))
    is_active = models.BooleanField(default=True)

    def save(self, *args, **kwargs):
        if not self.id:
            self.expiry_date = self.created_at + timedelta(days=30)
        super(Invitation, self).save(*args, **kwargs)
    
    def __str__(self):
            return self.email

class TeamMember(models.Model):
    user = models.ForeignKey(CustomUser, related_name='team_members', on_delete=models.CASCADE )
    campaign = models.ForeignKey(Campaign, related_name='team_members', null=True, on_delete=models.CASCADE )
    is_withdrawal = models.BooleanField(default=False)
    role = models.CharField(max_length=100)
    phone_number = models.CharField(max_length=15)
    is_team_member = models.BooleanField(default=False)
    patron_campaign = models.ForeignKey(PatronCampaign, related_name='team_members', null=True, on_delete=models.CASCADE)

