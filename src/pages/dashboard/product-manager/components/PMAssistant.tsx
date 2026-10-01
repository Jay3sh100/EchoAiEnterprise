import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Sparkles, MessageSquare, PlayCircle } from 'lucide-react';

const QUICK_PROMPTS = [
  "Prioritize Sprint 13", "Generate PRD for Payment Module", "Release Risk Report", 
  "Analyze Roadmap Drift", "Summarize Customer Feedback", "Suggest Feature ROI"
];

export default function PMAssistant() {
  return (
    <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col h-full relative overflow-hidden" style={{ borderColor: 'var(--color-accent-violet)/40', background: 'var(--color-bg-card)' }}>
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent-violet)]/5 to-transparent pointer-events-none"></div>
      
      <div className="flex items-center justify-between mb-4 relative z-10">
        <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-accent-violet)' }}>
          <Sparkles size={16} /> AI Product Copilot
        </h2>
      </div>
      
      <div className="relative z-10 flex flex-col h-full justify-between">
        <div className="mb-6">
          <h3 className="text-xs font-semibold mb-3" style={{ color: 'var(--color-text-secondary)' }}>Suggested Questions</h3>
          <div className="flex flex-wrap gap-2">
            {QUICK_PROMPTS.map((prompt, i) => (
              <button key={i} className="px-3 py-1.5 rounded-full text-xs font-medium border border-[var(--color-border)] bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent-violet)] hover:text-[var(--color-accent-violet)] transition-colors text-left flex items-center gap-1.5">
                <PlayCircle size={12} /> {prompt}
              </button>
            ))}
          </div>
        </div>
        
        <div className="mt-auto">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Ask Copilot about strategy, velocity, or requirements..." 
              className="w-full bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-[var(--radius-md)] py-3 pl-10 pr-12 text-sm focus:outline-none focus:border-[var(--color-accent-violet)] transition-colors text-[var(--color-text-primary)]"
            />
            <Sparkles size={16} className="absolute left-3 top-3.5 text-[var(--color-accent-violet)]" />
            <button className="absolute right-2 top-2 p-1.5 rounded bg-[var(--color-accent-violet)] text-white hover:bg-[var(--color-accent-violet)]/90 transition-colors">
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const ArrowRight = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
);
