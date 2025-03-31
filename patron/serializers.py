from rest_framework import serializers
from .models import PatronCampaign

class PatronCampaignSerializer(serializers.ModelSerializer):
    class Meta:
        model = PatronCampaign
        fields = ['id', 'user', 'entity_name', 'name_of_cause', 'introduction_of_cause', 'description_of_cause', 'funding_amount', 'image', 'active', 'created_at', 'slug']
        read_only_fields = ['user', 'active', 'created_at']
