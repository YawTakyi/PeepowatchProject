from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

# Import the callback view so external providers can hit /payment-callback
from payments import views as payments_views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('campaign.urls')),
    path('payments/', include('payments.urls')),
    path('accounts/', include('accounts.urls')),
    path('staff/', include('staff.urls')),
    path('withdrawal/', include('withdrawal.urls')),
    path('patron/', include('patron.urls')),
    path('admindashboard/', include('admindashboard.urls')),

] + static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)

# Serve static and media files during development
if settings.DEBUG:
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
