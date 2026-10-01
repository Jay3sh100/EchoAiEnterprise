import React from 'react';
import { Lightbulb, Terminal, Target } from 'lucide-react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import Button from '../../../../components/ui/Button';

export default function DevAIRecommendationsWidget() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  aiRecommendations  } = data;

  return (
    <div className="flex flex-col">
      <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col h-full sticky top-6 shadow-2xl" style={{ borderColor: 'var(--color-accent-teal)/30' }}>
        
        <div className="flex items-center gap-3 mb-5 border-b pb-4" style={{ borderColor: 'var(--color-border)' }}>
          <div className="w-10 h-10 rounded-full bg-[var(--color-accent-teal)]/10 flex items-center justify-center border border-[var(--color-accent-teal)]/30 shrink-0">
            <Lightbulb size={20} className="text-[var(--color-accent-teal)]" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-[var(--color-text-primary)]">AI Code Recommendations</h2>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[9px] uppercase font-bold text-[var(--color-text-muted)] tracking-wider">Analyzed your recent commits</span>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-4">
          {aiRecommendations.map((rec: any, i: number) => (
            <div key={i} className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] flex flex-col gap-3 group hover:border-[var(--color-accent-teal)]/50 transition-colors" style={{ borderColor: 'var(--color-border)' }}>
              <div className="flex items-start gap-3">
                {rec.type === 'Refactor' ? <Terminal size={14} className="text-[var(--color-accent-violet)] shrink-0 mt-0.5" /> : <Target size={14} className="text-[var(--color-accent-teal)] shrink-0 mt-0.5" />}
                <div>
                  <h3 className="text-xs font-bold text-[var(--color-text-primary)] mb-1 leading-tight group-hover:text-[var(--color-accent-teal)] transition-colors">{rec.title}</h3>
                  <p className="text-[10px] text-[var(--color-text-secondary)] leading-relaxed">{rec.details}</p>
                </div>
              </div>
              <div className="flex justify-end gap-2 mt-1">
                <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2">Dismiss</Button>
                <Button variant="secondary" size="sm" className="h-6 text-[10px] px-2 bg-[var(--color-bg-primary)] border-[var(--color-accent-teal)] text-[var(--color-accent-teal)] hover:bg-[var(--color-accent-teal)] hover:text-black">Auto-Fix</Button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
