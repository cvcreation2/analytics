import { Transaction, DashboardData } from '../types';

// Deterministic mock data generator
const generateMockData = (): DashboardData => {
  const categories = ['Electronics', 'Home & Garden', 'Fashion', 'Sports'];
  const regions = ['North America', 'Europe', 'Asia', 'Pacific'];
  const products = ['Wireless Earbuds', 'Smart Watch', 'Yoga Mat', 'Running Shoes', 'Coffee Maker', 'Desk Lamp'];

  const transactions: Transaction[] = Array.from({ length: 50 }).map((_, i) => ({
    id: `TRX-${1000 + i}`,
    date: new Date(Date.now() - Math.floor(Math.random() * 10) * 86400000).toISOString().split('T')[0],
    product: products[Math.floor(Math.random() * products.length)],
    category: categories[Math.floor(Math.random() * categories.length)],
    amount: Math.floor(Math.random() * 200) + 20,
    region: regions[Math.floor(Math.random() * regions.length)],
    status: Math.random() > 0.9 ? 'pending' : 'completed',
  }));

  const revenueTrend = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return {
      date: d.toISOString().split('T')[0],
      revenue: Math.floor(Math.random() * 5000) + 2000,
      orders: Math.floor(Math.random() * 100) + 20,
    };
  });

  const categoryDistribution = categories.map(cat => ({
    name: cat,
    value: Math.floor(Math.random() * 10000) + 1000
  }));

  return {
    totalRevenue: revenueTrend.reduce((acc, curr) => acc + curr.revenue, 0),
    totalOrders: revenueTrend.reduce((acc, curr) => acc + curr.orders, 0),
    averageOrderValue: 125.50,
    revenueTrend,
    categoryDistribution,
    recentTransactions: transactions.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 10),
    lastUpdated: new Date().toISOString()
  };
};

export const MOCK_DATA = generateMockData();