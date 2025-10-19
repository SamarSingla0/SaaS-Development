import React, { createContext, useContext, useState } from 'react';

// Create the context
const FilterContext = createContext();

// Create the provider component
export const FilterProvider = ({ children }) => {
  const [filters, setFilters] = useState({
    dateRange: 'Last 7 days',
    product: null,
    month: null
  });
  
  const updateFilter = (key, value) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      [key]: value
    }));
  };
  
  const clearFilter = (key) => {
    setFilters(prevFilters => {
      const newFilters = { ...prevFilters };
      delete newFilters[key];
      return newFilters;
    });
  };
  
  const clearAllFilters = () => {
    setFilters({
      dateRange: 'Last 7 days',
      product: null,
      month: null
    });
  };
  
  // Value object that will be provided to consuming components
  const contextValue = {
    filters,
    updateFilter,
    clearFilter,
    clearAllFilters
  };
  
  return (
    <FilterContext.Provider value={contextValue}>
      {children}
    </FilterContext.Provider>
  );
};

// Create a custom hook for using the context
export const useFilters = () => {
  const context = useContext(FilterContext);
  
  if (context === undefined) {
    throw new Error('useFilters must be used within a FilterProvider');
  }
  
  return context;
};