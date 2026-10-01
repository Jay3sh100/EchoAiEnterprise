import React from 'react';
import { RefreshCw, Activity, DollarSign, Users, Building2 } from 'lucide-react';

interface AdminHeaderProps {
  data: {
    status: string;
    revenueToday: string;
    totalOrgs: number;
    activeUsers: string;
  }
}

export default function AdminHeader({ data }: AdminHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-gradient-to-r from-[#0a101d] to-[#0f172a] border border-white/10 rounded-3xl p-8 relative overflow-hidden shadow-xl">
      <div className="absolute right-0 top-0 w-96 h-96 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="relative z-10">
        <h1 className="text-3xl font-black text-white tracking-tight mb-2">EchoAI Platform Console</h1>
        <p className="text-[#94a3b8] font-medium flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          {data.status}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4 relative z-10">
        <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 flex items-center gap-3 backdrop-blur-sm">
          <DollarSign size={16} className="text-emerald-400" />
          <div className="flex flex-col">
            <span className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider">Today's Revenue</span>
            <span className="text-sm font-black text-white">{data.revenueToday}</span>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 flex items-center gap-3 backdrop-blur-sm">
          <Building2 size={16} className="text-blue-400" />
          <div className="flex flex-col">
            <span className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider">Total Orgs</span>
            <span className="text-sm font-black text-white">{data.totalOrgs}</span>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 flex items-center gap-3 backdrop-blur-sm">
          <Users size={16} className="text-indigo-400" />
          <div className="flex flex-col">
            <span className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider">Active Users</span>
            <span className="text-sm font-black text-white">{data.activeUsers}</span>
          </div>
        </div>

        <button className="h-12 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white transition-colors flex items-center justify-center group" title="Refresh Dashboard">
          <RefreshCw size={16} className="group-hover:rotate-180 transition-transform duration-500" />
        </button>
      </div>
    </div>
  );
}
