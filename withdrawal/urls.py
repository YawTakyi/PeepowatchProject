from django.urls import path
from . import views

urlpatterns = [
    path('withdraw-donations/', views.WithdrawalCreateView.as_view(), name='withdraw-create'),

]
