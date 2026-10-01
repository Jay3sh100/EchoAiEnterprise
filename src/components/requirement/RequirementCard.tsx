// ── RequirementCard Component ────────────────────────────────────────────────
import { useNavigate } from 'react-router-dom';
import { GitBranch, ArrowRight, Calendar, Sparkles } from 'lucide-react';
import type { Requirement } from '../../types/requirements';
import {
  RequirementPriorityBadge,
  RequirementStatusBadge,
  RequirementTypeTag,
} from './StatusBadges';

interface RequirementCardProps {
  requirement: Requirement;
}

export default function RequirementCard({ requirement: req }: RequirementCardProps) {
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
          <RequirementTypeTag type={req.type} />
          <div className="flex items-center gap-1.5">
            <RequirementPriorityBadge priority={req.priority} />
            <RequirementStatusBadge status={req.status} />
          </div>
        </div>

        {/* Title */}
        <h4
          onClick={() => navigate(`/projects/${req.projectId}/requirements/${req.id}`)}
          className="text-xs font-bold leading-snug text-[var(--color-text-primary)] hover:underline cursor-pointer mt-1"
        >
          {req.id}: {req.title}
        </h4>

        {/* Description summary */}
        <p className="text-[10px] leading-relaxed text-[var(--color-text-muted)] line-clamp-3">
          {req.description}
        </p>

        {/* AI metrics indicators */}
        <div className="flex items-center gap-3 mt-1.5 text-[9px] text-[var(--color-text-muted)]">
          <span className="flex items-center gap-1">
            <Sparkles size={10} className="text-[var(--color-accent-teal)]" />
            AI Confidence: <strong className="text-[var(--color-text-secondary)]">{Math.round(req.aiConfidence * 100)}%</strong>
          </span>
          <div className="w-1 h-1 rounded-full bg-[var(--color-border)]" />
          <span className="flex items-center gap-1">
            <Calendar size={10} />
            {req.sprint}
          </span>
        </div>
      </div>

      {/* Footer controls */}
      <div className="flex items-center justify-between border-t pt-3" style={{ borderColor: 'var(--color-border)' }}>
        <button
          type="button"
          onClick={() => navigate(`/projects/${req.projectId}/requirements/${req.id}/traceability`)}
          className="text-[10px] font-bold text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] flex items-center gap-1 hover:underline cursor-pointer"
        >
          <GitBranch size={11} />
          Trace Graph
        </button>

        <button
          type="button"
          onClick={() => navigate(`/projects/${req.projectId}/requirements/${req.id}`)}
          className="text-[10px] font-bold text-[var(--color-accent-teal)] flex items-center gap-1 hover:underline cursor-pointer"
        >
          Details
          <ArrowRight size={11} />
        </button>
      </div>
    </div>
  );
}
