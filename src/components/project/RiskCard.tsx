// ── RiskCard Component ───────────────────────────────────────────────────────
import { AlertTriangle, CheckSquare, XSquare } from 'lucide-react';
import type { ProjectRisk } from '../../types/projects';
import { cn } from '../../utils/helpers';

interface RiskCardProps {
  risk: ProjectRisk;
}

const IMPACT_COLORS = {
  High: { bg: 'var(--color-error)/12', text: 'var(--color-error)', border: 'var(--color-error)/20' },
  Medium: { bg: 'var(--color-warning)/12', text: 'var(--color-warning)', border: 'var(--color-warning)/20' },
  Low: { bg: 'var(--color-info)/12', text: 'var(--color-info)', border: 'var(--color-info)/20' },
};

export default function RiskCard({ risk }: RiskCardProps) {
  const isMitigated = risk.status === 'Mitigated' || risk.status === 'Closed';
  const imp = IMPACT_COLORS[risk.impact] || IMPACT_COLORS.Low;

  return (
    <div
      className={cn(
        'p-4 rounded-[var(--radius-md)] border flex flex-col gap-2.5 transition-colors',
        isMitigated
          ? 'bg-[var(--color-bg-secondary)] border-[var(--color-border)] opacity-70'
          : 'bg-[var(--color-bg-card)] border-[var(--color-border)] hover:bg-[var(--color-bg-card-hover)]',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <AlertTriangle
            size={14}
            className={cn(!isMitigated && 'animate-pulse')}
            style={{ color: isMitigated ? 'var(--color-text-muted)' : imp.text }}
          />
          <h4
            className="text-xs font-semibold"
            style={{ color: isMitigated ? 'var(--color-text-secondary)' : 'var(--color-text-primary)' }}
          >
            {risk.title}
          </h4>
        </div>

        {/* Impact Level Badge */}
        <span
          className="text-[9px] font-bold px-2 py-0.5 rounded-full"
          style={{ background: imp.bg, color: imp.text, border: `1px solid ${imp.border}` }}
        >
          {risk.impact} Impact
        </span>
      </div>

      <p className="text-[11px] leading-normal" style={{ color: 'var(--color-text-muted)' }}>
        {risk.description}
      </p>

      <div className="flex items-center justify-between pt-2 border-t text-[10px]" style={{ borderColor: 'var(--color-border)' }}>
        <span className="flex items-center gap-1" style={{ color: isMitigated ? 'var(--color-success)' : 'var(--color-text-muted)' }}>
          {isMitigated ? <CheckSquare size={11} /> : <XSquare size={11} />}
          Status: {risk.status}
        </span>
      </div>
    </div>
  );
}
