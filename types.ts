// Data Models
export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Transaction {
  id: string;
  date: string;
  product: string;
  category: string;
  amount: number;
  region: string;
  status: 'completed' | 'pending' | 'failed';
}

export interface DailyMetric {
  date: string;
  revenue: number;
  orders: number;
}

export interface CategoryMetric {
  name: string;
  value: number;
}

export interface DashboardData {
  totalRevenue: number;
  totalOrders: number;
  averageOrderValue: number;
  revenueTrend: DailyMetric[];
  categoryDistribution: CategoryMetric[];
  recentTransactions: Transaction[];
  lastUpdated: string;
}

// Service Types
export interface ApiResponse<T> {
  data: T;
  error?: string;
}

export interface AIAnalysisResult {
  trends: string[];
  recommendation: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}