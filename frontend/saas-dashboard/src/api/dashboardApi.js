// src/api/dashboardApi.js

// Use Vite's environment variable syntax
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

// Get auth token from localStorage
const getToken = () => {
  return localStorage.getItem('token');
};

// Common headers for authenticated requests
const getAuthHeaders = () => {
  const token = getToken();
  return token ? {
    'Content-Type': 'application/json',
    'Authorization': `Token ${token}`
  } : {
    'Content-Type': 'application/json'
  };
};

// Fetch dashboard data from Django backend
export const fetchDashboardData = async (filters = {}) => {
  try {
    // Build query string from filters
    const queryParams = new URLSearchParams();
    Object.keys(filters).forEach(key => {
      if (filters[key]) {
        queryParams.append(key, filters[key]);
      }
    });
    
    const queryString = queryParams.toString();
    const url = `${API_URL}/dashboard/${queryString ? `?${queryString}` : ''}`;
    
    const response = await fetch(url, {
      headers: getAuthHeaders()
    });
    
    if (!response.ok) {
      if (response.status === 401) {
        // Token is invalid, user should login again
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
      throw new Error('Network response was not ok');
    }
    
    const data = await response.json();
    
    // Transform the data to match our frontend structure
    return {
      revenueData: data.revenue_data.map(item => ({
        name: item.name,
        revenue: item.revenue,
        profit: item.profit
      })),
      userActivity: data.user_activity.map(item => ({
        name: item.name,
        users: item.users,
        sessions: item.sessions
      })),
      productDistribution: data.product_distribution.map(item => ({
        name: item.name,
        value: item.value
      })),
      performanceMetrics: {
        conversion: data.performance_metrics.conversion,
        retention: data.performance_metrics.retention,
        satisfaction: data.performance_metrics.satisfaction
      },
      layout: data.layout ? data.layout.layout_data : null
    };
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    throw error;
  }
};

// Save dashboard layout
export const saveDashboardLayout = async (layout) => {
  try {
    const response = await fetch(`${API_URL}/save-layout/`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ layout })
    });
    
    if (!response.ok) {
      throw new Error('Failed to save layout');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error saving layout:', error);
    throw error;
  }
};

// Add user's revenue data
export const addRevenueData = async (data) => {
  try {
    const response = await fetch(`${API_URL}/add-revenue/`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    
    if (!response.ok) {
      throw new Error('Failed to add revenue data');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error adding revenue data:', error);
    throw error;
  }
};

// Add user's activity data
export const addUserActivity = async (data) => {
  try {
    const response = await fetch(`${API_URL}/add-user-activity/`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    
    if (!response.ok) {
      throw new Error('Failed to add user activity data');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error adding user activity data:', error);
    throw error;
  }
};

// Add user's product distribution data
export const addProductDistribution = async (data) => {
  try {
    const response = await fetch(`${API_URL}/add-product-distribution/`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    
    if (!response.ok) {
      throw new Error('Failed to add product distribution data');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error adding product distribution data:', error);
    throw error;
  }
};

// Add user's performance metrics
export const addPerformanceMetrics = async (data) => {
  try {
    const response = await fetch(`${API_URL}/add-performance-metrics/`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    
    if (!response.ok) {
      throw new Error('Failed to add performance metrics');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error adding performance metrics:', error);
    throw error;
  }
};

// Mock function for filtered data (for now, it returns the same data)
export const fetchFilteredData = async (filters) => {
  // In a real app, you would make a request to a filtered endpoint
  return fetchDashboardData(filters);
};