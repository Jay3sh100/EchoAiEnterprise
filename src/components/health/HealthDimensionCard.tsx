// ── Health Dimension Card ─────────────────────────────────────────────────────
import { TrendingUp, TrendingDown, Minus, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import type { HealthDimension } from '../../types/health';
import TrendSparkline from './TrendSparkline';

interface HealthDimensionCardProps {
  dimension: HealthDimension;
}

const GRADE_COLORS = {
  Excellent: { bar: '#22c55e', text: '#22c55e', bg: '#22c55e15', border: '#22c55e30' },
  Healthy:   { bar: '#14b8a6', text: '#14b8a6', bg: '#14b8a615', border: '#14b8a630' },
  Warning:   { bar: '#f59e0b', text: '#f59e0b', bg: '#f59e0b15', border: '#f59e0b30' },
  Critical:  { bar: '#ef4444', text: '#ef4444', bg: '#ef444415', border: '#ef444430' },
};

export default function HealthDimensionCard({ dimension }: HealthDimensionCardProps) {
  const [expanded, setExpanded] = useState(false);
  const c = GRADE_COLORS[dimension.grade];
  const delta = dimension.score - dimension.previousScore;

  const TrendIcon =
    dimension.trend === 'up' ? TrendingUp :
    dimension.trend === 'down' ? TrendingDown : Minus;

  const trendColor =
    dimension.trend === 'up' ? '#22c55e' :
    dimension.trend === 'down' ? '#ef4444' : '#6b7280';

  return (
    <div
      className="rounded-xl border transition-all duration-200 hover:border-opacity-60"
      style={{
        background: 'var(--color-bg-secondary)',
        borderColor: c.border,
      }}
    >
      {/* Header */}
      <div className="p-4 flex items-start gap-3">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center text-base shrink-0"
          style={{ background: c.bg }}
        >
          {dimension.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold truncate" style={{ color: 'var(--color-text-primary)' }}>
              {dimension.label}
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              <TrendIcon size={13} color={trendColor} />
              <span className="text-xs font-medium" style={{ color: trendColor }}>
                {delta >= 0 ? '+' : ''}{delta}
              </span>
            </div>
          </div>

          {/* Score bar */}
          <div className="mt-2 flex items-center gap-2">
            <div className="flex-1 h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${dimension.score}%`, background: c.bar }}
              />
            </div>
            <span className="text-sm font-bold shrink-0" style={{ color: c.text }}>
              {dimension.score}
            </span>
          </div>

          {/* Grade + sparkline */}
          <div className="mt-2 flex items-center justify-between">
            <span
              className="text-xs font-semibold px-1.5 py-0.5 rounded"
              style={{ background: c.bg, color: c.text }}
            >
              {dimension.grade}
            </span>
            <TrendSparkline
              data={dimension.history}
              color={c.bar}
              width={72}
              height={22}
            />
          </div>
        </div>
      </div>

      {/* AI Reason */}
      <div
        className="px-4 pb-3 text-xs leading-relaxed"
        style={{ color: 'var(--color-text-muted)' }}
      >
        {dimension.aiReason}
      </div>

      {/* Expand toggle */}
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full px-4 py-2 flex items-center gap-1.5 text-xs transition-colors hover:bg-white/5"
        style={{
          color: 'var(--color-text-muted)',
          borderTop: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
        {expanded ? 'Hide details' : 'AI explanation & evidence'}
      </button>

      {expanded && (
        <div className="px-4 pb-4 space-y-3" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
          <p className="text-xs leading-relaxed mt-3" style={{ color: 'var(--color-text-secondary)' }}>
            {dimension.aiExplanation}
          </p>
          <div className="space-y-1">
            <p className="text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>Evidence</p>
            {dimension.evidence.map((e, i) => (
              <div key={i} className="flex items-start gap-2 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                <span className="shrink-0 mt-0.5" style={{ color: c.text }}>•</span>
                {e}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
