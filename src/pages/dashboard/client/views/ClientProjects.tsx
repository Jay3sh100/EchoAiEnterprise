import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Briefcase, ChevronRight, CheckCircle2, Clock } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function ClientProjects() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  projects  } = data;

  return (
    <div className="p-6 flex flex-col gap-8 animate-fadeIn max-w-[1200px] mx-auto w-full">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">My Projects</h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">Track progress, milestones, and health of your assigned projects.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map(proj => (
          <div key={proj.id} className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-6" style={{ borderColor: 'var(--color-border)' }}>
            
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">{proj.id}</span>
                <h2 className="text-lg font-bold text-[var(--color-text-primary)]">{proj.name}</h2>
              </div>
              <span className="text-xs font-bold px-2 py-1 rounded bg-[var(--color-accent-teal)]/10 text-[var(--color-accent-teal)] border border-[var(--color-accent-teal)]/20">
                {proj.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1 p-3 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Delivery Confidence</span>
                <span className="text-xs font-bold text-emerald-500">{proj.confidence}</span>
              </div>
              <div className="flex flex-col gap-1 p-3 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Current Phase</span>
                <span className="text-xs font-bold text-[var(--color-text-primary)]">{proj.phase}</span>
              </div>
              <div className="flex flex-col gap-1 p-3 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border col-span-2" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Next Milestone</span>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[var(--color-text-primary)]">{proj.nextMilestone}</span>
                  <span className="text-xs font-bold text-[var(--color-text-muted)]">{proj.expectedDelivery}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                <span>Progress</span>
                <span className="text-[var(--color-text-primary)]">{proj.progress}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[var(--color-bg-secondary)] overflow-hidden">
                <div className="h-full bg-[var(--color-accent-teal)] rounded-full" style={{ width: `${proj.progress}%` }}></div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs text-[var(--color-text-muted)] border-t pt-4" style={{ borderColor: 'var(--color-border)' }}>
              <div className="flex items-center gap-1"><span className="w-5 h-5 rounded-full bg-[var(--color-bg-secondary)] flex items-center justify-center text-[9px] font-bold">PM</span> {proj.pm}</div>
              <span>•</span>
              <div className="flex items-center gap-1"><span className="w-5 h-5 rounded-full bg-[var(--color-bg-secondary)] flex items-center justify-center text-[9px] font-bold">BA</span> {proj.ba}</div>
            </div>

            <Button variant="ghost" className="w-full mt-2 border bg-[var(--color-bg-primary)] hover:border-[var(--color-accent-teal)] text-[var(--color-text-primary)]" style={{ borderColor: 'var(--color-border)' }}>
              Open Project Details <ChevronRight size={16} />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
