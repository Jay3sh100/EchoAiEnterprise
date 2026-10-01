import React from 'react';
import { Activity, CheckCircle, AlertTriangle, FileText, Calendar, RotateCcw } from 'lucide-react';

interface ActivityItem {
  type: string;
  title: string;
  user: string;
  time: string;
}

interface OrgRecentActivityProps {
  data: ActivityItem[];
}

export default function OrgRecentActivity({ data }: OrgRecentActivityProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'Release': return <CheckCircle size={16} className="text-emerald-400" />;
      case 'Approval': return <CheckCircle size={16} className="text-blue-400" />;
      case 'Risk': return <AlertTriangle size={16} className="text-red-400" />;
      case 'Sprint': return <RotateCcw size={16} className="text-[var(--color-accent-teal)]" />;
      case 'Document': return <FileText size={16} className="text-[var(--color-accent-violet)]" />;
      default: return <Calendar size={16} className="text-white" />;
    }
  };

  return (
    <div className="bg-[var(--color-bg-card)] border border-white/5 rounded-3xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <Activity size={20} className="text-[var(--color-accent-teal)]" />
        <h2 className="text-xl font-bold text-white tracking-tight">Recent Activity Feed</h2>
      </div>

      <div className="space-y-6">
        {data.map((item, idx) => (
          <div key={idx} className="flex gap-4 relative">
            {idx !== data.length - 1 && (
              <div className="absolute top-8 bottom-[-24px] left-3.5 w-px bg-white/10"></div>
            )}
            
            <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 relative z-10 mt-1">
              {getIcon(item.type)}
            </div>
            
            <div className="flex-1 pb-1">
              <p className="text-sm font-bold text-white">{item.title}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-[var(--color-text-secondary)]">{item.user}</span>
                <span className="text-xs text-white/20">•</span>
                <span className="text-xs text-[var(--color-text-muted)]">{item.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-6 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-sm font-medium text-white transition-colors">
        View All Activity
      </button>
    </div>
  );
}
