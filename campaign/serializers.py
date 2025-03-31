from .models import Campaign, MessageOrganizer
from rest_framework import serializers
from rest_framework.serializers import SerializerMethodField




class CampaignSerializer(serializers.ModelSerializer):
    campaign_creator_first_name = SerializerMethodField()
    campaign_creator_last_name = SerializerMethodField()
    campaign_creator_email = SerializerMethodField()
    total_donations = serializers.SerializerMethodField()
    funding_progress = serializers.SerializerMethodField()


    def get_campaign_creator_first_name(self, obj):
        return obj.user.first_name

    def get_campaign_creator_last_name(self, obj):
        return obj.user.last_name
    
    def get_campaign_creator_email(self, obj):
        return obj.user.email
    
    
    def get_total_donations(self, obj):
        return self.context.get('total_donations', 0)

    def get_funding_progress(self, obj):
        return self.context.get('funding_progress', 0)
        

    class Meta:
        model = Campaign
        fields = '__all__'


class MessageOrganizerSerializer(serializers.ModelSerializer):

    class Meta:
        model = MessageOrganizer
        fields = '__all__'