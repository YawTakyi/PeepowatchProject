from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from django.contrib.auth.hashers import make_password
from rest_framework import authentication, permissions
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer 
from rest_framework_simplejwt.views import TokenObtainPairView # for login page
from django.contrib.auth.hashers import check_password
from django.core.mail import send_mail
from .serializers import (UserSerializer, UserRegisterTokenSerializer,)
import random
from .models import CustomUser
from datetime import datetime, timedelta
from django.utils import timezone
from django.contrib.auth.tokens import PasswordResetTokenGenerator
from django.utils.encoding import force_bytes
from django.utils.http import urlsafe_base64_encode, urlsafe_base64_decode
from django.contrib.sites.shortcuts import get_current_site
from django.conf import settings
from staff.models import TeamMember
from rest_framework.permissions import IsAuthenticated
from staff.serializers import TeamMemberSerializer, SimpleTeamMemberSerializer
from campaign.models import Campaign
from campaign.serializers import CampaignSerializer
from django.db.models import Sum
from payments.models import PaymentTransaction
from django.conf import settings
from django.contrib.auth import logout
from patron.models import PatronCampaign
from patron.serializers import PatronCampaignSerializer


class UserRegisterView(APIView):
    """To Register the User"""

    def generate_otp(self):
        """Generate a random 6-digit OTP code"""
        return ''.join([str(random.randint(0, 9)) for _ in range(6)])

    def send_otp_email(self, email, otp):
        """Send OTP code to the user's email"""
        subject = 'Account Verification OTP'
        expiry_time = datetime.now() + timedelta(minutes=10)
        message = f'Your OTP for account verification is: {otp}. This OTP will expire in 10 minutes.'
        from_email = settings.EMAIL_HOST_USER # Update with your email address
        send_mail(subject, message, from_email, [email])

    def post(self, request, format=None):
        data = request.data # holds username, password, first_name, last_name, email
        # username = data["username"]
        first_name = data["first_name"]
        last_name = data["last_name"]
        email = data["email"]
        phone = data["phone"]
        user_password=make_password(data["password"])

        if email == "":
            return Response({"detail": "Email cannot be empty"}, status=status.HTTP_400_BAD_REQUEST)

        else:
            # check_username = CustomUser.objects.filter(username=username).exists()
            check_email =  CustomUser.objects.filter(email=email).exists()

            # if check_username:
            #     message = "A user with that username already exists!"
            #     return Response({"detail": message}, status=status.HTTP_403_FORBIDDEN)
            if check_email:
                message = "A user with that email address already exists!"
                return Response({"detail": message}, status=status.HTTP_403_FORBIDDEN)
            else:
                # Generate OTP code
                otp = self.generate_otp()

                # Send OTP code via email
                self.send_otp_email(email, otp)

                # Store OTP code in the database or session for verification
                # For simplicity, you can save it to the User model temporarily
                expiry_time = datetime.now() + timedelta(minutes=10)
                user = CustomUser.objects.create(
                    # username=username,
                    first_name=first_name,
                    last_name=last_name,
                    email=email,
                    password=user_password,
                    phone=phone,
                    otp=otp,  # Save OTP code temporarily
                    otp_expiry=expiry_time,  # Save OTP expiry time
                    verified=False  # Set verified to False initially
                )
                serializer = UserSerializer(user)  # Use custom serializer to serialize user data
                return Response(serializer.data) 

class SendOTP(APIView): 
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

    def post(self, request, format=None):
        data = request.data
        email = data.get("email")
        otp = data.get("otp")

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

        return Response({"detail": "Email verified successfully", "verified": True}, status=status.HTTP_200_OK)

# login user (customizing it so that we can see fields like username, email etc as a response 
# from server, otherwise it will only provide access and refresh token)
class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    
    def validate(self, attrs):
        data = super().validate(attrs)

        serializer = UserRegisterTokenSerializer(self.user).data

        for k, v in serializer.items():
            data[k] = v
        
        return data

class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer

# get user details
class UserAccountDetailsView(APIView):

    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, pk):
        try:
            user = CustomUser.objects.get(id=pk)
            serializer = UserSerializer(user, many=False)
            return Response(serializer.data, status=status.HTTP_200_OK)
            
        except:
            return Response({"details": "User not found"}, status=status.HTTP_404_NOT_FOUND)

# update user account
class UserAccountUpdateView(APIView):

    permission_classes = [permissions.IsAuthenticated]

    def put(self, request, pk):
        user = CustomUser.objects.get(id=pk)
        data = request.data

        if user:
            if request.user.id == user.id:
                # user.username = data["username"]
                user.email = data["email"]

                if data["password"] != "":
                    user.password = make_password(data["password"])

                user.save()
                serializer = UserSerializer(user, many=False)
                message = {"details": "User Successfully Updated.", "user": serializer.data}
                return Response(message, status=status.HTTP_200_OK)
            else:
                return Response({"details": "Permission Denied."}, status.status.HTTP_403_FORBIDDEN)
        else:
            return Response({"details": "User not found."}, status=status.HTTP_404_NOT_FOUND)

# delete user account
class UserAccountDeleteView(APIView):

    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, pk):

        try:
            user = CustomUser.objects.get(id=pk)
            data = request.data

            if request.user.id == user.id:
                if check_password(data["password"], user.password):
                    user.delete()
                    return Response({"details": "User successfully deleted."}, status=status.HTTP_204_NO_CONTENT)
                else:
                    return Response({"details": "Incorrect password."}, status=status.HTTP_401_UNAUTHORIZED)
            else:
                return Response({"details": "Permission Denied."}, status=status.HTTP_403_FORBIDDEN)
        except:
            return Response({"details": "User not found."}, status=status.HTTP_404_NOT_FOUND)


