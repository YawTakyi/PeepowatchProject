from rest_framework import serializers
from .models import Payment
from .models import PaymentTransaction
from campaign.serializers import CampaignSerializer

class PaymentSerializer(serializers.ModelSerializer):
    campaign = CampaignSerializer()
    
    class Meta:
        model = Payment
        fields = '__all__'


class PaymentTransactionSerializer(serializers.ModelSerializer):
    campaign = CampaignSerializer()
    
    class Meta:
        model = PaymentTransaction
        fields = '__all__'
