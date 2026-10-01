import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { AlertCircle, Target, CheckCircle2, MessageSquare, BrainCircuit } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function QACoverageAndUAT() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  summary, uat  } = data;

  return (
    <div className="p-6 flex flex-col gap-6 animate-fadeIn max-w-7xl mx-auto w-full h-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Requirement Coverage */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <Target size={18} /> Requirement Coverage
          </h2>

          <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col h-full" style={{ borderColor: 'var(--color-border)' }}>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full border-4 flex items-center justify-center shrink-0" style={{ borderColor: 'var(--color-accent-teal)' }}>
                <span className="text-sm font-bold text-[var(--color-text-primary)]">{summary.requirementCoverage}%</span>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-[var(--color-text-primary)]">Coverage Health</span>
                <span className="text-xs text-[var(--color-text-muted)]">3 missing tests across 45 requirements</span>
              </div>
            </div>

            <div className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] flex flex-col gap-3 mb-4" style={{ borderColor: 'var(--color-border)' }}>
              <h3 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-secondary)]">Coverage Graph</h3>
              <div className="w-full h-2 rounded-full bg-[var(--color-bg-primary)] overflow-hidden flex">
                <div className="h-full bg-[var(--color-accent-teal)]" style={{ width: '92%' }}></div>
                <div className="h-full bg-rose-500" style={{ width: '8%' }}></div>
              </div>
              <div className="flex justify-between text-[10px] font-medium text-[var(--color-text-muted)] mt-1">
                <span>92% Covered</span>
                <span>8% Missing</span>
              </div>
            </div>

            <div className="p-4 rounded-[var(--radius-md)] border bg-rose-500/5 flex flex-col gap-3" style={{ borderColor: 'var(--color-border)' }}>
              <h3 className="text-[10px] font-bold uppercase tracking-wider text-rose-500 flex items-center gap-1.5"><AlertCircle size={12}/> Missing Coverage Alerts</h3>
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-[var(--color-text-primary)]">REQ-105 (Database Opt)</span>
                <Button variant="ghost" size="sm" className="h-6 px-2 text-[10px] bg-[var(--color-accent-violet)]/10 text-[var(--color-accent-violet)]" icon={<BrainCircuit size={10}/>}>Auto-Generate</Button>
              </div>
            </div>

          </div>
        </div>

        {/* UAT Center */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <CheckCircle2 size={18} /> UAT Center
          </h2>

          <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-6 h-full" style={{ borderColor: 'var(--color-border)' }}>
            
            <div className="grid grid-cols-4 gap-2">
              <div className="flex flex-col items-center justify-center p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-lg font-bold text-amber-500">{uat.pending}</span>
                <span className="text-[9px] uppercase font-bold text-[var(--color-text-muted)]">Pending</span>
              </div>
              <div className="flex flex-col items-center justify-center p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-lg font-bold text-emerald-500">{uat.approved}</span>
                <span className="text-[9px] uppercase font-bold text-[var(--color-text-muted)]">Approved</span>
              </div>
              <div className="flex flex-col items-center justify-center p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-lg font-bold text-rose-500">{uat.rejected}</span>
                <span className="text-[9px] uppercase font-bold text-[var(--color-text-muted)]">Rejected</span>
              </div>
              <div className="flex flex-col items-center justify-center p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-lg font-bold text-blue-500">{uat.waitingClient}</span>
                <span className="text-[9px] uppercase font-bold text-[var(--color-text-muted)]">Client</span>
              </div>
            </div>

            <div className="flex-1 flex flex-col gap-3">
              <h3 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Client Feedback</h3>
              {uat.feedback.map(fb => (
                <div key={fb.id} className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] flex flex-col gap-2" style={{ borderColor: 'var(--color-border)' }}>
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-bold uppercase text-[var(--color-text-muted)] flex items-center gap-1.5"><MessageSquare size={12}/> {fb.author} Feedback</span>
                    <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-500">{fb.status}</span>
                  </div>
                  <p className="text-xs text-[var(--color-text-primary)]">"{fb.comment}"</p>
                  <div className="flex justify-end gap-2 mt-2 pt-2 border-t" style={{ borderColor: 'var(--color-border)' }}>
                    <Button variant="secondary" size="sm" className="h-6 px-2 text-[10px] text-rose-500 hover:text-rose-500 border-none">Reject</Button>
                    <Button variant="secondary" size="sm" className="h-6 px-2 text-[10px] text-emerald-500 hover:text-emerald-500 border-none">Approve</Button>
                  </div>
                </div>
              ))}
            </div>

            <Button variant="ghost" size="sm" className="w-full text-xs">Generate UAT Report</Button>

          </div>
        </div>

      </div>
    </div>
  );
}
