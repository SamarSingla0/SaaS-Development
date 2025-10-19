// src/components/analytics/Analytics.jsx
import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import Card from '../ui/Card.jsx';
import { useDashboardData } from '../../hooks/useDashboardData.js';
import { useFilters } from '../../contexts/FilterContext.jsx';

const Analytics = () => {
  const { data, isLoading } = useDashboardData();
  // FIX: Destructure only the needed properties from useFilters().
  // If 'filters' is not used in this component, it should be omitted
  // to resolve the 'value is never read' and 'assigned a value but never used' errors.
  // const { filters } = useFilters(); // OLD LINE
  useFilters(); // NEW LINE - Calling the hook without destructuring any return value

  const [activeTab, setActiveTab] = useState('revenue');
  
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }
  
  if (!data) return <div>No data available</div>;
  
  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
  
  // Prepare comparison data
  const comparisonData = data.revenueData.map(item => ({
    name: item.name,
    revenue: item.revenue,
    profit: item.profit,
    target: Math.floor(item.revenue * 1.2), // 20% higher target
    lastYear: Math.floor(item.revenue * 0.8) // 20% lower than current
  }));
  
  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <h1 className="analytics-title">Analytics</h1>
        <p className="analytics-description">Detailed analysis of your business metrics and performance</p>
      </div>
      
      {/* Analytics Tabs */}
      <div className="analytics-tabs">
        <button 
          className={`tab-button ${activeTab === 'revenue' ? 'active' : ''}`}
          onClick={() => setActiveTab('revenue')}
        >
          Revenue Analysis
        </button>
        <button 
          className={`tab-button ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          User Analytics
        </button>
        <button 
          className={`tab-button ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          Product Performance
        </button>
      </div>
      
      {/* Tab Content */}
      <div className="analytics-content">
        {activeTab === 'revenue' && (
          <div className="tab-content">
            <div className="analytics-grid">
              <div className="analytics-card">
                <Card title="Revenue vs Target">
                  <div className="chart-container">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={comparisonData}
                        margin={{
                          top: 20,
                          right: 30,
                          left: 20,
                          bottom: 5,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="revenue" fill="#3b82f6" name="Actual Revenue" />
                        <Bar dataKey="target" fill="#10b981" name="Target Revenue" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </Card>
              </div>
              
              <div className="analytics-card">
                <Card title="Revenue Trend">
                  <div className="chart-container">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={comparisonData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} name="Revenue" />
                        <Area type="monotone" dataKey="lastYear" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} name="Last Year" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </Card>
              </div>
              
              <div className="analytics-card">
                <Card title="Revenue Metrics">
                  <div className="metrics-table">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Metric</th>
                          <th>Current</th>
                          <th>Previous</th>
                          <th>Change</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Total Revenue</td>
                          <td>${data.revenueData.reduce((sum, item) => sum + item.revenue, 0).toLocaleString()}</td>
                          <td>${(data.revenueData.reduce((sum, item) => sum + item.revenue, 0) * 0.8).toLocaleString()}</td>
                          <td className="positive">+20%</td>
                        </tr>
                        <tr>
                          <td>Avg. Monthly Revenue</td>
                          <td>${(data.revenueData.reduce((sum, item) => sum + item.revenue, 0) / data.revenueData.length).toLocaleString(undefined, {maximumFractionDigits: 0})}</td>
                          <td>${(data.revenueData.reduce((sum, item) => sum + item.revenue, 0) / data.revenueData.length * 0.8).toLocaleString(undefined, {maximumFractionDigits: 0})}</td>
                          <td className="positive">+20%</td>
                        </tr>
                        <tr>
                          <td>Profit Margin</td>
                          <td>{(data.revenueData.reduce((sum, item) => sum + item.profit, 0) / data.revenueData.reduce((sum, item) => sum + item.revenue, 0) * 100).toFixed(1)}%</td>
                          <td>{(data.revenueData.reduce((sum, item) => sum + item.profit, 0) / data.revenueData.reduce((sum, item) => sum + item.revenue, 0) * 100 * 0.8).toFixed(1)}%</td>
                          <td className="positive">+2.5%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'users' && (
          <div className="tab-content">
            <div className="analytics-grid">
              <div className="analytics-card">
                <Card title="User Growth">
                  <div className="chart-container">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={data.userActivity}
                        margin={{
                          top: 5,
                          right: 30,
                          left: 20,
                          bottom: 5,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="users" stroke="#3b82f6" activeDot={{ r: 8 }} name="Active Users" />
                        <Line type="monotone" dataKey="sessions" stroke="#10b981" name="Sessions" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </Card>
              </div>
              
              <div className="analytics-card">
                <Card title="User Engagement">
                  <div className="chart-container">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={data.userActivity}
                        margin={{
                          top: 5,
                          right: 30,
                          left: 20,
                          bottom: 5,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="users" fill="#3b82f6" name="Active Users" />
                        <Bar dataKey="sessions" fill="#10b981" name="Sessions" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </Card>
              </div>
              
              <div className="analytics-card">
                <Card title="User Metrics">
                  <div className="metrics-table">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Metric</th>
                          <th>Current</th>
                          <th>Previous</th>
                          <th>Change</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Active Users</td>
                          <td>{data.userActivity.reduce((sum, item) => sum + item.users, 0).toLocaleString()}</td>
                          <td>{(data.userActivity.reduce((sum, item) => sum + item.users, 0) * 0.8).toLocaleString()}</td>
                          <td className="positive">+25%</td>
                        </tr>
                        <tr>
                          <td>Sessions</td>
                          <td>{data.userActivity.reduce((sum, item) => sum + item.sessions, 0).toLocaleString()}</td>
                          <td>{(data.userActivity.reduce((sum, item) => sum + item.sessions, 0) * 0.8).toLocaleString()}</td>
                          <td className="positive">+20%</td>
                        </tr>
                        <tr>
                          <td>Sessions per User</td>
                          <td>{(data.userActivity.reduce((sum, item) => sum + item.sessions, 0) / data.userActivity.reduce((sum, item) => sum + item.users, 0)).toFixed(1)}</td>
                          <td>{(data.userActivity.reduce((sum, item) => sum + item.sessions, 0) / data.userActivity.reduce((sum, item) => sum + item.users, 0) * 0.8).toFixed(1)}</td>
                          <td className="negative">-4%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'products' && (
          <div className="tab-content">
            <div className="analytics-grid">
              <div className="analytics-card">
                <Card title="Product Performance">
                  <div className="chart-container">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={data.productDistribution}
                        margin={{
                          top: 5,
                          right: 30,
                          left: 20,
                          bottom: 5,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="value" fill="#3b82f6" name="Performance" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </Card>
              </div>
              
              <div className="analytics-card">
                <Card title="Product Distribution">
                  <div className="chart-container">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={data.productDistribution}
                        margin={{
                          top: 5,
                          right: 30,
                          left: 20,
                          bottom: 5,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="value" fill="#10b981" name="Distribution" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </Card>
              </div>
              
              <div className="analytics-card">
                <Card title="Product Metrics">
                  <div className="metrics-table">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Product</th>
                          <th>Performance</th>
                          <th>Distribution</th>
                          <th>Change</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.productDistribution.map((product, index) => (
                          <tr key={index}>
                            <td>{product.name}</td>
                            <td>{product.value}</td>
                            <td>{(product.value / data.productDistribution.reduce((sum, p) => sum + p.value, 0) * 100).toFixed(1)}%</td>
                            <td className={index % 2 === 0 ? 'positive' : 'negative'}>
                              {index % 2 === 0 ? '+' : '-'}{Math.floor(Math.random() * 10 + 5)}%
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Export Options */}
      <div className="analytics-export">
        <Card title="Export Options">
          <div className="export-buttons">
            <button className="export-btn">Export as PDF</button>
            <button className="export-btn">Export as CSV</button>
            <button className="export-btn">Export as Excel</button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;