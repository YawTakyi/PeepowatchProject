from django.urls import path
from patron import views

urlpatterns = [
    path('create-patron-campaign/', views.PatronCampaignCreateView.as_view(), name='create_patron_campaign'),
    path('initiate-payment/<int:pk>/', views.initiate_payment, name='initiate_payment'),
    path('verify-patron-payment/<int:pk>/', views.verify_patron_payment, name='verify_patron_payment'),
    path('patron-campaigns/', views.PatronCampaignView.as_view(), name='patron_campaigns'),
    path('patron-campaigns/<int:pk>/', views.PatronCampaignDetailView.as_view(), name='patron_campaign_detail'),
    path('patron-campaign-update/<str:pk>/', views.PatronCampaignEditView.as_view(), name="patron_campaign_update"),
    path('<int:campaign_id>/patron-stats/', views.PatronCampaignStatsView.as_view(), name='patron_campaign-stats'),
    path('<int:campaign_id>/patron-withdrawals/', views.PatronCampaignWithdrawalsView.as_view(), name='withdrawals'),

]