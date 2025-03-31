from django.urls import path
from . import views

urlpatterns = [
    path('initiate-payment/<int:pk>/', views.initiate_payment, name='initiate_payment'),
    path('verify-payment/', views.verify_payment, name='verify_payment'),
    path('check-token/', views.CheckTokenValidation.as_view()),
]
