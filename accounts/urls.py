from django.urls import path
from . import views

urlpatterns = [
    # user
    path('register/', views.UserRegisterView.as_view(), name="register-page"),
    path('login/', views.MyTokenObtainPairView.as_view(), name="login-page"),
    path('user/<int:pk>/', views.UserAccountDetailsView.as_view(), name="user-details"),
    path('user_update/<int:pk>/', views.UserAccountUpdateView.as_view(), name="user-update"),
    path('user_delete/<int:pk>/', views.UserAccountDeleteView.as_view(), name="user-delete"),
    path('reset-password/', views.PasswordResetAPIView.as_view(), name='password-reset'),
    path('confirm/<str:uid>/<slug:token>/', views.ConfirmResetPasswordAPIView.as_view(), name='password-confirm-reset'),
    path('profile/', views.UserProfileView.as_view(), name='user-profile'),

    path('check-reset-password-token/<uidb64>/<token>/', views.CheckResetPasswordTokenView.as_view(), name='check-reset-password-token'),
    # path('check-session/', views.CheckSessionView.as_view(), name='check-session'),

    # OTP endpoints
    path('send-otp/', views.SendOTP.as_view(), name="send-otp"),
    path('verify-otp/', views.VerifyOTP.as_view(), name="verify-otp"),
]
