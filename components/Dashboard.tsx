import React, { useEffect, useState, useRef } from 'react';
import { DashboardData, AIAnalysisResult } from '../types';
import { fetchDashboardData, generateExportData } from '../services/apiService';
import { analyzeDashboardData } from '../services/geminiService';
import { useAuth } from '../context/AuthContext';
import { RevenueTrendChart, CategoryBarChart } from './Charts';
import { TransactionTable } from './TransactionTable';
import { 
  Activity, DollarSign, ShoppingCart, TrendingUp, 
  BrainCircuit, RefreshCw, AlertTriangle, Sparkles,
  Download, LogOut, Wifi, WifiOff
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysisResult | null>(null);
  const [analyzing, setAnalyzing] = useState<boolean>(false);
  const [hasApiKey, setHasApiKey] = useState<boolean>(!!process.env.API_KEY);
  const [isLive, setIsLive] = useState(false);
  
  // Real-time Simulation Refs
  const wsRef = useRef<WebSocket | null>(null);
  const intervalRef = useRef<number | null>(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchDashboardData();
      setData(result);
    } catch (err) {
      setError("Failed to connect to data service. Please check backend status.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Simulate Real-time WebSocket connection
  useEffect(() => {
    // In a real app, this would be: new WebSocket('wss://api.lumina.com/ws');
    // For demo, we simulate live updates
    setIsLive(true);
    
    intervalRef.current = window.setInterval(() => {
      setData(prev => {
        if (!prev) return null;
        // Simulate random live fluctuations
        const fluctuation = Math.floor(Math.random() * 200) - 50; 
        const newRevenue = prev.totalRevenue + fluctuation;
        const newOrders = prev.totalOrders + (Math.random() > 0.7 ? 1 : 0);
        
        return {
          ...prev,
          totalRevenue: newRevenue,
          totalOrders: newOrders,
          lastUpdated: new Date().toISOString()
        };
      });
    }, 3000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setIsLive(false);
    };
  }, []);

  const handleAIAnalysis = async () => {
    if (!data || !hasApiKey) return;
    setAnalyzing(true);
    try {
      const result = await analyzeDashboardData(data);
      setAiAnalysis(result);
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleExport = (format: 'csv' | 'json') => {
    if (!data) return;
    generateExportData(data, format);
  };

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-slate-950 text-slate-400">
        <div className="flex flex-col items-center gap-4">
          <RefreshCw className="h-8 w-8 animate-spin text-emerald-500" />
          <p>Loading Dashboard Pipeline...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-slate-950 text-slate-400">
        <div className="flex flex-col items-center gap-4 p-8 border border-red-900/50 bg-red-900/10 rounded-lg max-w-md text-center">
          <AlertTriangle className="h-10 w-10 text-red-500" />
          <h2 className="text-xl font-bold text-slate-200">System Error</h2>
          <p>{error}</p>
          <button 
            onClick={loadData}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-md text-white transition-colors"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 p-4 md:p-8">
      {/* Header */}
      <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-100 flex items-center gap-3">
            <Activity className="text-emerald-500" />
            Lumina Analytics
          </h1>
          <p className="text-slate-400 mt-1">
            Welcome back, <span className="text-slate-200 font-medium">{user?.name}</span>
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
           <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900/50 rounded-full border border-slate-800 text-xs font-medium">
             {isLive ? (
               <><Wifi size={14} className="text-emerald-500 animate-pulse" /> <span className="text-emerald-500">LIVE</span></>
             ) : (
               <><WifiOff size={14} className="text-slate-500" /> <span className="text-slate-500">OFFLINE</span></>
             )}
           </div>

           <div className="h-6 w-px bg-slate-800 mx-2 hidden md:block"></div>

           <div className="flex gap-2">
             <button 
               onClick={() => handleExport('csv')}
               className="flex items-center gap-2 px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
             >
               <Download size={14} /> CSV
             </button>
             <button 
               onClick={() => handleExport('json')}
               className="flex items-center gap-2 px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
             >
               <Download size={14} /> JSON
             </button>
           </div>

           <div className="h-6 w-px bg-slate-800 mx-2 hidden md:block"></div>

           <button 
             onClick={logout} 
             className="p-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-400 hover:bg-red-900/20 hover:text-red-400 hover:border-red-900/50 transition-all"
             title="Logout"
           >
             <LogOut size={18} />
           </button>
        </div>
      </header>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl shadow-lg relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <DollarSign size={80} />
          </div>
          <p className="text-sm font-medium text-slate-400">Total Revenue</p>
          <div className="flex items-end gap-2 mt-2">
            <p className="text-3xl font-bold text-slate-100">${data.totalRevenue.toLocaleString()}</p>
            {isLive && <span className="text-xs text-emerald-500 mb-1 animate-pulse">● updating</span>}
          </div>
          <div className="mt-4 flex items-center text-sm text-emerald-400 gap-1">
            <TrendingUp size={14} />
            <span>+12.5% vs last week</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl shadow-lg relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <ShoppingCart size={80} />
          </div>
          <p className="text-sm font-medium text-slate-400">Total Orders</p>
          <p className="text-3xl font-bold text-slate-100 mt-2">{data.totalOrders.toLocaleString()}</p>
          <div className="mt-4 flex items-center text-sm text-emerald-400 gap-1">
            <TrendingUp size={14} />
            <span>+5.2% vs last week</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl shadow-lg relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Activity size={80} />
          </div>
          <p className="text-sm font-medium text-slate-400">Avg. Order Value</p>
          <p className="text-3xl font-bold text-slate-100 mt-2">${data.averageOrderValue.toFixed(2)}</p>
          <div className="mt-4 flex items-center text-sm text-amber-400 gap-1">
            <span>Stable vs last week</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        
        {/* Charts Section (Left 2/3) */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-slate-100 mb-6">Revenue Trend (7 Days)</h3>
            <RevenueTrendChart data={data.revenueTrend} />
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-slate-100">Recent Transactions</h3>
            </div>
            <TransactionTable transactions={data.recentTransactions} />
          </div>
        </div>

        {/* Sidebar / Analysis (Right 1/3) */}
        <div className="space-y-8">
          {/* Category Dist */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-slate-100 mb-4">Sales by Category</h3>
            <CategoryBarChart data={data.categoryDistribution} />
          </div>

          {/* AI Analysis Panel */}
          <div className="bg-gradient-to-br from-indigo-900/40 to-slate-900 border border-indigo-500/30 rounded-xl p-6 shadow-lg relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
                <Sparkles className="text-indigo-400" size={20} />
                Gemini Intelligence
              </h3>
            </div>

            {!aiAnalysis ? (
              <div className="text-center py-6">
                <p className="text-slate-400 text-sm mb-4">
                  Unlock actionable insights from your raw data using Gemini 2.5 Flash models.
                </p>
                <button
                  onClick={handleAIAnalysis}
                  disabled={analyzing || !hasApiKey}
                  className={`
                    w-full py-3 px-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all
                    ${hasApiKey 
                      ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' 
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed'}
                  `}
                >
                  {analyzing ? (
                    <>
                      <BrainCircuit className="animate-pulse" /> Analyzing...
                    </>
                  ) : hasApiKey ? (
                    <>
                      Generate Insights
                    </>
                  ) : (
                    "API Key Missing"
                  )}
                </button>
              </div>
            ) : (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="mb-4">
                  <h4 className="text-xs uppercase tracking-wider text-indigo-300 font-semibold mb-2">Key Trends</h4>
                  <ul className="space-y-2">
                    {aiAnalysis.trends.map((trend, idx) => (
                      <li key={idx} className="flex gap-2 text-sm text-slate-300">
                        <span className="text-indigo-400">•</span>
                        {trend}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-indigo-500/20">
                  <h4 className="text-xs uppercase tracking-wider text-emerald-400 font-semibold mb-2">Recommendation</h4>
                  <p className="text-sm text-slate-200 italic">"{aiAnalysis.recommendation}"</p>
                </div>
                <button 
                  onClick={() => setAiAnalysis(null)}
                  className="mt-6 text-xs text-indigo-400 hover:text-indigo-300 underline w-full text-center"
                >
                  Clear Analysis
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;