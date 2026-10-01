import React from 'react';
import { Activity } from 'lucide-react';
import { useDashboardData } from '../../../../context/DashboardDataContext';

export default function QARecentUpdatesWidget() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  recentActivity  } = data;

  return (
    <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col h-full" style={{ borderColor: 'var(--color-border)' }}>
      <h3 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 mb-4" style={{ color: 'var(--color-text-secondary)' }}>
        <Activity size={16} /> Recent Updates
      </h3>
      <div className="flex flex-col gap-4 relative ml-3">
        <div className="absolute left-[3px] top-2 bottom-2 w-px bg-[var(--color-border)]"></div>
        {recentActivity.map((act: any, i: number) => (
          <div key={i} className="flex items-start gap-3 relative z-10">
            <div className="w-2 h-2 rounded-full border-2 bg-[var(--color-bg-primary)] mt-1.5 shrink-0" style={{ borderColor: 'var(--color-accent-teal)' }}></div>
            <div>
              <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">{act.type}</span>
              <p className="text-xs font-medium text-[var(--color-text-primary)] mt-0.5">{act.text}</p>
              <p className="text-[10px] text-[var(--color-text-secondary)] mt-1">{act.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
