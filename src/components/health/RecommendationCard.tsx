// ── Recommendation Card ────────────────────────────────────────────────────────
import { ArrowUp, Clock, Users, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import type { Recommendation } from '../../types/health';

interface RecommendationCardProps {
  recommendation: Recommendation;
  onAction?: (id: string) => void;
}

const PRIORITY_COLORS = {
  critical: { text: '#ef4444', bg: '#ef444415', border: '#ef444430', label: 'Critical' },
  high:     { text: '#f97316', bg: '#f9731615', border: '#f9731630', label: 'High' },
  medium:   { text: '#f59e0b', bg: '#f59e0b15', border: '#f59e0b30', label: 'Medium' },
  low:      { text: '#14b8a6', bg: '#14b8a615', border: '#14b8a630', label: 'Low' },
};

const EFFORT_LABELS = { low: 'Low Effort', medium: 'Medium Effort', high: 'High Effort' };
const EFFORT_COLORS = { low: '#22c55e', medium: '#f59e0b', high: '#ef4444' };

export default function RecommendationCard({ recommendation, onAction }: RecommendationCardProps) {
  const [expanded, setExpanded] = useState(false);
  const c = PRIORITY_COLORS[recommendation.priority];

  return (
    <div
      className="rounded-xl border transition-all duration-200"
      style={{ background: 'var(--color-bg-secondary)', borderColor: c.border }}
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center text-lg shrink-0"
            style={{ background: c.bg }}
          >
            {recommendation.moduleIcon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h4 className="text-sm font-semibold leading-snug" style={{ color: 'var(--color-text-primary)' }}>
                {recommendation.title}
              </h4>
              <span
                className="text-xs font-bold px-2 py-0.5 rounded-full shrink-0"
                style={{ background: c.bg, color: c.text }}
              >
                {c.label}
              </span>
            </div>
            <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              {recommendation.description}
            </p>
          </div>
        </div>

        {/* Impact row */}
        <div
          className="mt-3 flex items-center gap-3 px-3 py-2.5 rounded-lg"
          style={{ background: '#22c55e10' }}
        >
          <ArrowUp size={14} color="#22c55e" />
          <span className="text-sm font-bold" style={{ color: '#22c55e' }}>
            +{recommendation.expectedHealthGain}% Expected Health Gain
          </span>
        </div>

        {/* Meta row */}
        <div className="mt-3 flex flex-wrap gap-3 text-xs" style={{ color: 'var(--color-text-muted)' }}>
          <span className="flex items-center gap-1">
            <Users size={11} />
            {recommendation.affectedTeam}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={11} />
            Due: {recommendation.deadline}
          </span>
          <span
            className="font-semibold"
            style={{ color: EFFORT_COLORS[recommendation.estimatedEffort] }}
          >
            {EFFORT_LABELS[recommendation.estimatedEffort]}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div
        className="px-4 pb-3 flex items-center justify-between"
        style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
      >
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1.5 text-xs transition-colors hover:text-white pt-3"
          style={{ color: 'var(--color-text-muted)' }}
        >
          {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          {expanded ? 'Hide evidence' : 'View evidence'}
        </button>

        {onAction && (
          <button
            type="button"
            onClick={() => onAction(recommendation.id)}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-semibold mt-3 transition-all hover:opacity-90"
            style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}` }}
          >
            <ExternalLink size={12} />
            {recommendation.actionLabel}
          </button>
        )}
      </div>

      {expanded && (
        <div className="px-4 pb-4 space-y-2" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
          <p className="text-xs font-semibold mt-2" style={{ color: 'var(--color-text-muted)' }}>Supporting Evidence</p>
          {recommendation.evidence.map((e, i) => (
            <div key={i} className="flex items-start gap-2 text-xs" style={{ color: 'var(--color-text-secondary)' }}>
              <span style={{ color: c.text }}>•</span>
              {e}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