class PasswordResetAPIView(APIView):
    def post(self, request):
        email = request.data.get('email')
        if not email:
            return Response({'error': 'Email is required'}, status=status.HTTP_400_BAD_REQUEST)
        
        user = CustomUser.objects.filter(email=email).first()
        if not user:
            return Response({'error': 'User not found'}, status=status.HTTP_404_NOT_FOUND)
        
        self.send_password_reset_email(user, request)
        
        return Response({'success': 'Password reset email sent'}, status=status.HTTP_200_OK)
    
    def send_password_reset_email(self, user, request):
        token_generator = PasswordResetTokenGenerator()
        token = token_generator.make_token(user)
        
        current_site = get_current_site(request)
        mail_subject = 'Password Reset'
        from_email = settings.EMAIL_HOST_USER
        
        # Assuming your React frontend is served on a different domain or port
        # Adjust the URL accordingly to match your frontend setup
        reset_link = f'http://localhost:3000/reset-password/{urlsafe_base64_encode(force_bytes(user.pk))}/{token}/'
        
        # Plain text message for reset password instructions
        message = f'Hello {user.first_name},\n\nYou are receiving this email because a password reset request was made for your account.\n\nIf you did not request a password reset, please disregard this email.\n\nTo reset your password, click the following link:\n\n{reset_link}\n\nThis link is valid for 24 hours.\n\nIf you have any questions, please contact support.\n\nThank you,\nThe Example Team'
        
        # Send the email with plain text content
        send_mail(
            mail_subject, 
            message, 
            from_email, 
            [user.email]
        )


class ConfirmResetPasswordAPIView(APIView):
    def post(self, request, uid, token):
        try:
            # Decode the base64 encoded uid
            uid = urlsafe_base64_decode(uid).decode()
            user = CustomUser.objects.get(pk=uid)
        except (TypeError, ValueError, OverflowError, CustomUser.DoesNotExist, UnicodeDecodeError):
            return Response({'error': 'Invalid reset link'}, status=status.HTTP_400_BAD_REQUEST)

        token_generator = PasswordResetTokenGenerator()

        if token_generator.check_token(user, token):
            new_password = request.data.get('password')
            if not new_password:
                return Response({'error': 'Password is required'}, status=status.HTTP_400_BAD_REQUEST)

            user.set_password(new_password)
            user.save()

            # Invalidate the token by regenerating a new one
            token_generator.make_token(user)

            return Response({'success': 'Password reset successfully'})
        else:
            return Response({'error': 'Invalid or expired reset link'}, status=status.HTTP_400_BAD_REQUEST)


def force_text(s, encoding='utf-8', errors='strict'):
    if isinstance(s, bytes):
        return s.decode(encoding, errors)
    return str(s)



class UserProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user

        # Campaigns created by the user
        created_campaigns = Campaign.objects.filter(user=user)
        created_campaigns_data = CampaignSerializer(created_campaigns, many=True, context={'request': request}).data

        # Calculate total donations for each created campaign and get team members
        for campaign_data in created_campaigns_data:
            campaign_id = campaign_data['id']
            
            # Calculate total donations
            total_donations = PaymentTransaction.objects.filter(campaign=campaign_id).aggregate(total=Sum('amount'))['total']
            campaign_data['total_donations'] = total_donations if total_donations else 0

            # Get team members
            team_members = TeamMember.objects.filter(campaign=campaign_id)
            team_members_data = SimpleTeamMemberSerializer(team_members, many=True, context={'request': request}).data
            campaign_data['team_members'] = team_members_data

        # Patron Campaigns created by the user
        created_patron_campaigns = PatronCampaign.objects.filter(user=user)
        created_patron_campaigns_data = PatronCampaignSerializer(created_patron_campaigns, many=True, context={'request': request}).data

        # Add team members to patron campaigns
        for patron_campaign_data in created_patron_campaigns_data:
            patron_campaign_id = patron_campaign_data['id']
            
            # Get team members
            team_members = TeamMember.objects.filter(patron_campaign=patron_campaign_id)
            team_members_data = SimpleTeamMemberSerializer(team_members, many=True, context={'request': request}).data
            patron_campaign_data['team_members'] = team_members_data

        # Campaigns where the user is a team member
        team_member_campaigns = TeamMember.objects.filter(user=user)
        team_member_campaigns_serializer = TeamMemberSerializer(team_member_campaigns, many=True)

        # Patron Campaigns where the user is a team member
        team_member_patron_campaigns = TeamMember.objects.filter(user=user, patron_campaign__isnull=False)
        team_member_patron_campaigns_serializer = TeamMemberSerializer(team_member_patron_campaigns, many=True)

        return Response({
            'created_campaigns': created_campaigns_data,
            'created_patron_campaigns': created_patron_campaigns_data,
            'team_member_campaigns': team_member_campaigns_serializer.data,
            'team_member_patron_campaigns': team_member_patron_campaigns_serializer.data,
        }, status=200)


class CheckResetPasswordTokenView(APIView):
    """View to check if the Reset Password token is valid or expired"""

    def get(self, request, uidb64, token, format=None):
        try:
            uid = urlsafe_base64_decode(uidb64).decode()
            user = CustomUser.objects.get(pk=uid)
        except (TypeError, ValueError, OverflowError, CustomUser.DoesNotExist, UnicodeDecodeError):
            return Response({'error': 'Invalid reset link'}, status=status.HTTP_400_BAD_REQUEST)

        token_generator = PasswordResetTokenGenerator()

        if token_generator.check_token(user, token):
            return Response({'valid': True}, status=status.HTTP_200_OK)
        else:
            return Response({'error': 'Invalid or expired reset link'}, status=status.HTTP_400_BAD_REQUEST)

