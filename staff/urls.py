from django.urls import path
from . import views

urlpatterns = [
    # user
    path('add-staff/', views.AddTeamMemberView.as_view(), name="add-staff"),
    path('team-members/<str:pk>/', views.TeamMembersByCampaignView.as_view(), name="get-staff"),
    path('invitation-register/', views.InvitationRegisterView.as_view(), name='invitation-register'),
# OTP endpoints
    path('send-otp-invitation/', views.ReSendOTP.as_view(), name="send-otp-invitation"),
    path('verify-otp-invitation/', views.VerifyOTP.as_view(), name="verify-otp-invitation"),

    path('check-invitation-token/<str:token>/', views.CheckTokenView.as_view(), name='check-token'),
    path('accept-invitation/', views.AcceptInvitation.as_view(), name='accept-invitation'),
    # path('patron-accept-invitation/', views.AcceptInvitation.as_view(), name='accept-invitation'),
    path('update-team-member/<str:campaign_type>/<int:campaign_id>/<int:pk>/', views.UpdateTeamMemberView.as_view(), name='update-team-member'),
    path('remove-team-member/<str:campaign_type>/<int:campaign_id>/<int:user_id>/', views.RemoveTeamMemberView.as_view(), name='remove-team-member'),
    path('patron-team-members/<str:pk>/', views.TeamMembersByPatronCampaignView.as_view(), name="get-staff"),


]
