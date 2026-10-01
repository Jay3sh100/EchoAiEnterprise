import React from 'react';
import { ListTodo, Activity, ShieldAlert, BrainCircuit } from 'lucide-react';
import { useDashboardData } from '../../../../context/DashboardDataContext';

export default function DevKPIsWidget() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  kpis  } = data;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
      <div className="lg:col-span-2 p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)] flex flex-col justify-between" style={{ borderColor: 'var(--color-border)' }}>
        <h3 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-secondary)] mb-2 flex items-center gap-1.5"><ListTodo size={14}/> Assigned Tasks</h3>
        <div className="flex items-end gap-2 mb-2">
          <span className="text-3xl font-bold text-[var(--color-text-primary)]">{kpis.tasks.total}</span>
          <span className="text-xs text-[var(--color-text-muted)] mb-1">Total</span>
        </div>
        <div className="flex gap-2 text-[10px] font-bold uppercase tracking-wider">
          <span className="text-emerald-500">{kpis.tasks.completed} Done</span>
          <span className="text-[var(--color-accent-teal)]">{kpis.tasks.inProgress} In Prog</span>
          <span className="text-amber-500">{kpis.tasks.pending} Pend</span>
        </div>
      </div>

      <div className="lg:col-span-2 p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)] flex flex-col justify-between" style={{ borderColor: 'var(--color-border)' }}>
        <h3 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-secondary)] mb-2 flex items-center gap-1.5"><Activity size={14}/> Sprint Progress</h3>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-full h-2 rounded-full bg-[var(--color-bg-secondary)] overflow-hidden">
            <div className="h-full bg-[var(--color-accent-teal)] rounded-full" style={{ width: `${kpis.sprintProgress.completion}%` }}></div>
          </div>
          <span className="text-lg font-bold text-[var(--color-accent-teal)]">{kpis.sprintProgress.completion}%</span>
        </div>
        <div className="flex gap-3 text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
          <span>Velocity: {kpis.sprintProgress.velocity}</span>
          <span>{kpis.sprintProgress.remainingDays} Days Left</span>
        </div>
      </div>

      <div className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)] flex flex-col items-center justify-center text-center" style={{ borderColor: 'var(--color-border)' }}>
        <ShieldAlert size={16} className="text-rose-500 mb-2" />
        <span className="text-2xl font-bold text-rose-500">{kpis.blockers.critical}</span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mt-1">Blockers</span>
      </div>

      <div className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)] flex flex-col items-center justify-center text-center" style={{ borderColor: 'var(--color-border)' }}>
        <BrainCircuit size={16} className="text-[var(--color-accent-violet)] mb-2" />
        <span className="text-2xl font-bold text-[var(--color-accent-violet)]">{kpis.aiProductivity.timeSaved}</span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mt-1">Time Saved</span>
      </div>
    </div>
  );
}
