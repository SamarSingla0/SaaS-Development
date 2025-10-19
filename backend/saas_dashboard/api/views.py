# api/views.py

from rest_framework import viewsets, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import RevenueData, UserActivity, ProductDistribution, PerformanceMetrics
from .serializers import (
    RevenueDataSerializer, 
    UserActivitySerializer, 
    ProductDistributionSerializer, 
    PerformanceMetricsSerializer,
    DashboardDataSerializer
)

class RevenueDataViewSet(viewsets.ModelViewSet):
    queryset = RevenueData.objects.all()
    serializer_class = RevenueDataSerializer

class UserActivityViewSet(viewsets.ModelViewSet):
    queryset = UserActivity.objects.all()
    serializer_class = UserActivitySerializer

class ProductDistributionViewSet(viewsets.ModelViewSet):
    queryset = ProductDistribution.objects.all()
    serializer_class = ProductDistributionSerializer

class PerformanceMetricsViewSet(viewsets.ModelViewSet):
    queryset = PerformanceMetrics.objects.all()
    serializer_class = PerformanceMetricsSerializer

@api_view(['GET'])
def dashboard_data(request):
    revenue_data = RevenueData.objects.all()
    user_activity = UserActivity.objects.all()
    product_distribution = ProductDistribution.objects.all()
    performance_metrics = PerformanceMetrics.objects.last()
    
    serializer = DashboardDataSerializer({
        'revenue_data': revenue_data,
        'user_activity': user_activity,
        'product_distribution': product_distribution,
        'performance_metrics': performance_metrics
    })
    
    return Response(serializer.data)