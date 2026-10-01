import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { BrainCircuit, CheckCircle2, ChevronRight, MessageSquare } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function BARightSidebar() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  rightPanel  } = data;

  return (
    <>
      <div className="p-5 border-b sticky top-0 bg-[var(--color-bg-card)]/90 backdrop-blur z-10" style={{ borderColor: 'var(--color-border)' }}>
        <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-accent-violet)' }}>
          <BrainCircuit size={16} /> AI Assistant
        </h2>
      </div>
      
      <div className="p-5 flex flex-col gap-6">
        <div>
          <h3 className="text-xs font-semibold mb-3 uppercase tracking-wider" style={{ color: 'var(--color-text-secondary)' }}>Today's Priorities</h3>
          <div className="flex flex-col gap-2">
            {rightPanel.priorities.map((p: string, i: number) => (
              <div key={i} className="flex items-start gap-2 p-2.5 rounded-[var(--radius-sm)] bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
                <CheckCircle2 size={14} className="text-amber-500 shrink-0 mt-0.5" />
                <span className="text-xs font-medium text-[var(--color-text-primary)]">{p}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold mb-3 uppercase tracking-wider" style={{ color: 'var(--color-text-secondary)' }}>AI Insights</h3>
          <div className="flex flex-col gap-2">
            {rightPanel.insights.map((ins: string, i: number) => (
              <div key={i} className="p-3 rounded-[var(--radius-sm)] border bg-indigo-500/5 text-xs text-[var(--color-text-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                {ins}
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-[var(--radius-md)] border border-[var(--color-accent-violet)]/30 bg-[var(--color-accent-violet)]/10">
          <h3 className="text-xs font-bold uppercase tracking-wider mb-2 text-[var(--color-accent-violet)] flex items-center gap-1.5">
            <BrainCircuit size={14} /> Recent Learning
          </h3>
          <p className="text-xs font-medium text-[var(--color-text-primary)] leading-relaxed italic">
            "{rightPanel.recentLearning}"
          </p>
        </div>

        <div className="p-4 rounded-[var(--radius-md)] border border-[var(--color-accent-teal)]/30 bg-[var(--color-accent-teal)]/10">
          <h3 className="text-xs font-bold uppercase tracking-wider mb-2 text-[var(--color-accent-teal)] flex items-center gap-1.5">
            <ChevronRight size={14} /> Suggested Action
          </h3>
          <p className="text-xs font-medium text-[var(--color-text-primary)] mb-3">
            {rightPanel.nextAction}
          </p>
          <Button variant="primary" size="sm" className="w-full">Do It Now</Button>
        </div>
        
        {/* Chat Input for Right Panel */}
        <div className="mt-auto pt-6">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Message AI Assistant..." 
              className="w-full bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-full py-2.5 pl-4 pr-10 text-xs focus:outline-none focus:border-[var(--color-accent-violet)] transition-colors text-[var(--color-text-primary)]"
            />
            <button className="absolute right-2 top-2 p-1.5 rounded-full hover:bg-[var(--color-bg-secondary)] text-[var(--color-accent-violet)] transition-colors">
              <MessageSquare size={14} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
