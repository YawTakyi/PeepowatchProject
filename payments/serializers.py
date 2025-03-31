from rest_framework import serializers
from .models import Payment
from campaign.serializers import CampaignSerializer

class PaymentSerializer(serializers.ModelSerializer):
    campaign = CampaignSerializer()
    
    class Meta:
        model = Payment
        fields = '__all__'
