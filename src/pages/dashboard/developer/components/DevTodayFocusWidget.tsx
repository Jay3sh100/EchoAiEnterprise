import React from 'react';
import { BrainCircuit } from 'lucide-react';
import { useDashboardData } from '../../../../context/DashboardDataContext';

export default function DevTodayFocusWidget() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  todayFocus  } = data;

  return (
    <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] relative overflow-hidden" style={{ borderColor: 'var(--color-accent-violet)/30' }}>
      <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-accent-violet)] opacity-10 rounded-full blur-2xl pointer-events-none"></div>
      <div className="flex items-center justify-between mb-4 relative z-10">
        <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-accent-violet)' }}>
          <BrainCircuit size={16} /> Today's Focus
        </h2>
      </div>
      <div className="flex flex-col gap-3 relative z-10">
        {todayFocus.map((focus, i) => (
          <div key={focus.id} className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] flex items-start gap-3" style={{ borderColor: 'var(--color-border)' }}>
            <div className="w-6 h-6 rounded-full bg-[var(--color-bg-primary)] border flex items-center justify-center text-xs font-bold shrink-0 text-[var(--color-text-secondary)]" style={{ borderColor: 'var(--color-border)' }}>{i+1}</div>
            <div>
              <h3 className="text-sm font-bold text-[var(--color-text-primary)] mb-1">{focus.title}</h3>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs mt-2">
                <span className="text-[var(--color-text-muted)]">Reason: <span className="font-medium text-[var(--color-text-secondary)]">{focus.reason}</span></span>
                <span className="text-[var(--color-text-muted)]">Dependency: <span className="font-medium text-[var(--color-text-secondary)]">{focus.dependency}</span></span>
                <span className="text-[var(--color-text-muted)]">Impact: <span className={`font-bold ${focus.impact === 'High' ? 'text-rose-500' : 'text-amber-500'}`}>{focus.impact}</span></span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
