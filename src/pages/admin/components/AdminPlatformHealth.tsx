import React from 'react';
import { Activity, ServerCrash, CheckCircle2, AlertCircle } from 'lucide-react';

interface HealthItem {
  name: string;
  status: string;
  latency: string;
  uptime: string;
  errors: string;
}

interface AdminPlatformHealthProps {
  data: HealthItem[];
}

export default function AdminPlatformHealth({ data }: AdminPlatformHealthProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Healthy': return <CheckCircle2 size={16} className="text-emerald-400" />;
      case 'Warning': return <AlertCircle size={16} className="text-amber-400" />;
      case 'Critical': return <ServerCrash size={16} className="text-red-400 animate-pulse" />;
      default: return null;
    }
  };

  return (
    <div className="bg-[#0a101d] border border-white/5 rounded-3xl p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Activity size={20} className="text-emerald-400" />
          <h2 className="text-xl font-bold text-white tracking-tight">Platform Vitals</h2>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
          Status OK
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto custom-scrollbar pr-2">
        {data.map((item, idx) => (
          <div key={idx} className="bg-white/5 border border-white/5 rounded-xl p-4 flex flex-col gap-3 hover:border-white/10 transition-colors">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                {getStatusIcon(item.status)}
                <span className="font-bold text-white text-sm">{item.name}</span>
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
                item.status === 'Healthy' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                item.status === 'Warning' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                'bg-red-500/10 text-red-400 border-red-500/20'
              }`}>
                {item.status}
              </span>
            </div>
            
            <div className="grid grid-cols-3 gap-2">
              <div className="flex flex-col">
                <span className="text-[10px] text-[#64748b] uppercase tracking-wider">Latency</span>
                <span className="text-xs font-medium text-white">{item.latency}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-[#64748b] uppercase tracking-wider">Uptime</span>
                <span className="text-xs font-medium text-white">{item.uptime}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-[#64748b] uppercase tracking-wider">Errors</span>
                <span className="text-xs font-medium text-white">{item.errors}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-4 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-sm font-medium text-white transition-colors">
        View Detailed Metrics
      </button>
    </div>
  );
}
