import React from 'react';
import { Target, AlertCircle } from 'lucide-react';

interface CSItem {
  org: string;
  issue: string;
  severity: string;
}

interface AdminCustomerSuccessProps {
  data: CSItem[];
}

export default function AdminCustomerSuccess({ data }: AdminCustomerSuccessProps) {
  return (
    <div className="bg-[#0a101d] border border-white/5 rounded-3xl p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Target size={20} className="text-emerald-400" />
          <h2 className="text-xl font-bold text-white tracking-tight">Customer Success</h2>
        </div>
      </div>

      <div className="flex-1 space-y-3">
        {data.map((item, idx) => (
          <div key={idx} className="bg-white/5 border border-white/5 rounded-xl p-4 flex items-center justify-between group hover:border-white/10 transition-colors">
            <div>
              <p className="font-bold text-white text-sm group-hover:text-blue-400 transition-colors cursor-pointer">{item.org}</p>
              <div className="flex items-center gap-1.5 mt-1">
                <AlertCircle size={12} className={
                  item.severity === 'High' ? 'text-red-400' :
                  item.severity === 'Medium' ? 'text-amber-400' : 'text-blue-400'
                } />
                <span className="text-xs text-[#94a3b8]">{item.issue}</span>
              </div>
            </div>
            <button className="px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold text-white transition-colors">
              Review
            </button>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-4 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-sm font-medium text-white transition-colors">
        View All Accounts
      </button>
    </div>
  );
}
