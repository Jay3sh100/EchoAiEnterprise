// ── Health Breakdown Card ─────────────────────────────────────────────────────
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import type { HealthBreakdownItem } from '../../types/health';
import TrendSparkline from './TrendSparkline';

interface HealthBreakdownCardProps {
  item: HealthBreakdownItem;
}

const GRADE_COLORS = {
  Excellent: { bar: '#22c55e', text: '#22c55e', bg: '#22c55e15', border: '#22c55e25' },
  Healthy:   { bar: '#14b8a6', text: '#14b8a6', bg: '#14b8a615', border: '#14b8a625' },
  Warning:   { bar: '#f59e0b', text: '#f59e0b', bg: '#f59e0b15', border: '#f59e0b25' },
  Critical:  { bar: '#ef4444', text: '#ef4444', bg: '#ef444415', border: '#ef444425' },
};

const STATUS_COLORS = {
  good: { text: '#22c55e', bg: '#22c55e15' },
  warn: { text: '#f59e0b', bg: '#f59e0b15' },
  bad:  { text: '#ef4444', bg: '#ef444415' },
};

export default function HealthBreakdownCard({ item }: HealthBreakdownCardProps) {
  const [expanded, setExpanded] = useState(false);
  const c = GRADE_COLORS[item.grade];

  return (
    <div
      className="rounded-xl border transition-all duration-200"
      style={{ background: 'var(--color-bg-secondary)', borderColor: c.border }}
    >
      {/* Collapsed header */}
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full p-4 flex items-center gap-4 text-left hover:bg-white/5 transition-colors rounded-xl"
      >
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center text-lg shrink-0"
          style={{ background: c.bg }}
        >
          {item.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
              {item.label}
            </span>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-sm font-bold" style={{ color: c.text }}>{item.score}</span>
              <span
                className="text-xs font-semibold px-2 py-0.5 rounded-full"
                style={{ background: c.bg, color: c.text }}
              >
                {item.grade}
              </span>
              <TrendSparkline data={item.trend} color={c.bar} width={60} height={20} />
              {expanded ? <ChevronUp size={15} color="var(--color-text-muted)" /> : <ChevronDown size={15} color="var(--color-text-muted)" />}
            </div>
          </div>
          <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--color-text-muted)' }}>
            {item.currentStatus}
          </p>
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-5 space-y-4" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          {/* AI Analysis */}
          <div className="pt-4">
            <p className="text-xs font-semibold mb-1.5" style={{ color: 'var(--color-text-muted)' }}>AI Analysis</p>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
              {item.aiAnalysis}
            </p>
          </div>

          {/* Sub-metrics */}
          {item.subMetrics.length > 0 && (
            <div className="grid grid-cols-3 gap-2">
              {item.subMetrics.map((m, i) => {
                const sc = STATUS_COLORS[m.status];
                return (
                  <div
                    key={i}
                    className="rounded-lg px-3 py-2 text-center"
                    style={{ background: sc.bg }}
                  >
                    <div className="text-xs font-bold" style={{ color: sc.text }}>{m.value}</div>
                    <div className="text-[11px] mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{m.label}</div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Trend chart */}
          <div>
            <p className="text-xs font-semibold mb-2" style={{ color: 'var(--color-text-muted)' }}>12-Week Trend</p>
            <div className="rounded-lg p-3" style={{ background: 'rgba(255,255,255,0.03)' }}>
              <TrendSparkline data={item.trend} color={c.bar} width={320} height={50} />
            </div>
          </div>

          {/* Evidence */}
          <div>
            <p className="text-xs font-semibold mb-1.5" style={{ color: 'var(--color-text-muted)' }}>Supporting Evidence</p>
            <div className="space-y-1">
              {item.supportingEvidence.map((e, i) => (
                <div key={i} className="flex items-start gap-2 text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                  <span style={{ color: c.text }}>•</span>
                  {e}
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div>
            <p className="text-xs font-semibold mb-1.5" style={{ color: 'var(--color-text-muted)' }}>Recommendations</p>
            <div className="space-y-1">
              {item.recommendations.map((r, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 text-xs px-3 py-2 rounded-lg"
                  style={{ background: '#14b8a608', color: '#14b8a6' }}
                >
                  <span className="shrink-0">→</span>
                  {r}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
