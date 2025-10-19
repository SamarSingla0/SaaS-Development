// src/hooks/useDashboardData.js

import { useEffect } from 'react'; // Add this import
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchDashboardData } from '../api/dashboardApi';
import { useWebSocket } from './useWebSocket';
import { useFilters } from '../contexts/FilterContext.jsx';

export const useDashboardData = () => {
  const { filters } = useFilters();
  const queryClient = useQueryClient();
  
  // Set up WebSocket connection
  const { lastMessage } = useWebSocket('ws://localhost:8000/ws/dashboard/');
  
  // Update data when WebSocket message is received
  useEffect(() => {
    if (lastMessage) {
      // Invalidate the query to trigger a refetch
      queryClient.invalidateQueries({ queryKey: ['dashboardData', filters] });
    }
  }, [lastMessage, filters, queryClient]);
  
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['dashboardData', filters],
    queryFn: () => fetchDashboardData(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
    onError: (error) => {
      console.error('Error fetching dashboard data:', error);
    }
  });
  
  // Prefetch the data when the user hovers over a link or button
  const prefetchData = () => {
    queryClient.prefetchQuery({
      queryKey: ['dashboardData'],
      queryFn: fetchDashboardData,
      staleTime: 5 * 60 * 1000, // 5 minutes
    });
  };
  
  return {
    data,
    isLoading,
    error,
    refetch,
    prefetchData,
  };
};