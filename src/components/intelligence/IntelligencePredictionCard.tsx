// ── Intelligence Prediction Card ──────────────────────────────────────────────
import { AlertTriangle, Clock, ShieldCheck, ChevronRight } from 'lucide-react';
import type { AIPrediction } from '../../types/intelligence';

interface IntelligencePredictionCardProps {
  prediction: AIPrediction;
}

export default function IntelligencePredictionCard({ prediction }: IntelligencePredictionCardProps) {
  const isHighRisk = prediction.probability >= 80;
  const color = isHighRisk ? '#ef4444' : prediction.probability >= 50 ? '#f59e0b' : '#3b82f6';

  return (
    <div className="rounded-xl border p-5 hover:bg-white/[0.02] transition-colors flex flex-col" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/5 uppercase tracking-wider" style={{ color }}>
            {prediction.category}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="text-right">
            <div className="text-xs font-black" style={{ color }}>{prediction.probability}%</div>
            <div className="text-[9px]" style={{ color: 'var(--color-text-muted)' }}>PROBABILITY</div>
          </div>
        </div>
      </div>

      <h3 className="text-sm font-bold mb-2 line-clamp-2" style={{ color: 'var(--color-text-primary)' }}>
        {prediction.title}
      </h3>
      <p className="text-xs mb-4 line-clamp-3 flex-1" style={{ color: 'var(--color-text-secondary)' }}>
        {prediction.description}
      </p>

      <div className="space-y-3 pt-3 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
        <div className="flex items-center gap-2 text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
          <Clock size={12} style={{ color: '#8b5cf6' }} />
          <span>Expected Frame: <strong>{prediction.timeframe}</strong></span>
        </div>
        
        {prediction.prevention.length > 0 && (
          <div className="space-y-1.5">
            <span className="text-[10px] font-semibold uppercase flex items-center gap-1" style={{ color: '#10b981' }}>
              <ShieldCheck size={12} /> AI Prevention Suggestions
            </span>
            {prediction.prevention.map((prev, idx) => (
              <div key={idx} className="text-[11px] flex items-start gap-1.5 p-1.5 rounded" style={{ background: '#10b98110', color: '#10b981' }}>
                <ChevronRight size={12} className="shrink-0 mt-0.5" />
                <span>{prev}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
