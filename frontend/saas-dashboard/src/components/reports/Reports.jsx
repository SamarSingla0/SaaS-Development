// src/components/reports/Reports.jsx
import React, { useState } from 'react';
import Card from '../ui/Card.jsx';

const Reports = () => {
  const [activeTab, setActiveTab] = useState('generate');
  const [selectedReport, setSelectedReport] = useState('revenue');
  const [dateRange, setDateRange] = useState('last-30-days');
  const [format, setFormat] = useState('pdf');
  
  // Mock saved reports
  const savedReports = [
    { id: 1, name: 'Monthly Revenue Report', date: '2023-10-15', format: 'PDF' },
    { id: 2, name: 'User Activity Q3', date: '2023-09-30', format: 'Excel' },
    { id: 3, name: 'Product Performance', date: '2023-10-10', format: 'CSV' },
  ];
  
  // Report templates
  const reportTemplates = [
    { id: 'revenue', name: 'Revenue Report', description: 'Detailed revenue analysis with trends and comparisons' },
    { id: 'users', name: 'User Analytics Report', description: 'User growth, engagement, and retention metrics' },
    { id: 'products', name: 'Product Performance Report', description: 'Product metrics and distribution analysis' },
    { id: 'custom', name: 'Custom Report', description: 'Build your own report with selected metrics' },
  ];
  
  const handleGenerateReport = () => {
    // In a real app, this would generate the report
    alert(`Generating ${reportTemplates.find(r => r.id === selectedReport)?.name} for ${dateRange} in ${format.toUpperCase()} format`);
  };
  
  const handleDownloadReport = (reportId) => {
    // In a real app, this would download the report
    alert(`Downloading report ${reportId}`);
  };
  
  return (
    <div className="reports-container">
      <h1 className="reports-title">Reports</h1>
      <p className="reports-description">Generate, view, and download detailed reports of your business metrics</p>
      
      {/* Reports Tabs */}
      <div className="reports-tabs">
        <button 
          className={`tab-button ${activeTab === 'generate' ? 'active' : ''}`}
          onClick={() => setActiveTab('generate')}
        >
          Generate Reports
        </button>
        <button 
          className={`tab-button ${activeTab === 'saved' ? 'active' : ''}`}
          onClick={() => setActiveTab('saved')}
        >
          Saved Reports
        </button>
        <button 
          className={`tab-button ${activeTab === 'scheduled' ? 'active' : ''}`}
          onClick={() => setActiveTab('scheduled')}
        >
          Scheduled Reports
        </button>
      </div>
      
      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'generate' && (
          <div className="generate-reports">
            <div className="reports-grid">
              <div className="report-builder">
                <Card title="Report Builder">
                  <div className="form-group">
                    <label className="form-label">Select Report Type</label>
                    <div className="report-templates">
                      {reportTemplates.map(template => (
                        <div 
                          key={template.id}
                          className={`report-template ${selectedReport === template.id ? 'selected' : ''}`}
                          onClick={() => setSelectedReport(template.id)}
                        >
                          <h3 className="template-name">{template.name}</h3>
                          <p className="template-description">{template.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Date Range</label>
                    <select 
                      className="form-select"
                      value={dateRange}
                      onChange={(e) => setDateRange(e.target.value)}
                    >
                      <option value="last-7-days">Last 7 Days</option>
                      <option value="last-30-days">Last 30 Days</option>
                      <option value="last-90-days">Last 90 Days</option>
                      <option value="year-to-date">Year to Date</option>
                      <option value="custom">Custom Range</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Export Format</label>
                    <div className="format-options">
                      {['pdf', 'excel', 'csv'].map(fmt => (
                        <div 
                          key={fmt}
                          className={`format-option ${format === fmt ? 'selected' : ''}`}
                          onClick={() => setFormat(fmt)}
                        >
                          {fmt.toUpperCase()}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <button 
                    className="generate-btn"
                    onClick={handleGenerateReport}
                  >
                    Generate Report
                  </button>
                </Card>
              </div>
              
              <div className="report-preview">
                <Card title="Report Preview">
                  <div className="preview-content">
                    <h3 className="preview-title">{reportTemplates.find(r => r.id === selectedReport)?.name}</h3>
                    <div className="preview-metrics">
                      <div className="preview-metric">
                        <div className="metric-value">$42,580</div>
                        <div className="metric-label">Total Revenue</div>
                      </div>
                      <div className="preview-metric">
                        <div className="metric-value">+12.5%</div>
                        <div className="metric-label">Growth</div>
                      </div>
                      <div className="preview-metric">
                        <div className="metric-value">1,245</div>
                        <div className="metric-label">New Users</div>
                      </div>
                    </div>
                    <div className="preview-chart">
                      <div className="chart-placeholder">
                        <p>Chart preview will appear here</p>
                      </div>
                    </div>
                    <div className="preview-table">
                      <div className="table-placeholder">
                        <p>Data table preview will appear here</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'saved' && (
          <div className="saved-reports">
            <Card title="Saved Reports">
              <div className="reports-list">
                {savedReports.map(report => (
                  <div key={report.id} className="report-item">
                    <div className="report-info">
                      <h3 className="report-name">{report.name}</h3>
                      <div className="report-meta">
                        <span className="report-date">{report.date}</span>
                        <span className="report-format">{report.format}</span>
                      </div>
                    </div>
                    <div className="report-actions">
                      <button 
                        className="action-btn view-btn"
                        onClick={() => alert(`Viewing report ${report.id}`)}
                      >
                        View
                      </button>
                      <button 
                        className="action-btn download-btn"
                        onClick={() => handleDownloadReport(report.id)}
                      >
                        Download
                      </button>
                      <button 
                        className="action-btn delete-btn"
                        onClick={() => alert(`Deleting report ${report.id}`)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
        
        {activeTab === 'scheduled' && (
          <div className="scheduled-reports">
            <Card title="Scheduled Reports">
              <div className="empty-state">
                <p>No scheduled reports yet</p>
                <button className="schedule-btn">
                  Schedule New Report
                </button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;