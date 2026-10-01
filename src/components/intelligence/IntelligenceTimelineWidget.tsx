// ── Intelligence Timeline Widget ────────────────────────────────────────────
import { BrainCircuit, ChevronRight } from 'lucide-react';
import type { IntelligenceEvent } from '../../types/intelligence';

interface IntelligenceTimelineWidgetProps {
  events: IntelligenceEvent[];
}

export default function IntelligenceTimelineWidget({ events }: IntelligenceTimelineWidgetProps) {
  return (
    <div className="relative pl-6 border-l-2 space-y-8" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
      {events.map((ev) => {
        const d = new Date(ev.timestamp);
        
        return (
          <div key={ev.id} className="relative group">
            <div 
              className="absolute -left-[33px] top-0.5 w-6 h-6 rounded-full flex items-center justify-center border-4"
              style={{ background: '#14b8a620', borderColor: 'var(--color-bg-primary)', color: '#14b8a6' }}
            >
              <BrainCircuit size={10} />
            </div>

            <div className="rounded-xl border p-4 transition-all hover:border-[rgba(20,184,166,0.3)]" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded" style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-secondary)' }}>
                    {ev.sourceType}
                  </span>
                  <span className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>{ev.sourceLabel}</span>
                </div>
                <div className="text-[10px] text-right" style={{ color: 'var(--color-text-muted)' }}>
                  {d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>

              <p className="text-xs mb-3" style={{ color: 'var(--color-text-secondary)' }}>
                {ev.action}
              </p>

              <div className="p-3 rounded-lg flex items-start gap-2 border" style={{ background: '#14b8a60a', borderColor: '#14b8a620' }}>
                <BrainCircuit size={14} className="shrink-0 mt-0.5" color="#14b8a6" />
                <div>
                  <h5 className="text-[10px] font-bold uppercase mb-1" style={{ color: '#14b8a6' }}>AI Intelligence Synthesis</h5>
                  <p className="text-xs" style={{ color: 'var(--color-text-primary)' }}>{ev.aiSummary}</p>
                </div>
              </div>

              {ev.relatedObjects.length > 0 && (
                <div className="mt-3 flex items-center gap-2 flex-wrap">
                  <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>Affected:</span>
                  {ev.relatedObjects.map((obj, i) => (
                    <div key={i} className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-full bg-white/5" style={{ color: 'var(--color-text-secondary)' }}>
                      <span className="opacity-50">{obj.type}:</span> {obj.title} <ChevronRight size={10} className="opacity-40" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
      {events.length === 0 && (
        <div className="text-xs text-center py-10" style={{ color: 'var(--color-text-muted)' }}>No intelligence events recorded yet.</div>
      )}
    </div>
  );
}
