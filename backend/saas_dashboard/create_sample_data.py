# create_sample_data.py

import os
import sys
import django

# Add the project root to the Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Set up Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'saas_dashboard.settings')
django.setup()

from api.models import RevenueData, UserActivity, ProductDistribution, PerformanceMetrics

# Clear existing data
RevenueData.objects.all().delete()
UserActivity.objects.all().delete()
ProductDistribution.objects.all().delete()
PerformanceMetrics.objects.all().delete()

# Create revenue data
RevenueData.objects.create(name='Jan', revenue=7500, profit=3200)
RevenueData.objects.create(name='Feb', revenue=8200, profit=3800)
RevenueData.objects.create(name='Mar', revenue=9000, profit=4100)
RevenueData.objects.create(name='Apr', revenue=8800, profit=3900)
RevenueData.objects.create(name='May', revenue=9500, profit=4300)
RevenueData.objects.create(name='Jun', revenue=10200, profit=4700)
RevenueData.objects.create(name='Jul', revenue=11000, profit=5100)
RevenueData.objects.create(name='Aug', revenue=11500, profit=5300)
RevenueData.objects.create(name='Sep', revenue=10800, profit=5000)
RevenueData.objects.create(name='Oct', revenue=12000, profit=5600)
RevenueData.objects.create(name='Nov', revenue=12500, profit=5800)
RevenueData.objects.create(name='Dec', revenue=13000, profit=6200)

# Create user activity data
UserActivity.objects.create(name='Jan', users=800, sessions=1500)
UserActivity.objects.create(name='Feb', users=850, sessions=1600)
UserActivity.objects.create(name='Mar', users=900, sessions=1700)
UserActivity.objects.create(name='Apr', users=950, sessions=1800)
UserActivity.objects.create(name='May', users=1000, sessions=1900)
UserActivity.objects.create(name='Jun', users=1100, sessions=2100)
UserActivity.objects.create(name='Jul', users=1200, sessions=2300)
UserActivity.objects.create(name='Aug', users=1300, sessions=2500)
UserActivity.objects.create(name='Sep', users=1400, sessions=2600)
UserActivity.objects.create(name='Oct', users=1500, sessions=2800)
UserActivity.objects.create(name='Nov', users=1600, sessions=3000)
UserActivity.objects.create(name='Dec', users=1700, sessions=3200)

# Create product distribution data
ProductDistribution.objects.create(name='Product A', value=35)
ProductDistribution.objects.create(name='Product B', value=25)
ProductDistribution.objects.create(name='Product C', value=20)
ProductDistribution.objects.create(name='Product D', value=15)
ProductDistribution.objects.create(name='Product E', value=5)

# Create performance metrics
PerformanceMetrics.objects.create(conversion=10.24, retention=74.59, satisfaction=95.54)

print("Sample data created successfully!")