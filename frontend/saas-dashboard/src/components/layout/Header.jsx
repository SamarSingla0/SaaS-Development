import React from 'react';
import { useQueryClient } from '@tanstack/react-query';

const Header = () => {
  const queryClient = useQueryClient();
  
  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ['dashboardData'] });
  };
  
  // This would come from your authentication system
  const currentUser = {
    name: "John Doe" // or get this from context/state
  };
  
  // Get the first letter of the first name
  const userInitial = currentUser.name.charAt(0);
  
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="text-xl font-bold text-blue-600">Analytics Dashboard</h1>
        <div className="flex items-center space-x-4">
          <button 
            onClick={handleRefresh}
            className="btn btn-primary"
          >
            Refresh Data
          </button>
          <div className="user-avatar btn">
            <span className="user-avatar-initial">{userInitial}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;