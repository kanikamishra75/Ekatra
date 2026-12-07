import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, ShoppingBag, ShieldCheck, Store } from 'lucide-react';

const AnalyticsPanel = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/automation/stats');
        const data = await res.json();
        setStats(data);
      } catch (err) {
        console.error('Failed to fetch stats:', err);
      }
    };
    fetchStats();
    const interval = setInterval(fetchStats, 10000);
    return () => clearInterval(interval);
  }, []);

  if (!stats) return null;

  const statCards = [
    { label: 'Total Orders', value: stats.totalOrders, icon: <ShoppingBag size={18} />, color: 'bg-blue-50 text-blue-600' },
    { label: 'Success Rate', value: `${stats.successRate}%`, icon: <TrendingUp size={18} />, color: 'bg-[#E8F0ED] text-[#3D7A5E]' },
    { label: 'AI Verified', value: stats.confirmedOrders, icon: <ShieldCheck size={18} />, color: 'bg-purple-50 text-purple-600' },
  ];

  const storeEntries = Object.entries(stats.storeDistribution || {});

  return (
    <div className="bg-white p-6 rounded-xl border-[0.5px] border-black/15 shadow-sm">
      <div className="flex items-center gap-2 mb-6 border-b-[0.5px] border-black/10 pb-4">
        <BarChart3 size={18} className="text-[#3D7A5E]" />
        <span className="overline-label">Performance Analytics</span>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-6">
        {statCards.map((card) => (
          <div key={card.label} className={`${card.color} p-3 rounded-lg text-center`}>
            <div className="flex justify-center mb-1">{card.icon}</div>
            <p className="text-xl font-bold serif-heading">{card.value}</p>
            <p className="text-[10px] font-medium uppercase tracking-wider mt-0.5">{card.label}</p>
          </div>
        ))}
      </div>

      {storeEntries.length > 0 && (
        <div className="mb-4">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Store Distribution</p>
          <div className="space-y-2">
            {storeEntries.map(([store, count]) => {
              const pct = stats.totalOrders > 0 ? (count / stats.totalOrders) * 100 : 0;
              return (
                <div key={store}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="flex items-center gap-1"><Store size={10} /> {store}</span>
                    <span className="font-bold">{count} order{count !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#B8936A] rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {stats.recentOrders?.length > 0 && (
        <div>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Recent Activity</p>
          <div className="space-y-2">
            {stats.recentOrders.slice(0, 3).map((order) => (
              <div key={order.id} className="flex items-center gap-2 text-xs text-slate-600 p-2 bg-[#F8FAFC] rounded">
                <div className={`w-1.5 h-1.5 rounded-full ${order.status === 'Confirmed' ? 'bg-[#3D7A5E]' : 'bg-red-400'}`} />
                <span className="truncate flex-1">{order.productName}</span>
                <span className="text-slate-400 font-mono text-[10px]">{order.bookingCode || 'N/A'}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalyticsPanel;
