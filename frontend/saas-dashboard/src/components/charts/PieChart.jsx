import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import Card from '../ui/Card.jsx';
import { useFilters } from '../../contexts/FilterContext.jsx';

const PieChartComponent = ({ data, title, dataKey, nameKey, colors }) => {
  const { filters, updateFilter, clearFilter } = useFilters();
  
  const handlePieClick = (data) => { // Removed index parameter
    const productName = data[nameKey];
    
    if (filters.product === productName) {
      clearFilter('product');
    } else {
      updateFilter('product', productName);
    }
  };
  
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent}) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
    const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);
  
    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        fontSize={12}
        fontWeight="bold"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };
  
  return (
    <Card title={title}>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomizedLabel}
              outerRadius={80}
              fill="#8884d8"
              dataKey={dataKey}
              nameKey={nameKey}
              onClick={handlePieClick} // Removed the second parameter
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={colors[index % colors.length]} 
                  stroke={filters.product === entry[nameKey] ? '#000' : '#fff'}
                  strokeWidth={filters.product === entry[nameKey] ? 2 : 1}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
      {filters.product && (
        <div className="filter-status">
          <span>Filtered by: {filters.product}</span>
          <button 
            onClick={() => clearFilter('product')}
            className="filter-clear"
          >
            Clear
          </button>
        </div>
      )}
    </Card>
  );
};

export default PieChartComponent;