import React from 'react';
import { Target, Clock } from 'lucide-react';
import { useDashboardData } from '../../../../context/DashboardDataContext';

export default function ExecDecisionsAndMilestonesWidget() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  recentDecisions, timeline  } = data;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col h-full" style={{ borderColor: 'var(--color-border)' }}>
        <h3 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 mb-4 text-[var(--color-text-secondary)]">
          <Target size={16} /> Recent Executive Decisions
        </h3>
        <div className="flex flex-col gap-4 relative ml-3">
          <div className="absolute left-[3px] top-2 bottom-2 w-px bg-[var(--color-border)]"></div>
          {recentDecisions.map((dec, i) => (
            <div key={i} className="flex items-start gap-3 relative z-10">
              <div className="w-2 h-2 rounded-full border-2 bg-[var(--color-bg-primary)] mt-1.5 shrink-0" style={{ borderColor: 'var(--color-accent-teal)' }}></div>
              <div>
                <p className="text-xs font-semibold text-[var(--color-text-primary)]">{dec.text}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[9px] uppercase font-bold text-[var(--color-accent-teal)]">{dec.project}</span>
                  <span className="text-[9px] text-[var(--color-text-muted)]">{dec.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col h-full" style={{ borderColor: 'var(--color-border)' }}>
        <h3 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 mb-4 text-[var(--color-text-secondary)]">
          <Clock size={16} /> Upcoming Milestones
        </h3>
        <div className="flex flex-col gap-3">
          {timeline.map(item => (
            <div key={item.id} className="p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] flex flex-col gap-1" style={{ borderColor: 'var(--color-border)' }}>
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-accent-violet)]">{item.date}</span>
                <span className="text-[9px] font-bold text-[var(--color-text-muted)]">{item.project}</span>
              </div>
              <span className="text-xs font-semibold text-[var(--color-text-primary)]">{item.title}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
