// ── Reasoning Viewer ──────────────────────────────────────────────────────────
import { CheckCircle2, ChevronRight, Link2 } from 'lucide-react';
import type { AIExplanation } from '../../types/intelligence';

interface ReasoningViewerProps {
  explanation: AIExplanation;
}

export default function ReasoningViewer({ explanation }: ReasoningViewerProps) {
  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl" style={{ background: '#14b8a610', border: '1px solid #14b8a630' }}>
        <h3 className="text-sm font-semibold mb-2" style={{ color: '#14b8a6' }}>AI Conclusion</h3>
        <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-primary)' }}>
          {explanation.summaryAnswer}
        </p>
      </div>

      <div className="space-y-4">
        <h4 className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--color-text-muted)' }}>
          Chain of Reasoning
        </h4>
        
        <div className="relative pl-4 border-l-2 space-y-6" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          {explanation.reasoningChain.map((step, idx) => (
            <div key={idx} className="relative">
              <div 
                className="absolute -left-[21px] top-0 w-4 h-4 rounded-full flex items-center justify-center"
                style={{ background: 'var(--color-bg-primary)', border: '2px solid #8b5cf6' }}
              >
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#8b5cf6' }} />
              </div>
              
              <div className="rounded-xl border p-4" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <p className="text-xs font-medium" style={{ color: 'var(--color-text-primary)' }}>
                    <span className="font-bold mr-2" style={{ color: '#8b5cf6' }}>Step {step.step}:</span>
                    {step.assertion}
                  </p>
                  <div className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-full" style={{ background: '#22c55e20', color: '#22c55e' }}>
                    <CheckCircle2 size={12} /> {step.confidence}%
                  </div>
                </div>
                
                {step.evidence.length > 0 && (
                  <div className="mt-3 pt-3 border-t space-y-2" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                    <span className="text-[10px] font-semibold flex items-center gap-1" style={{ color: 'var(--color-text-muted)' }}>
                      <Link2 size={10} /> Supporting Evidence
                    </span>
                    {step.evidence.map((ev, i) => (
                      <div key={i} className="text-[11px] p-2 rounded-lg flex flex-col gap-1" style={{ background: 'rgba(255,255,255,0.03)' }}>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold" style={{ color: 'var(--color-text-secondary)' }}>{ev.title}</span>
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/5" style={{ color: 'var(--color-text-muted)' }}>{ev.type}</span>
                        </div>
                        {ev.snippet && (
                          <div className="pl-2 border-l" style={{ borderColor: 'var(--color-accent-teal)', color: 'var(--color-text-muted)' }}>
                            "{ev.snippet}"
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
