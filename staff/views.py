from django.utils import timezone
from datetime import datetime, timedelta
import json
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Staff, TeamMember
from .serializers import StaffSerializer, TeamMemberSerializer
from django.conf import settings
from django.core.mail import send_mail
from rest_framework.permissions import IsAuthenticated
from accounts.models import CustomUser
from campaign.models import Campaign
from django.db import transaction
from staff.models import Invitation
import random
from django.contrib.auth.hashers import make_password
from accounts.serializers import UserSerializer
import base64
from patron.models import PatronCampaign 

class InvitationRegisterView(APIView):


    def generate_otp(self):
        return ''.join([str(random.randint(0, 9)) for _ in range(6)])

    def send_otp_email(self, email, otp):
        subject = 'Account Verification OTP'
        message = f'Your OTP for account verification is: {otp}. This OTP will expire in 10 minutes.'
        from_email = settings.EMAIL_HOST_USER
        send_mail(subject, message, from_email, [email])

    def post(self, request, format=None):
        data = request.data

        first_name = data.get("first_name")
        last_name = data.get("last_name")
        email = data.get("email")
        password = data.get("password")

        campaign_creator_id = data.get("campaign_creator_id")
        campaign_id = data.get("campaign")
        patron_campaign_id = data.get("patronCampaign")
        campaignCreatorEmail = data.get("campaignCreatorEmail")
        is_withdrawal = data.get("is_withdrawal")
        phone_number = data.get("phone_number")
        role = data.get("role")
        token = data.get("token")
        patronCampaignCreatorEmail = data.get('patronCampaignCreatorEmail')
     

        if not email or not token:
            return Response({"detail": "Email and token are required"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            invitation = Invitation.objects.get(email=email, token=token, is_active=True)
        except Invitation.DoesNotExist:
            return Response({"detail": "Invalid or expired invitation token"}, status=status.HTTP_400_BAD_REQUEST)

        if invitation.is_active:
            otp = self.generate_otp()
            self.send_otp_email(email, otp)
            expiry_time = datetime.now() + timedelta(minutes=10)

            try:
                if campaign_id:
                    campaign_instance = Campaign.objects.get(id=campaign_id)
                elif patron_campaign_id:
                    campaign_instance = PatronCampaign.objects.get(id=patron_campaign_id)
                else:
                    return Response({"detail": "Campaign not found"}, status=status.HTTP_404_NOT_FOUND)
            except (Campaign.DoesNotExist, PatronCampaign.DoesNotExist):
                return Response({"detail": "Campaign not found"}, status=status.HTTP_404_NOT_FOUND)

            with transaction.atomic():
                user = CustomUser.objects.create(
                    first_name=first_name,
                    last_name=last_name,
                    email=email,
                    phone=phone_number,
                    password=make_password(password),
                    otp=otp,
                    otp_expiry=expiry_time,
                    verified=False
                )

                team_member = TeamMember.objects.create(
                    user=user,
                    campaign=campaign_instance if isinstance(campaign_instance, Campaign) else None,
                    patron_campaign=campaign_instance if isinstance(campaign_instance, PatronCampaign) else None,
                    is_withdrawal=is_withdrawal,
                    role=role,
                    phone_number=phone_number,
                    is_team_member=True
                )

                serializer = UserSerializer(user)
                invitation.is_active = False
                invitation.save()


                return Response(serializer.data, status=status.HTTP_201_CREATED)
        else:
            return Response({"detail": "Invitation token has expired"}, status=status.HTTP_400_BAD_REQUEST)

def get_campaign_name(campaign_id, patron_campaign_id):
    if campaign_id is not None:
        campaign = Campaign.objects.get(id=campaign_id)
        return campaign.campaign_name
    elif patron_campaign_id is not None:
        patron_campaign = PatronCampaign.objects.get(id=patron_campaign_id)
        return patron_campaign.entity_name

class AddTeamMemberView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, *args, **kwargs):
        email = request.data.get('email')
        campaign_id = request.data.get('campaign')
        patron_campaign_id = request.data.get('patronCampaign')
        patronCampaignCreatorEmail = request.data.get('patronCampaignCreatorEmail')
        campaignCreatorEmail = request.data.get('campaignCreatorEmail')
        first_name = request.data.get('first_name')
        last_name = request.data.get('last_name')
        role = request.data.get('role')
        phone_number = request.data.get('phone_number')
        is_withdrawal = request.data.get('is_withdrawal')
        campaign_creator = request.data.get('user')

        team_member_name = get_user_name(email, None, None)
        campaign_name = get_campaign_name(campaign_id, patron_campaign_id)
        campaign_creator_name = get_user_name(None, campaignCreatorEmail, patronCampaignCreatorEmail)
        data = {
            'first_name': first_name,
            'last_name': last_name,
            'team_member_name': team_member_name,
            'campaign_name': campaign_name,
            'campaign_creator_name': campaign_creator_name,
            'email': email,
            'campaign_id': campaign_id,
            'patron_campaign_id': patron_campaign_id,
            'patronCampaignCreatorEmail': patronCampaignCreatorEmail,
            'campaignCreatorEmail': campaignCreatorEmail,
            'role': role,
            'phone_number': phone_number,
            'is_withdrawal': is_withdrawal,
            'campaign_creator': campaign_creator
        }

        data_str = json.dumps(data)
        encoded_data = base64.urlsafe_b64encode(data_str.encode()).decode()

        if campaign_id:
            campaign_exists = find_user_in_campaign(campaign_id, email)
        elif patron_campaign_id:
            campaign_exists = find_user_in_patron_campaign(patron_campaign_id, email)
        else:
            return Response({'error': 'Campaign or Patron Campaign ID is required.'}, status=status.HTTP_400_BAD_REQUEST)

        if campaign_exists:
            return Response({'error': 'The team member with this email already exists for this campaign.'}, status=status.HTTP_400_BAD_REQUEST)

        if find_email_in_user(email):
            invitation = Invitation.objects.create(email=email)
            invitation_link = f"http://localhost:3000/accept-invitation/?token={invitation.token}&data={encoded_data}" if campaign_id else f"http://localhost:3000/accept-patron-invitation/?token={invitation.token}&data={encoded_data}"
            subject = 'You are invited to join a campaign'
            message = f'Hello,\n\nYou have been invited to join a campaign. Please click on the following link to accept invitation:\n\n{invitation_link}\n\nThis link will expire after you accept this invitation.'
            from_email = settings.EMAIL_HOST_USER
            send_mail(subject, message, from_email, [email], fail_silently=True)
            return Response({'success': 'Invitation sent successfully.'}, status=status.HTTP_201_CREATED)

        try:
            with transaction.atomic():
                invitation = Invitation.objects.create(email=email)
                invitation_link = f"http://localhost:3000/invitation-register/?token={invitation.token}&data={encoded_data}" if campaign_id else f"http://localhost:3000/patron-invitation-register/?token={invitation.token}&data={encoded_data}"
                subject = 'You are invited to join a campaign'
                message = f'Hello,\n\nYou have been invited to join a campaign. Please use the following link to sign up:\n\n{invitation_link}\n\nThis link will expire after you sign up and verify your email.'
                from_email = settings.EMAIL_HOST_USER
                send_mail(subject, message, from_email, [email], fail_silently=True)
            return Response({'success': 'Invitation sent successfully.'}, status=status.HTTP_201_CREATED)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        

def get_campaign_name(campaign_id, patron_campaign_id):
    if campaign_id is not None:
        campaign = Campaign.objects.get(id=campaign_id)
        return campaign.campaign_name
    elif patron_campaign_id is not None:
        patron_campaign = PatronCampaign.objects.get(id=patron_campaign_id)
        return patron_campaign.entity_name
         
          
def get_user_name(email=None, campaignCreatorEmail=None, patronCampaignCreatorEmail=None):
    user = None
    try:
        if email is not None:
            user = CustomUser.objects.get(email=email)
        elif campaignCreatorEmail is not None:
            user = CustomUser.objects.get(email=campaignCreatorEmail)
        elif patronCampaignCreatorEmail is not None:
            user = CustomUser.objects.get(email=patronCampaignCreatorEmail)
        
        if user:
            full_name = f"{user.first_name} {user.last_name}"
            return full_name
    except CustomUser.DoesNotExist:
        return "User not found"
    return "No valid email provided"

def find_user_in_campaign(campaign_id, email):
    return TeamMember.objects.filter(campaign_id=campaign_id, user__email=email).exists()

def find_user_in_patron_campaign(patron_campaign_id, email):
    return TeamMember.objects.filter(patron_campaign_id=patron_campaign_id, user__email=email).exists()


def find_email_in_user(email):
    try:
        if CustomUser.objects.filter(email=email).exists():
            return True
        pass
    except CustomUser.DoesNotExist:
        pass
    return False

class ReSendOTP(APIView):
    """View to send OTP code to user's email"""

    def generate_otp(self):
        """Generate a random 6-digit OTP code"""
        return ''.join([str(random.randint(0, 9)) for _ in range(6)])

    def send_otp_email(self, email, otp):
        """Send OTP code to the user's email"""
        subject = 'Account Verification OTP'
        message = f'Your OTP for account verification is: {otp}. This OTP will expire in 10 minutes.'
        from_email = settings.EMAIL_HOST_USER  # Update with your email address
        send_mail(subject, message, from_email, [email])

    def post(self, request, format=None):
        data = request.data
        email = data.get("email")

        if not email:
            return Response({"detail": "Email cannot be empty"}, status=status.HTTP_400_BAD_REQUEST)

        # Generate OTP code
        otp = self.generate_otp()

        # Send OTP code via email with expiry time
        self.send_otp_email(email, otp)

        try:
            # Try to get the user with the given email
            user = CustomUser.objects.get(email=email)
            # Update the otp and otp_expiry fields
            user.otp = otp
            user.otp_expiry = datetime.now() + timedelta(minutes=10)
            user.save()
            return Response({"detail": "OTP sent successfully"}, status=status.HTTP_200_OK)
        except CustomUser.DoesNotExist:
            # If the user does not exist, return an error response
            return Response({"detail": "User with this email does not exist"}, status=status.HTTP_404_NOT_FOUND)

class VerifyOTP(APIView):
    """View to verify OTP code"""
    def send_campaign_acceptance(self, teamMemberName, campaign_creator_name, campaignCreatorEmail, patronCampaignCreatorEmail, campaignName):
        subject = 'Team Member Campaign Acceptance'
        message = f'Hi {campaign_creator_name}, {teamMemberName} has accepted your invitation to be part of {campaignName} campaign.'
        from_email = settings.EMAIL_HOST_USER
        
        # Use campaignCreatorEmail if it's not None, otherwise use patronCampaignCreatorEmail
        recipient_email = campaignCreatorEmail if campaignCreatorEmail is not None else patronCampaignCreatorEmail
        
        send_mail(subject, message, from_email, [recipient_email])

    def post(self, request, format=None):
        data = request.data
        email = data.get("email")
        otp = data.get("otp")
        first_name = data.get("first_name")
        last_name = data.get("last_name")
        email = data.get("email")
        campaign_creator_id = data.get("campaign_creator_id")
        campaign_id = data.get("campaign")
        patron_campaign_id = data.get("patronCampaign")
        campaignCreatorEmail = data.get("campaignCreatorEmail")
     
        patronCampaignCreatorEmail = data.get('patronCampaignCreatorEmail')

        team_member_name = f"{first_name} {last_name}"
        campaign_creator_name = get_user_name(None, campaignCreatorEmail, patronCampaignCreatorEmail)  
        campaignName = get_campaign_name(campaign_id, patron_campaign_id)
        if not email or not otp:
            return Response({"detail": "Email and OTP are required"}, status=status.HTTP_400_BAD_REQUEST)

        # Retrieve user based on email
        user = CustomUser.objects.filter(email=email).first()

        if not user:
            return Response({"detail": "User not found"}, status=status.HTTP_404_NOT_FOUND)

        # Check if OTP matches
        if user.otp != otp:
            return Response({"detail": "Invalid OTP", "verified": False}, status=status.HTTP_400_BAD_REQUEST)

        # Check if OTP has expired
        if user.update_otp_expiry() < timezone.now():
            return Response({"detail": "OTP has expired", "verified": False}, status=status.HTTP_400_BAD_REQUEST)

        # Clear OTP after successful verification
        user.otp = None
        user.verified = True  # Mark the user's email as verified
        user.save()
        self.send_campaign_acceptance(team_member_name, campaign_creator_name, campaignCreatorEmail, patronCampaignCreatorEmail, campaignName)

        return Response({"detail": "Email verified successfully", "verified": True}, status=status.HTTP_200_OK)


class CheckTokenView(APIView):
    """View to check if the invitation token is valid"""

    def get(self, request, token, format=None):
        try:
            invitation = Invitation.objects.get(token=token)
            if invitation.is_active and invitation.expiry_date > timezone.now():
                return Response({"detail": "Token is valid"}, status=status.HTTP_200_OK)
            else:
                if not invitation.is_active:
                    return Response({"detail": "Token has already been used"}, status=status.HTTP_400_BAD_REQUEST)
                if invitation.expiry_date <= timezone.now():
                    return Response({"detail": "Token has expired"}, status=status.HTTP_400_BAD_REQUEST)
        except Invitation.DoesNotExist:
            return Response({"detail": "Invalid token"}, status=status.HTTP_404_NOT_FOUND)

class TeamMembersByCampaignView(APIView):
    def get(self, request, *args, **kwargs):
        pk = kwargs.get('pk')
        try:
            campaign = Campaign.objects.get(id=pk)
        except Campaign.DoesNotExist:
            return Response({'error': 'Campaign not found.'}, status=status.HTTP_404_NOT_FOUND)
        
        # Fetch team members who are verified users and have is_team_member set as true
        team_members = TeamMember.objects.filter(campaign=campaign, user__verified=True, is_team_member=True).select_related('user')
        serializer = TeamMemberSerializer(team_members, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)


class AcceptInvitation(APIView):
    """To Accept the Invitation Link"""

    def send_campaign_acceptance(self, teamMemberName, campaign_creator_name, campaignCreatorEmail, campaignName):
        subject = 'Team Member Campaign Acceptance'
        message = f'Hi {campaign_creator_name}, {teamMemberName} has accepted your invitation to be part of {campaignName} campaign.'
        from_email = settings.EMAIL_HOST_USER
        send_mail(subject, message, from_email, [campaignCreatorEmail])

    def post(self, request, format=None):
        data = request.data

        # Custom User insert details
        email = data.get("email")

        # Team Member insert details
        campaign_creator_id = data.get("campaign_creator_id")
        campaign_id = data.get("campaign")
        is_withdrawal = data.get("is_withdrawal")
        campaignCreatorEmail = data.get("campaignCreatorEmail")
        role = data.get("role")
        token = data.get("token")
        campaign_type = data.get("campaignType")
        teamMemberName = data.get("team_member_name")
        campaignName = data.get("campaign_name")
        campaign_creator_name = data.get("campaign_creator_name")

        if not email or not token:
            return Response({"detail": "Email and token are required"}, status=status.HTTP_400_BAD_REQUEST)

        # Verify the user exists
        try:
            user = CustomUser.objects.get(email=email)
        except CustomUser.DoesNotExist:
            return Response({"detail": "User not found"}, status=status.HTTP_404_NOT_FOUND)

        # Check invitation token validity
        try:
            invitation = Invitation.objects.get(email=email, token=token, is_active=True)
        except Invitation.DoesNotExist:
            return Response({"detail": "Invalid or expired invitation token"}, status=status.HTTP_400_BAD_REQUEST)

        if invitation.is_active:
            # Verify the campaign exists based on the campaign type
            if campaign_type == 'campaign':
                try:
                    campaign_instance = Campaign.objects.get(id=campaign_id)
                except Campaign.DoesNotExist:
                    return Response({"detail": "Campaign not found"}, status=status.HTTP_404_NOT_FOUND)
            elif campaign_type == 'patron_campaign':
                try:
                    campaign_instance = PatronCampaign.objects.get(id=campaign_id)
                except PatronCampaign.DoesNotExist:
                    return Response({"detail": "Patron Campaign not found"}, status=status.HTTP_404_NOT_FOUND)
            else:
                return Response({"detail": "Invalid campaign type"}, status=status.HTTP_400_BAD_REQUEST)

            # Create the team member
            team_member = TeamMember.objects.create(
                user=user,  # Use the newly created user instance
                **({'campaign': campaign_instance} if campaign_type == 'campaign' else {'patron_campaign': campaign_instance}),
                is_withdrawal=is_withdrawal,
                role=role,
                is_team_member=True
            )

            # Mark the invitation as inactive
            invitation.is_active = False
            invitation.save()

            # Serialize the user data
            serializer = UserSerializer(user)

            #send email to campaign creator that campaign ahs been accepted
            self.send_campaign_acceptance(teamMemberName, campaign_creator_name, campaignCreatorEmail, campaignName)

            # Return the serialized data and success status
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        else:
            return Response({"detail": "Invitation token has expired"}, status=status.HTTP_400_BAD_REQUEST)


class UpdateTeamMemberView(APIView):
    permission_classes = [IsAuthenticated]

    def put(self, request, campaign_type, campaign_id, pk):
        try:
            user_data = request.data.get('user', {})
            user_id = user_data.get('id')
            is_withdrawal = request.data.get('is_withdrawal')
            role = request.data.get('role')

            if not user_id:
                return Response({'detail': 'User ID is required.'}, status=status.HTTP_400_BAD_REQUEST)

            user = CustomUser.objects.get(pk=user_id)

            if campaign_type == 'campaign':
                campaign = Campaign.objects.get(pk=campaign_id)
                team_member = TeamMember.objects.get(user=user, campaign=campaign)
            elif campaign_type == 'patron_campaign':
                patron_campaign = PatronCampaign.objects.get(pk=campaign_id)
                team_member = TeamMember.objects.get(user=user, patron_campaign=patron_campaign)
            else:
                return Response({'detail': 'Invalid campaign type.'}, status=status.HTTP_400_BAD_REQUEST)

        except CustomUser.DoesNotExist:
            return Response({'detail': 'User not found.'}, status=status.HTTP_404_NOT_FOUND)
        except (Campaign.DoesNotExist, PatronCampaign.DoesNotExist):
            return Response({'detail': 'Campaign not found.'}, status=status.HTTP_404_NOT_FOUND)
        except TeamMember.DoesNotExist:
            return Response({'detail': 'Team member not found for this campaign.'}, status=status.HTTP_404_NOT_FOUND)

        if is_withdrawal is not None:
            team_member.is_withdrawal = is_withdrawal
            team_member.role = role
            team_member.save()
            serializer = TeamMemberSerializer(team_member)
            return Response(serializer.data, status=status.HTTP_200_OK)
        else:
            return Response({'detail': 'Invalid data.'}, status=status.HTTP_400_BAD_REQUEST)


class RemoveTeamMemberView(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request, campaign_type, campaign_id, user_id):
        try:
            if campaign_type == 'campaign':
                campaign = Campaign.objects.get(pk=campaign_id)
            elif campaign_type == 'patron_campaign':
                campaign = PatronCampaign.objects.get(pk=campaign_id)
            else:
                return Response({'detail': 'Invalid campaign type.'}, status=status.HTTP_400_BAD_REQUEST)

            user = CustomUser.objects.get(pk=user_id)
            team_member = TeamMember.objects.get(
                user=user,
                **({'campaign': campaign} if campaign_type == 'campaign' else {'patron_campaign': campaign})
            )

            team_member.delete()
            return Response({'detail': 'Team member removed successfully.'}, status=status.HTTP_204_NO_CONTENT)

        except (Campaign.DoesNotExist, PatronCampaign.DoesNotExist):
            return Response({'detail': 'Campaign not found.'}, status=status.HTTP_404_NOT_FOUND)
        except CustomUser.DoesNotExist:
            return Response({'detail': 'User not found.'}, status=status.HTTP_404_NOT_FOUND)
        except TeamMember.DoesNotExist:
            return Response({'detail': 'Team member not found.'}, status=status.HTTP_404_NOT_FOUND)
        

class TeamMembersByPatronCampaignView(APIView):
    def get(self, request, *args, **kwargs):
        pk = kwargs.get('pk')
        try:
            campaign = PatronCampaign.objects.get(id=pk)
        except PatronCampaign.DoesNotExist:
            return Response({'error': 'Campaign not found.'}, status=status.HTTP_404_NOT_FOUND)
        
        # Fetch team members who are verified users and have is_team_member set as true
        team_members = TeamMember.objects.filter(patron_campaign=campaign, user__verified=True, is_team_member=True).select_related('user')
        serializer = TeamMemberSerializer(team_members, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

