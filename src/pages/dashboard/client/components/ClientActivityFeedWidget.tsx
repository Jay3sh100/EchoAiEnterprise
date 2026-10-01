import React from 'react';
import { Clock } from 'lucide-react';
import { useDashboardData } from '../../../../context/DashboardDataContext';

export default function ClientActivityFeedWidget() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  recentUpdates  } = data;

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
        <Clock size={18} className="text-[var(--color-text-muted)]" /> Activity Feed
      </h2>
      <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col relative" style={{ borderColor: 'var(--color-border)' }}>
        <div className="absolute left-[27px] top-6 bottom-6 w-px bg-[var(--color-border)]"></div>
        {recentUpdates.map((update: any, i: number) => (
          <div key={i} className="flex gap-4 relative z-10 mb-4 last:mb-0">
            <div className="w-2 h-2 rounded-full bg-[var(--color-accent-teal)] mt-1.5 shrink-0 shadow-[0_0_0_4px_var(--color-bg-card)]"></div>
            <div>
              <p className="text-xs font-medium text-[var(--color-text-primary)]">{update.text}</p>
              <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mt-1 block">{update.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
