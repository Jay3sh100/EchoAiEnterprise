import React from 'react';
import { BrainCircuit, PlayCircle } from 'lucide-react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import Button from '../../../../components/ui/Button';

export default function ExecCopilotWidget() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  user  } = data;

  return (
    <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col h-full sticky top-6 shadow-2xl" style={{ borderColor: 'var(--color-accent-violet)/30' }}>
      
      <div className="flex items-center gap-3 mb-6 border-b pb-4" style={{ borderColor: 'var(--color-border)' }}>
        <div className="w-10 h-10 rounded-full bg-[var(--color-accent-violet)]/10 flex items-center justify-center border border-[var(--color-accent-violet)]/30">
          <BrainCircuit size={20} className="text-[var(--color-accent-violet)]" />
        </div>
        <div>
          <h2 className="text-base font-bold text-[var(--color-text-primary)]">Executive Copilot</h2>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] uppercase font-bold text-[var(--color-text-muted)] tracking-wider">PIE Engine Active</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-4 mb-4">
        <div className="p-4 rounded-[var(--radius-lg)] rounded-tl-none border bg-[var(--color-bg-secondary)] text-sm text-[var(--color-text-primary)]" style={{ borderColor: 'var(--color-border)' }}>
          Hello {user.name.split(' ')[0]}. I am monitoring your entire portfolio.
          <br/><br/>
          Currently, <strong>PRJ-03 (Data Warehouse)</strong> requires immediate executive intervention due to a stalled architecture decision impacting a $450k budget.
        </div>

        <div className="flex flex-col gap-2 mt-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-1">Suggested Queries</span>
          {[
            "What projects require my attention today?",
            "Why did Organization Health decrease?",
            "Generate board meeting summary.",
            "Which project has the highest ROI?"
          ].map((q, i) => (
            <button key={i} className="text-left text-xs p-3 rounded-md border bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-violet)] hover:border-[var(--color-accent-violet)]/50 transition-colors flex items-center gap-2" style={{ borderColor: 'var(--color-border)' }}>
              <PlayCircle size={12} className="shrink-0" /> <span className="truncate">{q}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-auto">
        <input 
          type="text" 
          placeholder="Ask Executive Copilot..." 
          className="w-full bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-xl py-3 pl-10 pr-12 text-xs focus:outline-none focus:border-[var(--color-accent-violet)] transition-colors text-[var(--color-text-primary)]"
        />
        <BrainCircuit size={16} className="absolute left-3 top-3.5 text-[var(--color-accent-violet)]" />
        <Button variant="primary" size="sm" className="absolute right-1.5 top-1.5 h-7 bg-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/90 border-none px-2 text-[10px]">
          Ask
        </Button>
      </div>

    </div>
  );
}
