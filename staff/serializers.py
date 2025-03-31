from .models import Staff, Invitation, TeamMember
from rest_framework import serializers
from django.core.exceptions import ValidationError
from accounts.serializers import UserSerializer
from accounts.models import CustomUser
from campaign.serializers import CampaignSerializer
from patron.serializers import PatronCampaignSerializer
class StaffSerializer(serializers.ModelSerializer):
    class Meta:
        model = Staff
        fields = '__all__'

    def validate(self, data):
        
        # Check if email and campaign combination already exists
        email = data.get('email')
        campaign_id = data.get('campaign')
        
        if email and campaign_id:
            existing_staff = Staff.objects.filter(email=email, campaign=campaign_id).exists()
            if existing_staff:
                raise ValidationError("Staff with this email and campaign already exists.")
        
        return data
    



class InvitationSerializer(serializers.ModelSerializer):

    class Meta:
        model = Invitation
        fields = '__all__'


class TeamMemberSerializer(serializers.ModelSerializer):
    campaign = CampaignSerializer()  # Nested serializer to include campaign details
    patron_campaign = PatronCampaignSerializer()

    user = UserSerializer()
    class Meta:
        model = TeamMember
        fields = '__all__'



class SimpleUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomUser
        fields = ['id', 'first_name', 'last_name']

class SimpleTeamMemberSerializer(serializers.ModelSerializer):
    user = SimpleUserSerializer(read_only=True)

    class Meta:
        model = TeamMember
        fields = ['user', 'is_withdrawal', 'role']