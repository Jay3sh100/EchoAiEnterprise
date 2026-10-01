// ── Root Cause Card ────────────────────────────────────────────────────────────
import { AlertTriangle, CheckCircle, ChevronDown, ChevronUp, Zap } from 'lucide-react';
import { useState } from 'react';
import type { RootCause } from '../../types/health';

interface RootCauseCardProps {
  rootCause: RootCause;
}

const SEVERITY_COLORS = {
  high:   { text: '#ef4444', bg: '#ef444415', border: '#ef444430' },
  medium: { text: '#f59e0b', bg: '#f59e0b15', border: '#f59e0b30' },
  low:    { text: '#14b8a6', bg: '#14b8a615', border: '#14b8a630' },
};

export default function RootCauseCard({ rootCause }: RootCauseCardProps) {
  const [expanded, setExpanded] = useState(false);
  const isPositive = rootCause.signal === 'positive';
  const c = isPositive
    ? { text: '#22c55e', bg: '#22c55e15', border: '#22c55e30' }
    : SEVERITY_COLORS[rootCause.severity];

  return (
    <div
      className="rounded-xl border transition-all duration-200"
      style={{ background: 'var(--color-bg-secondary)', borderColor: c.border }}
    >
      <div className="p-4 flex items-start gap-3">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: c.bg }}
        >
          {isPositive ? (
            <CheckCircle size={17} color={c.text} />
          ) : (
            <AlertTriangle size={17} color={c.text} />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-2 justify-between">
            <h4 className="text-sm font-semibold leading-snug" style={{ color: 'var(--color-text-primary)' }}>
              {rootCause.title}
            </h4>
            <div className="flex items-center gap-1 shrink-0">
              {isPositive ? (
                <span className="text-xs font-bold" style={{ color: '#22c55e' }}>
                  +{rootCause.healthDelta} pts
                </span>
              ) : (
                <span className="text-xs font-bold" style={{ color: '#ef4444' }}>
                  {rootCause.healthDelta} pts
                </span>
              )}
            </div>
          </div>
          <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            {rootCause.description}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {rootCause.affectedModules.map((m) => (
              <span
                key={m}
                className="text-[11px] px-1.5 py-0.5 rounded font-medium"
                style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-muted)' }}
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Expected impact bar */}
      <div className="px-4 pb-3">
        <div
          className="flex items-center gap-2 text-xs px-3 py-2 rounded-lg"
          style={{ background: isPositive ? '#22c55e10' : '#f59e0b10', color: isPositive ? '#22c55e' : '#f59e0b' }}
        >
          <Zap size={12} />
          <span className="font-medium">{rootCause.suggestedAction}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full px-4 py-2 flex items-center gap-1.5 text-xs transition-colors hover:bg-white/5"
        style={{ color: 'var(--color-text-muted)', borderTop: '1px solid rgba(255,255,255,0.05)' }}
      >
        {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
        {expanded ? 'Hide evidence' : 'View evidence & expected impact'}
      </button>

      {expanded && (
        <div className="px-4 pb-4 space-y-3">
          <div className="space-y-1">
            <p className="text-xs font-semibold mt-2" style={{ color: 'var(--color-text-muted)' }}>Evidence</p>
            {rootCause.evidence.map((e, i) => (
              <div key={i} className="flex items-start gap-2 text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                <span className="shrink-0" style={{ color: c.text }}>•</span>
                {e}
              </div>
            ))}
          </div>
          <div
            className="rounded-lg p-3 text-xs"
            style={{ background: isPositive ? '#22c55e08' : '#f59e0b08', color: 'var(--color-text-secondary)' }}
          >
            <span className="font-semibold" style={{ color: c.text }}>Expected Impact: </span>
            {rootCause.expectedImpact}
          </div>
        </div>
      )}
    </div>
  );
}
