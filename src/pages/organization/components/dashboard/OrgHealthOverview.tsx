import React from 'react';
import { Activity } from 'lucide-react';

interface HealthMetric {
  metric: string;
  status: string;
  score: number;
}

interface OrgHealthOverviewProps {
  data: HealthMetric[];
}

export default function OrgHealthOverview({ data }: OrgHealthOverviewProps) {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'excellent': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'healthy': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'warning': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'critical': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-white/10 text-white border-white/20';
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Activity size={20} className="text-[var(--color-accent-teal)]" />
        <h2 className="text-xl font-bold text-white tracking-tight">Organization Health Overview</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
        {data.map((item, idx) => (
          <div key={idx} className="bg-[var(--color-bg-card)] border border-white/5 rounded-2xl p-5 hover:border-white/20 transition-all cursor-pointer group">
            <div className="flex justify-between items-start mb-4">
              <span className={`text-xs font-bold px-2 py-1 rounded-md border ${getStatusColor(item.status)}`}>
                {item.status}
              </span>
              <span className="text-xl font-black text-white">{item.score}</span>
            </div>
            <h3 className="text-sm font-semibold text-[var(--color-text-secondary)] group-hover:text-white transition-colors">{item.metric}</h3>
            
            <div className="mt-4 w-full h-1.5 bg-black rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-[var(--color-accent-teal)] to-[var(--color-accent-violet)]"
                style={{ width: `${item.score}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
