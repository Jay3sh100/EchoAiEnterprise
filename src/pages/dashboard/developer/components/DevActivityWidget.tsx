import React from 'react';
import { GitPullRequest } from 'lucide-react';
import { useDashboardData } from '../../../../context/DashboardDataContext';

export default function DevActivityWidget() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  recentReqChanges  } = data;

  return (
    <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col h-full" style={{ borderColor: 'var(--color-border)' }}>
      <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 mb-4" style={{ color: 'var(--color-text-secondary)' }}>
        <GitPullRequest size={16} /> Recent Requirement Changes
      </h2>
      <div className="flex flex-col gap-3">
        {recentReqChanges.map((req: any) => (
          <div key={req.id} className="p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] flex flex-col gap-2" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex justify-between items-start">
              <span className="text-xs font-bold text-[var(--color-text-primary)] hover:text-[var(--color-accent-teal)] cursor-pointer transition-colors">{req.id}: {req.title}</span>
              <span className="text-[10px] text-[var(--color-text-muted)]">{req.time}</span>
            </div>
            <p className="text-[10px] text-[var(--color-text-secondary)]"><span className="font-bold text-[var(--color-accent-violet)]">AI Summary:</span> {req.changeSummary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
