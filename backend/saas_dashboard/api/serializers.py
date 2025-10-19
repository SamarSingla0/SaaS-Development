# api/serializers.py

from rest_framework import serializers
from .models import RevenueData, UserActivity, ProductDistribution, PerformanceMetrics

class RevenueDataSerializer(serializers.ModelSerializer):
    class Meta:
        model = RevenueData
        fields = '__all__'

class UserActivitySerializer(serializers.ModelSerializer):
    class Meta:
        model = UserActivity
        fields = '__all__'

class ProductDistributionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductDistribution
        fields = '__all__'

class PerformanceMetricsSerializer(serializers.ModelSerializer):
    class Meta:
        model = PerformanceMetrics
        fields = '__all__'

class DashboardDataSerializer(serializers.Serializer):
    revenue_data = RevenueDataSerializer(many=True)
    user_activity = UserActivitySerializer(many=True)
    product_distribution = ProductDistributionSerializer(many=True)
    performance_metrics = PerformanceMetricsSerializer()