import { DashboardData } from '../types';
import { MOCK_DATA } from './mockData';

// In a real deployment, this would point to the Python backend URL
// const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';
const USE_MOCK = true; // Toggle for demo purposes

export const fetchDashboardData = async (): Promise<DashboardData> => {
  if (USE_MOCK) {
    // Simulate network latency
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(MOCK_DATA);
      }, 800);
    });
  }

  // Real backend implementation pattern
  /*
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE_URL}/api/dashboard`, {
     headers: { 'Authorization': `Bearer ${token}` }
  });
  if (!response.ok) {
    throw new Error('Failed to fetch dashboard data');
  }
  return response.json();
  */
  throw new Error("Backend not connected in demo mode");
};

export const generateExportData = (data: DashboardData, format: 'csv' | 'json') => {
  if (USE_MOCK) {
    // Client-side export for demo
    let content = '';
    let mimeType = '';
    let filename = `lumina_export_${new Date().getTime()}`;

    if (format === 'json') {
      content = JSON.stringify(data, null, 2);
      mimeType = 'application/json';
      filename += '.json';
    } else {
      // Simple CSV of transactions
      const headers = ['ID', 'Date', 'Product', 'Category', 'Amount', 'Status', 'Region'];
      const rows = data.recentTransactions.map(t => 
        [t.id, t.date, t.product, t.category, t.amount, t.status, t.region].join(',')
      );
      content = [headers.join(','), ...rows].join('\n');
      mimeType = 'text/csv';
      filename += '.csv';
    }

    const blob = new Blob([content], { type: mimeType });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
    return;
  }

  // Real backend implementation
  /*
  window.open(`${API_BASE_URL}/api/export/${format}?token=${localStorage.getItem('token')}`);
  */
};