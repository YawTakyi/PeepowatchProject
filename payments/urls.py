from django.urls import path
from . import views

urlpatterns = [
    path('initiate-payment/<int:pk>/', views.initiate_payment, name='initiate_payment'),
    path('verify-payment/', views.verify_payment, name='verify_payment'),
    path('payment-callback', views.payment_callback, name='payment-callback'),
    path('trigger-callback/', views.trigger_callback, name='trigger-callback'),
    path('payment-status/<str:reference>/', views.check_payment_status, name='payment_status'),
    path('check-token/', views.CheckTokenValidation.as_view()),
]
