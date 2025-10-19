import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Header from "./components/layout/Header.jsx";
import Sidebar from "./components/layout/Sidebar.jsx";
import DashboardGrid from "./components/dashboard/DashboardGrid.jsx";
import Analytics from "./components/analytics/Analytics.jsx";
import Reports from "./components/reports/Reports.jsx";
import Settings from "./components/settings/Settings.jsx";
import { FilterProvider } from './contexts/FilterContext.jsx';
import './styles/index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      refetchOnWindowFocus: true,
      refetchOnMount: true,
    },
  },
});

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  
  return (
    <QueryClientProvider client={queryClient}>
      <FilterProvider>
        <div className="min-h-screen flex-col">
          <Header />
          <div className="flex flex-1 overflow-hidden">
            <Sidebar activePage={activePage} setActivePage={setActivePage} />
            <main className="flex-1 overflow-auto main-content">
              {activePage === 'dashboard' && <DashboardGrid />}
              {activePage === 'analytics' && <Analytics />}
              {activePage === 'reports' && <Reports />}
              {activePage === 'settings' && <Settings />}
            </main>
          </div>
        </div>
      </FilterProvider>
    </QueryClientProvider>
  );
}

export default App;