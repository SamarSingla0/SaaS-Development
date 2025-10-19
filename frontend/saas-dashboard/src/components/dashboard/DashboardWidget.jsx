// src/components/dashboard/DashboardWidget.jsx

import React from 'react';

const DashboardWidget = ({ children, className = '', title, ...props }) => {
  const handleWidgetClick = (e) => {
    // Prevent the click from bubbling up to the grid item
    e.stopPropagation();
  };

  return (
    <div 
      className={`bg-white rounded-lg shadow-sm border border-gray-200 p-4 h-full ${className}`} 
      onClick={handleWidgetClick}
      {...props}
    >
      {title && <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>}
      {children}
    </div>
  );
};

export default DashboardWidget;