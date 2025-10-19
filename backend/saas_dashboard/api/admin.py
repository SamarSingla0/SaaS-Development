# api/admin.py

from django.contrib import admin
from .models import RevenueData, UserActivity, ProductDistribution, PerformanceMetrics

@admin.register(RevenueData)
class RevenueDataAdmin(admin.ModelAdmin):
    list_display = ('name', 'revenue', 'profit', 'date_created')
    list_filter = ('date_created',)
    search_fields = ('name',)

@admin.register(UserActivity)
class UserActivityAdmin(admin.ModelAdmin):
    list_display = ('name', 'users', 'sessions', 'date_created')
    list_filter = ('date_created',)
    search_fields = ('name',)

@admin.register(ProductDistribution)
class ProductDistributionAdmin(admin.ModelAdmin):
    list_display = ('name', 'value', 'date_created')
    list_filter = ('date_created',)
    search_fields = ('name',)

@admin.register(PerformanceMetrics)
class PerformanceMetricsAdmin(admin.ModelAdmin):
    list_display = ('conversion', 'retention', 'satisfaction', 'date_created')
    list_filter = ('date_created',)