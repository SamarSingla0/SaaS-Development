import React from 'react';

const Sidebar = ({ activePage, setActivePage }) => {
  const menuItems = [
    { name: 'Dashboard', icon: '📊', key: 'dashboard' },
    { name: 'Analytics', icon: '📈', key: 'analytics' },
    { name: 'Reports', icon: '📑', key: 'reports' },
    { name: 'Settings', icon: '⚙️', key: 'settings' },
  ];
  
  return (
    <aside className="sidebar">
      <div className="p-4">
        <h2 className="sidebar-title">Navigation</h2>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <a
            key={item.key}
            href="#"
            className={`sidebar-nav-item ${activePage === item.key ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              setActivePage(item.key);
            }}
          >
            <span className="sidebar-nav-icon">{item.icon}</span>
            {item.name}
          </a>
        ))}
      </nav>
      
      <div className="sidebar-filters">
        <h3 className="sidebar-filters-title">Filters</h3>
        <div className="filter-group">
          <div className="filter-item">
            <label className="filter-label">Date Range</label>
            <select className="filter-select">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
              <option>Year to date</option>
            </select>
          </div>
          <div className="filter-item">
            <label className="filter-label">Product</label>
            <select className="filter-select">
              <option>All Products</option>
              <option>Product A</option>
              <option>Product B</option>
              <option>Product C</option>
            </select>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;