import React from 'react';
import { CreditCard } from 'lucide-react';

interface SubscriptionsData {
  trial: number;
  starter: number;
  growth: number;
  business: number;
  enterprise: number;
  expired: number;
  cancelled: number;
}

interface AdminSubscriptionsProps {
  data: SubscriptionsData;
}

export default function AdminSubscriptions({ data }: AdminSubscriptionsProps) {
  const totalPaid = data.starter + data.growth + data.business + data.enterprise;

  return (
    <div className="bg-[#0a101d] border border-white/5 rounded-3xl p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <CreditCard size={20} className="text-indigo-400" />
          <h2 className="text-xl font-bold text-white tracking-tight">Subscription Distribution</h2>
        </div>
        <span className="text-sm font-bold text-white bg-indigo-500/20 px-3 py-1 rounded-full border border-indigo-500/30">
          {totalPaid} Paid Orgs
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-4">
        
        {/* Trial & Enterprise (Highlight Extremes) */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center">
            <span className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider mb-1">Trial</span>
            <span className="text-2xl font-black text-white">{data.trial}</span>
          </div>
          <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-2xl p-4 flex flex-col items-center justify-center">
            <span className="text-[10px] text-indigo-300 font-bold uppercase tracking-wider mb-1">Enterprise</span>
            <span className="text-2xl font-black text-indigo-400">{data.enterprise}</span>
          </div>
        </div>

        {/* Main Tiers */}
        <div className="space-y-3">
          <div className="flex items-center gap-4">
            <span className="w-20 text-xs font-bold text-[#64748b]">Business</span>
            <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(data.business/totalPaid)*100}%` }}></div>
            </div>
            <span className="w-10 text-right text-sm font-bold text-white">{data.business}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="w-20 text-xs font-bold text-[#64748b]">Growth</span>
            <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${(data.growth/totalPaid)*100}%` }}></div>
            </div>
            <span className="w-10 text-right text-sm font-bold text-white">{data.growth}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="w-20 text-xs font-bold text-[#64748b]">Starter</span>
            <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-[#94a3b8] rounded-full" style={{ width: `${(data.starter/totalPaid)*100}%` }}></div>
            </div>
            <span className="w-10 text-right text-sm font-bold text-white">{data.starter}</span>
          </div>
        </div>

        {/* Churn */}
        <div className="flex justify-between border-t border-white/5 pt-4 mt-2">
          <span className="text-xs font-medium text-red-400">{data.expired} Expired</span>
          <span className="text-xs font-medium text-red-400">{data.cancelled} Cancelled</span>
        </div>

      </div>
    </div>
  );
}
