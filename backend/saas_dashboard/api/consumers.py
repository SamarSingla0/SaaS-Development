# api/consumers.py

import json
from channels.generic.websocket import AsyncWebsocketConsumer
from channels.db import database_sync_to_async
from .models import RevenueData, UserActivity, ProductDistribution, PerformanceMetrics

class DashboardConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.room_group_name = 'dashboard'
        
        # Join room group
        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )
        
        await self.accept()
    
    async def disconnect(self, close_code):
        # Leave room group
        await self.channel_layer.group_discard(
            self.room_group_name,
            self.channel_name
        )
    
    # Receive message from WebSocket
    async def receive(self, text_data):
        text_data_json = json.loads(text_data)
        message = text_data_json['message']
        
        # Send message to room group
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'dashboard_message',
                'message': message
            }
        )
    
    # Receive message from room group
    async def dashboard_message(self, event):
        message = event['message']
        
        # Send message to WebSocket
        await self.send(text_data=json.dumps({
            'message': message
        }))
    
    @database_sync_to_async
    def get_dashboard_data(self):
        revenue_data = RevenueData.objects.all()
        user_activity = UserActivity.objects.all()
        product_distribution = ProductDistribution.objects.all()
        performance_metrics = PerformanceMetrics.objects.last()
        
        return {
            'revenue_data': list(revenue_data.values()),
            'user_activity': list(user_activity.values()),
            'product_distribution': list(product_distribution.values()),
            'performance_metrics': {
                'conversion': performance_metrics.conversion,
                'retention': performance_metrics.retention,
                'satisfaction': performance_metrics.satisfaction
            }
        }