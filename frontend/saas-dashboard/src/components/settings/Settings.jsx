// src/components/settings/Settings.jsx
import React, { useState } from 'react';
import Card from '../ui/Card.jsx';

const Settings = () => {
  // State for user preferences
  const [userPreferences, setUserPreferences] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    notifications: {
      email: true,
      push: false,
      weeklyReport: true
    },
    theme: 'light',
    language: 'en',
    timezone: 'UTC'
  });

  // State for dashboard settings
  const [dashboardSettings, setDashboardSettings] = useState({
    refreshInterval: 5,
    defaultDateRange: 'Last 7 days',
    showMetrics: true,
    compactMode: false,
    autoRefresh: true
  });

  // State for active tab
  const [activeTab, setActiveTab] = useState('profile');

  // Handle user preference changes
  const handleUserPreferenceChange = (key, value) => {
    setUserPreferences(prev => ({
      ...prev,
      [key]: value
    }));
  };

  // Handle notification preference changes
  const handleNotificationChange = (type, value) => {
    setUserPreferences(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [type]: value
      }
    }));
  };

  // Handle dashboard setting changes
  const handleDashboardSettingChange = (key, value) => {
    setDashboardSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would save to a backend
    console.log('Saving settings:', { userPreferences, dashboardSettings });
    alert('Settings saved successfully!');
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h1 className="settings-title">Settings</h1>
        <p className="settings-description">Manage your account preferences and dashboard settings</p>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Settings Tabs */}
        <div className="settings-tabs">
          <button 
            type="button"
            className={`tab-button ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            Profile
          </button>
          <button 
            type="button"
            className={`tab-button ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button 
            type="button"
            className={`tab-button ${activeTab === 'notifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('notifications')}
          >
            Notifications
          </button>
          <button 
            type="button"
            className={`tab-button ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            Security
          </button>
        </div>

        {/* Tab Content */}
        <div className="settings-content">
          {activeTab === 'profile' && (
            <div className="tab-content">
              <Card title="Profile Information">
                <div className="form-group">
                  <div className="form-row">
                    <div className="form-col">
                      <label className="form-label">Full Name</label>
                      <input 
                        type="text" 
                        className="form-input"
                        value={userPreferences.name}
                        onChange={(e) => handleUserPreferenceChange('name', e.target.value)}
                      />
                    </div>
                    <div className="form-col">
                      <label className="form-label">Email Address</label>
                      <input 
                        type="email" 
                        className="form-input"
                        value={userPreferences.email}
                        onChange={(e) => handleUserPreferenceChange('email', e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-col">
                      <label className="form-label">Language</label>
                      <select 
                        className="form-select"
                        value={userPreferences.language}
                        onChange={(e) => handleUserPreferenceChange('language', e.target.value)}
                      >
                        <option value="en">English</option>
                        <option value="es">Spanish</option>
                        <option value="fr">French</option>
                        <option value="de">German</option>
                      </select>
                    </div>
                    <div className="form-col">
                      <label className="form-label">Timezone</label>
                      <select 
                        className="form-select"
                        value={userPreferences.timezone}
                        onChange={(e) => handleUserPreferenceChange('timezone', e.target.value)}
                      >
                        <option value="UTC">UTC</option>
                        <option value="EST">Eastern Time</option>
                        <option value="CST">Central Time</option>
                        <option value="PST">Pacific Time</option>
                      </select>
                    </div>
                  </div>
                </div>
              </Card>

              <Card title="Appearance">
                <div className="form-group">
                  <div className="form-row">
                    <div className="form-col">
                      <label className="form-label">Theme</label>
                      <div className="theme-options">
                        <label className="theme-option">
                          <input 
                            type="radio" 
                            name="theme" 
                            value="light"
                            checked={userPreferences.theme === 'light'}
                            onChange={() => handleUserPreferenceChange('theme', 'light')}
                          />
                          <div className="theme-preview light-theme">
                            <span>Light</span>
                          </div>
                        </label>
                        <label className="theme-option">
                          <input 
                            type="radio" 
                            name="theme" 
                            value="dark"
                            checked={userPreferences.theme === 'dark'}
                            onChange={() => handleUserPreferenceChange('theme', 'dark')}
                          />
                          <div className="theme-preview dark-theme">
                            <span>Dark</span>
                          </div>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'dashboard' && (
            <div className="tab-content">
              <Card title="Dashboard Settings">
                <div className="form-group">
                  <div className="form-row">
                    <div className="form-col">
                      <label className="form-label">Refresh Interval (minutes)</label>
                      <select 
                        className="form-select"
                        value={dashboardSettings.refreshInterval}
                        onChange={(e) => handleDashboardSettingChange('refreshInterval', parseInt(e.target.value))}
                      >
                        <option value={1}>1 minute</option>
                        <option value={5}>5 minutes</option>
                        <option value={10}>10 minutes</option>
                        <option value={30}>30 minutes</option>
                      </select>
                    </div>
                    <div className="form-col">
                      <label className="form-label">Default Date Range</label>
                      <select 
                        className="form-select"
                        value={dashboardSettings.defaultDateRange}
                        onChange={(e) => handleDashboardSettingChange('defaultDateRange', e.target.value)}
                      >
                        <option>Last 7 days</option>
                        <option>Last 30 days</option>
                        <option>Last 90 days</option>
                        <option>Year to date</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-col">
                      <label className="form-label">Layout Options</label>
                      <div className="checkbox-group">
                        <label className="checkbox-label">
                          <input 
                            type="checkbox"
                            checked={dashboardSettings.showMetrics}
                            onChange={(e) => handleDashboardSettingChange('showMetrics', e.target.checked)}
                          />
                          Show metrics cards
                        </label>
                        <label className="checkbox-label">
                          <input 
                            type="checkbox"
                            checked={dashboardSettings.compactMode}
                            onChange={(e) => handleDashboardSettingChange('compactMode', e.target.checked)}
                          />
                          Compact mode
                        </label>
                        <label className="checkbox-label">
                          <input 
                            type="checkbox"
                            checked={dashboardSettings.autoRefresh}
                            onChange={(e) => handleDashboardSettingChange('autoRefresh', e.target.checked)}
                          />
                          Auto-refresh data
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card title="Widget Management">
                <div className="widget-list">
                  <div className="widget-item">
                    <div className="widget-info">
                      <h4>Revenue & Profit</h4>
                      <p>Bar chart showing revenue and profit trends</p>
                    </div>
                    <div className="widget-controls">
                      <label className="switch">
                        <input type="checkbox" defaultChecked />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="widget-item">
                    <div className="widget-info">
                      <h4>User Activity</h4>
                      <p>Line chart showing user engagement metrics</p>
                    </div>
                    <div className="widget-controls">
                      <label className="switch">
                        <input type="checkbox" defaultChecked />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="widget-item">
                    <div className="widget-info">
                      <h4>Product Distribution</h4>
                      <p>Pie chart showing product performance</p>
                    </div>
                    <div className="widget-controls">
                      <label className="switch">
                        <input type="checkbox" defaultChecked />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="widget-item">
                    <div className="widget-info">
                      <h4>Performance Metrics</h4>
                      <p>Key performance indicators</p>
                    </div>
                    <div className="widget-controls">
                      <label className="switch">
                        <input type="checkbox" defaultChecked />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="tab-content">
              <Card title="Notification Preferences">
                <div className="form-group">
                  <div className="form-row">
                    <div className="form-col">
                      <h3 className="form-subtitle">Email Notifications</h3>
                      <div className="checkbox-group">
                        <label className="checkbox-label">
                          <input 
                            type="checkbox"
                            checked={userPreferences.notifications.email}
                            onChange={(e) => handleNotificationChange('email', e.target.checked)}
                          />
                          Receive email notifications
                        </label>
                        <label className="checkbox-label">
                          <input 
                            type="checkbox"
                            checked={userPreferences.notifications.weeklyReport}
                            onChange={(e) => handleNotificationChange('weeklyReport', e.target.checked)}
                          />
                          Weekly summary report
                        </label>
                      </div>
                    </div>
                    
                    <div className="form-col">
                      <h3 className="form-subtitle">Push Notifications</h3>
                      <div className="checkbox-group">
                        <label className="checkbox-label">
                          <input 
                            type="checkbox"
                            checked={userPreferences.notifications.push}
                            onChange={(e) => handleNotificationChange('push', e.target.checked)}
                          />
                          Browser push notifications
                        </label>
                      </div>
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-col">
                      <h3 className="form-subtitle">Alert Triggers</h3>
                      <div className="checkbox-group">
                        <label className="checkbox-label">
                          <input type="checkbox" defaultChecked />
                          Revenue drops below threshold
                        </label>
                        <label className="checkbox-label">
                          <input type="checkbox" defaultChecked />
                          New user milestone reached
                        </label>
                        <label className="checkbox-label">
                          <input type="checkbox" defaultChecked />
                          System maintenance scheduled
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="tab-content">
              <Card title="Password">
                <div className="form-group">
                  <div className="form-row">
                    <div className="form-col">
                      <label className="form-label">Current Password</label>
                      <input type="password" className="form-input" />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-col">
                      <label className="form-label">New Password</label>
                      <input type="password" className="form-input" />
                    </div>
                    <div className="form-col">
                      <label className="form-label">Confirm New Password</label>
                      <input type="password" className="form-input" />
                    </div>
                  </div>
                  
                  <button type="button" className="btn btn-primary">Change Password</button>
                </div>
              </Card>

              <Card title="Two-Factor Authentication">
                <div className="two-factor-section">
                  <div className="two-factor-info">
                    <h3>Two-Factor Authentication (2FA)</h3>
                    <p>Add an extra layer of security to your account by enabling two-factor authentication.</p>
                  </div>
                  
                  <div className="two-factor-status">
                    <div className="status-indicator disabled">
                      <span className="status-dot"></span>
                      <span>Disabled</span>
                    </div>
                    <button type="button" className="btn btn-primary">Enable 2FA</button>
                  </div>
                </div>
              </Card>

              <Card title="Active Sessions">
                <div className="sessions-list">
                  <div className="session-item current">
                    <div className="session-info">
                      <h4>Current Session</h4>
                      <p>Chrome on Windows • Last active: Now</p>
                      <p className="session-location">New York, NY</p>
                    </div>
                    <div className="session-status">
                      <span className="current-badge">Current</span>
                    </div>
                  </div>
                  
                  <div className="session-item">
                    <div className="session-info">
                      <h4>Safari on iPhone</h4>
                      <p>Last active: 2 hours ago</p>
                      <p className="session-location">San Francisco, CA</p>
                    </div>
                    <div className="session-actions">
                      <button type="button" className="btn-text">Revoke</button>
                    </div>
                  </div>
                  
                  <div className="session-item">
                    <div className="session-info">
                      <h4>Firefox on macOS</h4>
                      <p>Last active: Yesterday</p>
                      <p className="session-location">London, UK</p>
                    </div>
                    <div className="session-actions">
                      <button type="button" className="btn-text">Revoke</button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Save Button */}
          <div className="settings-actions">
            <button type="submit" className="btn btn-primary">Save Settings</button>
            <button type="button" className="btn btn-secondary">Reset to Defaults</button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Settings;