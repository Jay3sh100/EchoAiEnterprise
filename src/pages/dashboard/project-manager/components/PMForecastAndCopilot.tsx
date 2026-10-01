import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { BrainCircuit, PlayCircle, ArrowRight } from 'lucide-react';

const QUICK_PROMPTS = [
  "Why is project delayed?",
  "Summarize current sprint.",
  "Which risks need attention?",
  "Prepare client update.",
  "Generate weekly report."
];

export default function PMForecastAndCopilot() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  forecast  } = data;

  return (
    <div className="flex flex-col gap-6 h-full">
      {/* SECTION 11: AI DELIVERY FORECAST */}
      <div className="p-5 border-b" style={{ borderColor: 'var(--color-border)' }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-accent-violet)' }}>
            <BrainCircuit size={16} /> Delivery Forecast
          </h2>
        </div>
        
        <div className="flex flex-col gap-4">
          {forecast.map(item => (
            <div key={item.id} className="p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-accent-violet)/20' }}>
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-[var(--color-text-primary)]">{item.prediction}</span>
                <span className="text-[10px] font-bold text-[var(--color-accent-violet)]">{item.confidence}% Conf.</span>
              </div>
              <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                <span className="font-semibold text-[var(--color-text-secondary)]">Reason:</span> {item.reason}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 13: PROJECT AI COPILOT */}
      <div className="p-5 flex-1 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent-violet)]/5 to-transparent pointer-events-none"></div>
        
        <div className="relative z-10">
          <h2 className="text-[10px] font-bold uppercase tracking-wider mb-4" style={{ color: 'var(--color-text-secondary)' }}>
            Suggested Queries
          </h2>
          <div className="flex flex-col gap-2">
            {QUICK_PROMPTS.map((prompt, i) => (
              <button key={i} className="px-3 py-2 rounded-[var(--radius-md)] text-xs font-medium border border-[var(--color-border)] bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent-violet)] hover:text-[var(--color-accent-violet)] transition-colors text-left flex items-center gap-2">
                <PlayCircle size={14} className="opacity-50" /> {prompt}
              </button>
            ))}
          </div>
        </div>
        
        <div className="relative z-10 mt-6">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Ask Copilot about risks, blockers, or reports..." 
              className="w-full bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-[var(--radius-md)] py-3 pl-10 pr-12 text-xs focus:outline-none focus:border-[var(--color-accent-violet)] transition-colors text-[var(--color-text-primary)]"
            />
            <BrainCircuit size={16} className="absolute left-3 top-3.5 text-[var(--color-accent-violet)]" />
            <button className="absolute right-2 top-2 p-1.5 rounded bg-[var(--color-accent-violet)] text-white hover:bg-[var(--color-accent-violet)]/90 transition-colors">
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
