import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Clock, CheckCircle2, Package, CheckSquare, ChevronDown } from 'lucide-react';

export default function ClientTimeline() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  timeline  } = data;

  const getIcon = (type: string) => {
    if (type === 'Approval') return <CheckSquare size={14} className="text-amber-500" />;
    if (type === 'Deliverable') return <Package size={14} className="text-emerald-500" />;
    return <CheckCircle2 size={14} className="text-[var(--color-accent-teal)]" />;
  };

  return (
    <div className="p-6 flex flex-col gap-8 animate-fadeIn max-w-[1000px] mx-auto w-full">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
          <Clock size={24} className="text-[var(--color-accent-teal)]" /> Project Timeline
        </h1>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">Track the end-to-end journey of your project from kickoff to deployment.</p>
      </div>

      <div className="p-8 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
        <div className="relative pl-6">
          <div className="absolute left-[7px] top-4 bottom-4 w-0.5 bg-[var(--color-border)]"></div>
          
          {timeline.map((item, i) => (
            <div key={item.id} className="relative z-10 flex gap-6 mb-10 last:mb-0 group cursor-pointer">
              
              {/* Timeline Dot */}
              <div className="w-4 h-4 rounded-full border-4 bg-[var(--color-bg-card)] mt-1.5 shrink-0 transition-transform group-hover:scale-125" style={{ borderColor: item.type === 'Deliverable' ? '#10b981' : item.type === 'Approval' ? '#f59e0b' : 'var(--color-accent-teal)' }}></div>
              
              <div className="flex-1 bg-[var(--color-bg-secondary)] border p-5 rounded-[var(--radius-md)] group-hover:border-[var(--color-accent-teal)]/50 transition-colors" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[var(--color-bg-primary)] border flex items-center justify-center shrink-0" style={{ borderColor: 'var(--color-border)' }}>
                      {getIcon(item.type)}
                    </div>
                    <h3 className="text-base font-bold text-[var(--color-text-primary)]">{item.title}</h3>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] bg-[var(--color-bg-primary)] px-2 py-1 rounded border" style={{ borderColor: 'var(--color-border)' }}>
                    {item.date}
                  </span>
                </div>
                
                <p className="text-sm text-[var(--color-text-secondary)] ml-11">{item.desc}</p>

                {i === timeline.length - 1 && (
                  <div className="ml-11 mt-4 p-3 rounded border bg-emerald-500/5 flex items-start gap-3" style={{ borderColor: 'var(--color-border)' }}>
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0 animate-pulse"></div>
                    <div>
                      <span className="text-xs font-bold text-[var(--color-text-primary)]">Current Phase</span>
                      <p className="text-[10px] text-[var(--color-text-secondary)] mt-0.5">Development team is currently executing Sprint 3 based on approved requirements.</p>
                    </div>
                  </div>
                )}
              </div>

            </div>
          ))}

          {/* Future Milestone Placeholder */}
          <div className="relative z-10 flex gap-6 mt-10 opacity-50">
            <div className="w-4 h-4 rounded-full border-[2px] border-dashed border-[var(--color-text-muted)] bg-[var(--color-bg-card)] mt-1.5 shrink-0 flex items-center justify-center">
              <ChevronDown size={10} className="text-[var(--color-text-muted)]" />
            </div>
            <div className="flex-1 bg-[var(--color-bg-secondary)] border border-dashed p-4 rounded-[var(--radius-md)] flex items-center justify-center" style={{ borderColor: 'var(--color-border)' }}>
              <span className="text-xs font-medium text-[var(--color-text-muted)]">Upcoming Milestones</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
