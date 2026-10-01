import React from 'react';
import { Zap, Activity, CheckCircle2, AlertTriangle } from 'lucide-react';

interface AIProvider {
  provider: string;
  status: string;
  requests: string;
  latency: string;
  cost: string;
  failures: string;
}

interface AdminAIPlatformProps {
  data: AIProvider[];
}

export default function AdminAIPlatform({ data }: AdminAIPlatformProps) {
  return (
    <div className="bg-[#0a101d] border border-white/5 rounded-3xl p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Zap size={20} className="text-purple-400" />
          <h2 className="text-xl font-bold text-white tracking-tight">AI Infrastructure</h2>
        </div>
        <button className="text-sm text-blue-400 hover:text-blue-300 font-medium transition-colors">
          Manage Providers
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
        {data.map((item, idx) => (
          <div key={idx} className="bg-white/5 border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-all flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-bold text-white text-base">{item.provider}</h3>
              {item.status === 'Healthy' ? (
                <CheckCircle2 size={16} className="text-emerald-400" />
              ) : (
                <AlertTriangle size={16} className="text-amber-400" />
              )}
            </div>

            <div className="grid grid-cols-2 gap-y-4 gap-x-2 mt-auto">
              <div>
                <p className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider mb-1">Requests</p>
                <p className="text-sm font-bold text-white">{item.requests}</p>
              </div>
              <div>
                <p className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider mb-1">Latency</p>
                <p className="text-sm font-bold text-white flex items-center gap-1">
                  <Activity size={12} className={item.status === 'Warning' ? 'text-amber-400' : 'text-emerald-400'} />
                  {item.latency}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider mb-1">Cost</p>
                <p className="text-sm font-bold text-white">{item.cost}</p>
              </div>
              <div>
                <p className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider mb-1">Failures</p>
                <p className={`text-sm font-bold ${parseFloat(item.failures) > 1 ? 'text-red-400' : 'text-emerald-400'}`}>
                  {item.failures}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
