from django.urls import path
from campaign import views


urlpatterns = [
    path('campaigns/', views.CampaignView.as_view(), name="campaigns-list"),
    path('campaign/<str:pk>/', views.CampaignDetailView.as_view(), name="campaign-details"),
    path('donations/<str:pk>/', views.DonateView.as_view(), name="campaign-donate"),
    path('campaign-create/', views.CampaignCreateView.as_view(), name="campaign-create"),
    path('campaign-update/<str:pk>/', views.CampaignEditView.as_view(), name="campaign-update"),
    path('campaign-delete/<str:pk>/', views.CampaignDeleteView.as_view(), name="campaign-delete"),
    path('send-message/', views.MessageToOrganizerView.as_view(), name="send-message"),
    path('user-donations/', views.UserDonationsView.as_view(), name='user-donations'),
    path('<int:campaign_id>/stats/', views.CampaignStatsView.as_view(), name='campaign-stats'),
    path('<int:campaign_id>/withdrawals/', views.CampaignWithdrawalsView.as_view(), name='withdrawals'),


]