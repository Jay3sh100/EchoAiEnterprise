import React from 'react';
import { DollarSign, ArrowUpRight } from 'lucide-react';

interface AdminRevenueChartsProps {
  data: {
    monthly: number[];
    growth: string;
    customers: string;
  }
}

export default function AdminRevenueCharts({ data }: AdminRevenueChartsProps) {
  // Mock Bar Chart
  const renderBars = () => {
    const max = Math.max(...data.monthly);
    return data.monthly.map((val, idx) => {
      const height = (val / max) * 100;
      return (
        <div key={idx} className="flex flex-col items-center gap-2 flex-1 group">
          <div className="w-full bg-[#1e293b]/50 rounded-t-sm flex items-end justify-center relative overflow-hidden" style={{ height: '150px' }}>
            <div 
              className="w-full bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-sm group-hover:from-emerald-500 group-hover:to-emerald-300 transition-all"
              style={{ height: `${height}%` }}
            ></div>
            
            {/* Tooltip */}
            <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white text-black text-[10px] font-bold px-2 py-1 rounded shadow-lg whitespace-nowrap z-10 pointer-events-none">
              ${(val/1000).toFixed(0)}k
            </div>
          </div>
          <span className="text-[10px] text-[#64748b] font-medium uppercase">
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'][idx]}
          </span>
        </div>
      );
    });
  };

  return (
    <div className="bg-[#0a101d] border border-white/5 rounded-3xl p-6 flex flex-col">
      <div className="flex items-start justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
            <DollarSign size={20} className="text-emerald-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">Revenue Dashboard</h2>
            <p className="text-sm text-[#64748b]">Monthly Recurring Revenue (MRR)</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 text-right">
          <div>
            <p className="text-xs text-[#64748b] font-medium mb-1">MoM Growth</p>
            <p className="text-sm font-bold text-emerald-400 flex items-center justify-end gap-1"><ArrowUpRight size={14} /> {data.growth}</p>
          </div>
          <div className="h-8 w-px bg-white/10"></div>
          <div>
            <p className="text-xs text-[#64748b] font-medium mb-1">New Customers</p>
            <p className="text-sm font-bold text-blue-400 flex items-center justify-end gap-1"><ArrowUpRight size={14} /> {data.customers}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-end gap-2 pt-8">
        {renderBars()}
      </div>
    </div>
  );
}
