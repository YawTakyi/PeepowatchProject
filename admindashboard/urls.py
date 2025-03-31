from django.urls import path
from .views import AdminCampaignListView, UpdateCampaignStatusView
from django.conf import settings
from django.conf.urls.static import static
urlpatterns = [
    path('campaigns/', AdminCampaignListView.as_view(), name='admin-campaign-list'),
    path('campaigns/<int:campaign_id>/update-status/', UpdateCampaignStatusView.as_view(), name='update-campaign-status'),
]
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)