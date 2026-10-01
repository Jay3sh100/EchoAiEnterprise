// ── Risk Card (Grid View) ─────────────────────────────────────────────────────
import { useNavigate, useParams } from 'react-router-dom';
import { AlertTriangle, Sparkles, User, Calendar } from 'lucide-react';
import type { Risk } from '../../types/risks';
import { SeverityBadge, StatusBadge, SourceBadge } from './RiskStatusBadges';

interface RiskCardProps {
  risk: Risk;
}

export default function RiskCard({ risk }: RiskCardProps) {
  const navigate = useNavigate();
  const { projectId } = useParams<{ projectId: string }>();
  const pid = projectId ?? 'prj_001';

  const scoreColor = risk.riskScore >= 75 ? '#ef4444' : risk.riskScore >= 50 ? '#f59e0b' : '#22c55e';

  return (
    <div
      className="rounded-xl border p-4 cursor-pointer transition-all hover:scale-[1.01] hover:border-opacity-60 group"
      style={{
        background: 'var(--color-bg-secondary)',
        borderColor: `${scoreColor}30`,
      }}
      onClick={() => navigate(`/projects/${pid}/risks/${risk.id}`)}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: `${scoreColor}15` }}
          >
            <AlertTriangle size={15} color={scoreColor} />
          </div>
          <span className="font-mono text-xs font-semibold" style={{ color: '#14b8a6' }}>
            {risk.id}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-center">
            <div className="text-lg font-black" style={{ color: scoreColor }}>{risk.riskScore}</div>
            <div className="text-[9px]" style={{ color: 'var(--color-text-muted)' }}>Score</div>
          </div>
        </div>
      </div>

      {/* Title */}
      <h4 className="text-sm font-semibold leading-snug mb-2 line-clamp-2" style={{ color: 'var(--color-text-primary)' }}>
        {risk.title}
      </h4>

      {/* Badges */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        <SeverityBadge severity={risk.severity} />
        <StatusBadge status={risk.status} />
        <SourceBadge source={risk.source} />
      </div>

      {/* Description excerpt */}
      <p className="text-[11px] leading-relaxed mb-3 line-clamp-2" style={{ color: 'var(--color-text-muted)' }}>
        {risk.description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
        <div className="flex items-center gap-1.5 text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
          <User size={11} />
          <span>{risk.owner}</span>
        </div>
        <div className="flex items-center gap-3">
          {risk.source === 'AI' && (
            <div className="flex items-center gap-1 text-[11px]" style={{ color: '#14b8a6' }}>
              <Sparkles size={10} />
              <span>{risk.aiConfidence}%</span>
            </div>
          )}
          <div className="flex items-center gap-1 text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
            <Calendar size={10} />
            <span>{new Date(risk.lastUpdated).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
