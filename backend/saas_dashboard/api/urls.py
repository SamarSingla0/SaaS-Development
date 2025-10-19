# api/urls.py

from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'revenue', views.RevenueDataViewSet)
router.register(r'user-activity', views.UserActivityViewSet)
router.register(r'product-distribution', views.ProductDistributionViewSet)
router.register(r'performance-metrics', views.PerformanceMetricsViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('dashboard/', views.dashboard_data, name='dashboard-data'),
]
