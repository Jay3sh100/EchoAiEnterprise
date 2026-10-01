import React from 'react';
import { Briefcase } from 'lucide-react';
import { useDashboardData } from '../../../../context/DashboardDataContext';

export default function ClientProjectOverviewWidget() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  projects  } = data;

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
        <Briefcase size={18} className="text-[var(--color-accent-teal)]" /> Project Overview
      </h2>
      
      <div className="flex flex-col gap-4">
        {projects.map(proj => (
          <div key={proj.id} className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-5 relative overflow-hidden" style={{ borderColor: 'var(--color-border)' }}>
            
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-base font-bold text-[var(--color-text-primary)] mb-1">{proj.name}</h3>
                <div className="flex items-center gap-3 text-xs text-[var(--color-text-secondary)]">
                  <span>PM: {proj.pm}</span>
                  <span>•</span>
                  <span>BA: {proj.ba}</span>
                </div>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-[var(--color-accent-teal)]/10 text-[var(--color-accent-teal)] border border-[var(--color-accent-teal)]/20">
                {proj.status}
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex flex-col gap-1 p-3 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Current Phase</span>
                <span className="text-xs font-bold text-[var(--color-text-primary)]">{proj.phase}</span>
              </div>
              <div className="flex flex-col gap-1 p-3 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Delivery Confidence</span>
                <span className="text-xs font-bold text-emerald-500">{proj.confidence}</span>
              </div>
              <div className="flex flex-col gap-1 p-3 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Next Milestone</span>
                <span className="text-xs font-bold text-[var(--color-text-primary)]">{proj.nextMilestone}</span>
              </div>
              <div className="flex flex-col gap-1 p-3 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Expected Delivery</span>
                <span className="text-xs font-bold text-[var(--color-text-primary)]">{proj.expectedDelivery}</span>
              </div>
            </div>

            {/* Progress Timeline */}
            <div className="flex flex-col gap-2 mt-2">
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                <span>Overall Progress</span>
                <span className="text-[var(--color-text-primary)]">{proj.progress}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[var(--color-bg-secondary)] overflow-hidden">
                <div className="h-full bg-[var(--color-accent-teal)] rounded-full" style={{ width: `${proj.progress}%` }}></div>
              </div>
              <div className="flex justify-between items-center mt-2 text-[9px] font-medium text-[var(--color-text-secondary)] hidden md:flex">
                <span className="text-[var(--color-accent-teal)]">Discovery</span>
                <span className="text-[var(--color-accent-teal)]">Planning</span>
                <span className="text-[var(--color-accent-teal)]">Development</span>
                <span>Testing</span>
                <span>UAT</span>
                <span>Deployment</span>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
