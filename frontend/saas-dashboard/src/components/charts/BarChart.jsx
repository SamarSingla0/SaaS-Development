import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from '../ui/Card.jsx';
import { useFilters } from '../../contexts/FilterContext.jsx';

const BarChartComponent = ({ data, title, dataKeys, colors }) => {
  const { filters, updateFilter, clearFilter } = useFilters();
  const [activeBar, setActiveBar] = useState(null);
  
  const handleBarClick = (data, index) => {
    const month = data.name;
    
    if (filters.month === month) {
      clearFilter('month');
      setActiveBar(null);
    } else {
      updateFilter('month', month);
      setActiveBar(index);
    }
  };
  
  return (
    <Card title={title}>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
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
              <Bar 
                key={key} 
                dataKey={key} 
                fill={colors[index]} 
                name={key.charAt(0).toUpperCase() + key.slice(1)}
                onClick={(data) => handleBarClick(data, index)}
                stroke={activeBar === index ? '#000' : 'none'}
                strokeWidth={activeBar === index ? 2 : 0}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
      {filters.month && (
        <div className="filter-status">
          <span>Filtered by: {filters.month}</span>
          <button 
            onClick={() => {
              clearFilter('month');
              setActiveBar(null);
            }}
            className="filter-clear"
          >
            Clear
          </button>
        </div>
      )}
    </Card>
  );
};

export default BarChartComponent;