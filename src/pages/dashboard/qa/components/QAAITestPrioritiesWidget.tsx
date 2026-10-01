import React from 'react';
import { BrainCircuit, Activity, AlertTriangle } from 'lucide-react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import Button from '../../../../components/ui/Button';

export default function QAAITestPrioritiesWidget() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  aiRecommendations  } = data;

  return (
    <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] relative overflow-hidden" style={{ borderColor: 'var(--color-accent-violet)/30' }}>
      <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-accent-violet)] opacity-10 rounded-full blur-2xl pointer-events-none"></div>
      <div className="flex items-center justify-between mb-4 relative z-10">
        <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-accent-violet)' }}>
          <BrainCircuit size={16} /> AI Testing Priorities
        </h2>
      </div>
      <div className="flex flex-col gap-3 relative z-10">
        {aiRecommendations.map((rec: any) => (
          <div key={rec.id} className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] flex items-center justify-between gap-4" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex items-start gap-3">
              <div className="mt-0.5">
                {rec.impact === 'Critical' ? <AlertTriangle size={16} className="text-rose-500" /> : <Activity size={16} className="text-amber-500" />}
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--color-text-primary)] leading-snug">{rec.text}</p>
                <p className="text-[10px] font-bold uppercase tracking-wider mt-1 text-[var(--color-text-muted)]">Impact: <span className={rec.impact === 'Critical' ? 'text-rose-500' : 'text-amber-500'}>{rec.impact}</span></p>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="shrink-0 text-xs text-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/10">{rec.action}</Button>
          </div>
        ))}
      </div>
    </div>
  );
}
