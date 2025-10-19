// src/components/charts/LineChart.jsx

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from '../ui/Card.jsx';

const LineChartComponent = ({ data, title, dataKeys, colors }) => {
  // Prevent drag when clicking on chart
  const handleChartClick = (e) => {
    e.stopPropagation();
  };
  
  // Check if data is available
  if (!data || data.length === 0) {
    return (
      <Card title={title}>
        <div className="chart-container">
          <p>No data available</p>
        </div>
      </Card>
    );
  }
  
  return (
    <Card title={title}>
      <div 
        className="chart-container" 
        onClick={handleChartClick}
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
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
            {dataKeys.map((key, index) => (
              <Line 
                key={key} 
                type="monotone" 
                dataKey={key} 
                stroke={colors[index]} 
                activeDot={{ r: 8 }}
                name={key.charAt(0).toUpperCase() + key.slice(1)}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default LineChartComponent;