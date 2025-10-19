# api/models.py

from django.db import models

class RevenueData(models.Model):
    name = models.CharField(max_length=20)
    revenue = models.IntegerField()
    profit = models.IntegerField()
    date_created = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class UserActivity(models.Model):
    name = models.CharField(max_length=20)
    users = models.IntegerField()
    sessions = models.IntegerField()
    date_created = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class ProductDistribution(models.Model):
    name = models.CharField(max_length=50)
    value = models.IntegerField()
    date_created = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class PerformanceMetrics(models.Model):
    conversion = models.FloatField()
    retention = models.FloatField()
    satisfaction = models.FloatField()
    date_created = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Metrics from {self.date_created}"