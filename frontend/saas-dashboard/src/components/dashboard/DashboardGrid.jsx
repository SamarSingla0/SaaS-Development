import React, { useState } from 'react';
import { Responsive, WidthProvider } from 'react-grid-layout';
import BarChartComponent from '../charts/BarChart.jsx';
import LineChartComponent from '../charts/LineChart.jsx';
import PieChartComponent from '../charts/PieChart.jsx';
import DashboardWidget from './DashboardWidget.jsx';
import { useDashboardData } from '../../hooks/useDashboardData.js';
import { useFilters } from '../../contexts/FilterContext.jsx';

const ResponsiveGridLayout = WidthProvider(Responsive);

const DashboardGrid = () => {
  // Fix: Destructure error and refetch from useDashboardData
  const { data, isLoading, error, refetch } = useDashboardData();
  const { filters } = useFilters();
  const [layouts, setLayouts] = useState({
    lg: [
      { i: 'revenue', x: 0, y: 0, w: 6, h: 8 },
      { i: 'users', x: 6, y: 0, w: 6, h: 8 },
      { i: 'products', x: 0, y: 8, w: 6, h: 8 },
      { i: 'metrics', x: 6, y: 8, w: 6, h: 8 },
    ],
    md: [
      { i: 'revenue', x: 0, y: 0, w: 6, h: 8 },
      { i: 'users', x: 6, y: 0, w: 6, h: 8 },
      { i: 'products', x: 0, y: 8, w: 6, h: 8 },
      { i: 'metrics', x: 6, y: 8, w: 6, h: 8 },
    ],
    sm: [
      { i: 'revenue', x: 0, y: 0, w: 4, h: 8 },
      { i: 'users', x: 0, y: 8, w: 4, h: 8 },
      { i: 'products', x: 0, y: 16, w: 4, h: 8 },
      { i: 'metrics', x: 0, y: 24, w: 4, h: 8 },
    ],
    xs: [
      { i: 'revenue', x: 0, y: 0, w: 2, h: 8 },
      { i: 'users', x: 0, y: 8, w: 2, h: 8 },
      { i: 'products', x: 0, y: 16, w: 2, h: 8 },
      { i: 'metrics', x: 0, y: 24, w: 2, h: 8 },
    ]
  });
  
  const onLayoutChange = (layout, layouts) => {
    setLayouts(layouts);
  };
  
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4">
        <div className="bg-red-50 border-l-4 border-red-500 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Error loading dashboard data</h3>
              <div className="mt-2 text-sm text-red-700">
                <p>{error.message || 'An error occurred while fetching dashboard data.'}</p>
              </div>
              <div className="mt-4">
                <button
                  onClick={() => refetch()}
                  className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                  Try again
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!data) return <div>No data available</div>;

  
  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
  
  return (
    <div className="p-4">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
        <div className="text-sm text-gray-600">
          {Object.keys(filters).length > 0 ? (
            <span>
              Active filters: {Object.values(filters).join(', ')}
            </span>
          ) : (
            <span>No active filters</span>
          )}
        </div>
      </div>
      
      <ResponsiveGridLayout
        className="layout"
        layouts={layouts}
        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
        cols={{ lg: 12, md: 12, sm: 8, xs: 4, xxs: 2 }}
        rowHeight={30}
        onLayoutChange={onLayoutChange}
        isDraggable={false}
        isResizable={true}
        compactType={null}
        preventCollision={false}
        cancelDrag=".chart-container"
      >
        <div key="revenue" className="overflow-hidden">
          <BarChartComponent 
            data={data.revenueData} 
            title="Revenue & Profit" 
            dataKeys={['revenue', 'profit']} 
            colors={[COLORS[0], COLORS[1]]} 
          />
        </div>
        
        <div key="users" className="overflow-hidden">
          <LineChartComponent 
            data={data.userActivity} 
            title="User Activity" 
            dataKeys={['users', 'sessions']} 
            colors={[COLORS[2], COLORS[3]]} 
          />
        </div>
        
        <div key="products" className="overflow-hidden">
          <PieChartComponent 
            data={data.productDistribution} 
            title="Product Distribution" 
            dataKey="value" 
            nameKey="name" 
            colors={COLORS} 
          />
        </div>
        
        <div key="metrics" className="overflow-hidden">
          <DashboardWidget title="Performance Metrics">
            <div className="metrics-grid">
              <div className="metric-card" style={{backgroundColor: '#eff6ff'}}>
                <div className="metric-value" style={{color: '#2563eb'}}>{data.performanceMetrics.conversion}%</div>
                <div className="metric-label">Conversion Rate</div>
              </div>
              <div className="metric-card" style={{backgroundColor: '#f0fdf4'}}>
                <div className="metric-value" style={{color: '#16a34a'}}>{data.performanceMetrics.retention}%</div>
                <div className="metric-label">Retention</div>
              </div>
              <div className="metric-card" style={{backgroundColor: '#fefce8'}}>
                <div className="metric-value" style={{color: '#ca8a04'}}>{data.performanceMetrics.satisfaction}%</div>
                <div className="metric-label">Satisfaction</div>
              </div>
            </div>
          </DashboardWidget>
        </div>
      </ResponsiveGridLayout>
    </div>
  );
};

export default DashboardGrid;