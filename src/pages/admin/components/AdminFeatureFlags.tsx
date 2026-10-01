import React from 'react';
import { ToggleLeft, Beaker } from 'lucide-react';

interface FeatureFlag {
  feature: string;
  enabled: boolean;
  beta: boolean;
  rollout: string;
  status: string;
}

interface AdminFeatureFlagsProps {
  data: FeatureFlag[];
}

export default function AdminFeatureFlags({ data }: AdminFeatureFlagsProps) {
  return (
    <div className="bg-[#0a101d] border border-white/5 rounded-3xl p-6 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <ToggleLeft size={20} className="text-indigo-400" />
          <h2 className="text-xl font-bold text-white tracking-tight">Feature Flags & Rollouts</h2>
        </div>
        <button className="px-4 py-2 bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500 hover:text-white rounded-lg text-sm font-bold transition-colors">
          Create Flag
        </button>
      </div>

      <div className="overflow-x-auto flex-1 custom-scrollbar">
        <table className="w-full text-sm text-left whitespace-nowrap">
          <thead className="bg-[#0f172a]/50 text-[#64748b] font-medium uppercase tracking-wider text-xs">
            <tr>
              <th className="px-6 py-4 rounded-tl-lg">Feature</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Rollout %</th>
              <th className="px-6 py-4">Beta</th>
              <th className="px-6 py-4 text-right rounded-tr-lg">Toggle</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-[#94a3b8]">
            {data.map((flag, idx) => (
              <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                <td className="px-6 py-4 font-bold text-white">{flag.feature}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold border ${
                    flag.status === 'GA' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                    flag.status === 'Rolling Out' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                    'bg-amber-500/10 text-amber-400 border-amber-500/20'
                  }`}>
                    {flag.status}
                  </span>
                </td>
                <td className="px-6 py-4 font-medium text-white">{flag.rollout}</td>
                <td className="px-6 py-4">
                  {flag.beta && (
                    <span className="flex items-center gap-1 text-xs font-bold text-purple-400 bg-purple-500/10 px-2 py-1 rounded-md w-max">
                      <Beaker size={12} /> Beta
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className={`w-12 h-6 rounded-full relative transition-colors ${flag.enabled ? 'bg-indigo-500' : 'bg-white/10'}`}>
                    <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${flag.enabled ? 'right-1' : 'left-1'}`}></div>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
