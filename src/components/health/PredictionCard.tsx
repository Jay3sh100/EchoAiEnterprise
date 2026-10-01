// ── Prediction Card ────────────────────────────────────────────────────────────
import { TrendingUp, TrendingDown, Minus, ShieldAlert, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import type { Prediction } from '../../types/health';

interface PredictionCardProps {
  prediction: Prediction;
}

function probabilityColor(p: number) {
  if (p >= 70) return { bar: '#ef4444', text: '#ef4444', bg: '#ef444415', label: 'High Risk' };
  if (p >= 45) return { bar: '#f59e0b', text: '#f59e0b', bg: '#f59e0b15', label: 'Medium Risk' };
  return { bar: '#22c55e', text: '#22c55e', bg: '#22c55e15', label: 'Low Risk' };
}

export default function PredictionCard({ prediction }: PredictionCardProps) {
  const [expanded, setExpanded] = useState(false);
  const c = probabilityColor(prediction.probability);

  const TrendIcon =
    prediction.trend === 'up' ? TrendingUp :
    prediction.trend === 'down' ? TrendingDown : Minus;
  const trendColor =
    prediction.trend === 'up' ? '#ef4444' :
    prediction.trend === 'down' ? '#22c55e' : '#6b7280';

  return (
    <div
      className="rounded-xl border transition-all duration-200"
      style={{ background: 'var(--color-bg-secondary)', borderColor: 'rgba(255,255,255,0.06)' }}
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: c.bg }}
          >
            <ShieldAlert size={17} color={c.text} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h4 className="text-sm font-semibold leading-snug" style={{ color: 'var(--color-text-primary)' }}>
                {prediction.label}
              </h4>
              <div className="flex items-center gap-1 shrink-0">
                <TrendIcon size={13} color={trendColor} />
              </div>
            </div>
            {/* Probability display */}
            <div className="mt-3 flex items-center gap-3">
              <div className="flex-1">
                <div className="h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${prediction.probability}%`, background: c.bar }}
                  />
                </div>
              </div>
              <span className="text-xl font-black shrink-0" style={{ color: c.text }}>
                {prediction.probability}%
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span
                className="text-xs font-semibold px-2 py-0.5 rounded-full"
                style={{ background: c.bg, color: c.text }}
              >
                {c.label}
              </span>
              <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                <span>Confidence: <span className="font-semibold">{prediction.confidence}%</span></span>
                <span>Window: <span className="font-semibold">{prediction.predictionWindow}</span></span>
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs mt-3 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
          {prediction.reason}
        </p>
      </div>

      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full px-4 py-2 flex items-center gap-1.5 text-xs transition-colors hover:bg-white/5"
        style={{ color: 'var(--color-text-muted)', borderTop: '1px solid rgba(255,255,255,0.05)' }}
      >
        {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
        {expanded ? 'Hide' : 'Contributing factors & prevention'}
      </button>

      {expanded && (
        <div className="px-4 pb-4 space-y-3">
          <div className="space-y-1 mt-1">
            <p className="text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>Contributing Factors</p>
            {prediction.contributingFactors.map((f, i) => (
              <div key={i} className="flex items-start gap-2 text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                <span style={{ color: c.text }}>•</span>
                {f}
              </div>
            ))}
          </div>
          <div
            className="rounded-lg p-3 text-xs leading-relaxed"
            style={{ background: '#14b8a608', color: 'var(--color-text-secondary)' }}
          >
            <span className="font-semibold" style={{ color: '#14b8a6' }}>Prevention: </span>
            {prediction.suggestedPrevention}
          </div>
        </div>
      )}
    </div>
  );
}
