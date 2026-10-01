// ── DecisionCard Component ───────────────────────────────────────────────────
import { useNavigate } from 'react-router-dom';
import { GitBranch, ArrowRight, Calendar, Sparkles } from 'lucide-react';
import type { Decision } from '../../types/decisions';
import {
  DecisionPriorityBadge,
  DecisionStatusBadge,
  DecisionTypeTag,
} from './StatusBadges';

interface DecisionCardProps {
  decision: Decision;
}

export default function DecisionCard({ decision: dec }: DecisionCardProps) {
  const navigate = useNavigate();

  return (
    <div
      className="p-5 rounded-[var(--radius-lg)] border flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl group"
      style={{
        background: 'var(--color-bg-card)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex flex-col gap-2">
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <DecisionTypeTag type={dec.type} />
          <div className="flex items-center gap-1.5">
            <DecisionPriorityBadge priority={dec.priority} />
            <DecisionStatusBadge status={dec.status} />
          </div>
        </div>

        {/* Title */}
        <h4
          onClick={() => navigate(`/projects/${dec.projectId}/decisions/${dec.id}`)}
          className="text-xs font-bold leading-snug text-[var(--color-text-primary)] hover:underline cursor-pointer mt-1"
        >
          {dec.id}: {dec.title}
        </h4>

        {/* Description summary */}
        <p className="text-[10px] leading-relaxed text-[var(--color-text-muted)] line-clamp-3">
          {dec.summary}
        </p>

        {/* AI metrics indicators */}
        <div className="flex items-center gap-3 mt-1.5 text-[9px] text-[var(--color-text-muted)]">
          <span className="flex items-center gap-1">
            <Sparkles size={10} className="text-[var(--color-accent-teal)]" />
            Impact Score: <strong className="text-[var(--color-text-secondary)]">{dec.impactScore}</strong>
          </span>
          <div className="w-1 h-1 rounded-full bg-[var(--color-border)]" />
          <span className="flex items-center gap-1">
            <Calendar size={10} />
            {dec.sprint}
          </span>
        </div>
      </div>

      {/* Footer controls */}
      <div className="flex items-center justify-between border-t pt-3" style={{ borderColor: 'var(--color-border)' }}>
        <button
          type="button"
          onClick={() => navigate(`/projects/${dec.projectId}/decisions/${dec.id}/impact`)}
          className="text-[10px] font-bold text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] flex items-center gap-1 hover:underline cursor-pointer"
        >
          <GitBranch size={11} />
          Impact Analysis
        </button>

        <button
          type="button"
          onClick={() => navigate(`/projects/${dec.projectId}/decisions/${dec.id}`)}
          className="text-[10px] font-bold text-[var(--color-accent-teal)] flex items-center gap-1 hover:underline cursor-pointer"
        >
          Details
          <ArrowRight size={11} />
        </button>
      </div>
    </div>
  );
}
