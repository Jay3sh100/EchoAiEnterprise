import React from 'react';
import { Activity, Plus, CreditCard, LifeBuoy, Zap, Shield } from 'lucide-react';

interface ActivityItem {
  type: string;
  detail: string;
  time: string;
}

interface AdminRecentActivityProps {
  data: ActivityItem[];
}

export default function AdminRecentActivity({ data }: AdminRecentActivityProps) {
  const getIcon = (type: string) => {
    if (type.includes('Organization')) return <Plus size={16} className="text-blue-400" />;
    if (type.includes('Subscription') || type.includes('Trial') || type.includes('Plan')) return <CreditCard size={16} className="text-emerald-400" />;
    if (type.includes('Ticket')) return <LifeBuoy size={16} className="text-amber-400" />;
    if (type.includes('Feature') || type.includes('AI')) return <Zap size={16} className="text-purple-400" />;
    return <Shield size={16} className="text-red-400" />;
  };

  return (
    <div className="bg-[#0a101d] border border-white/5 rounded-3xl p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Activity size={20} className="text-blue-400" />
          <h2 className="text-xl font-bold text-white tracking-tight">Platform Activity</h2>
        </div>
      </div>

      <div className="flex-1 space-y-6">
        {data.map((item, idx) => (
          <div key={idx} className="flex gap-4 relative">
            {idx !== data.length - 1 && (
              <div className="absolute top-8 bottom-[-24px] left-3.5 w-px bg-white/10"></div>
            )}
            
            <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 relative z-10 mt-0.5">
              {getIcon(item.type)}
            </div>
            
            <div className="flex-1">
              <p className="text-sm font-bold text-white mb-0.5">{item.type}</p>
              <p className="text-xs text-[#94a3b8] mb-1">{item.detail}</p>
              <p className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-6 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-sm font-medium text-white transition-colors">
        View All Audit Logs
      </button>
    </div>
  );
}
