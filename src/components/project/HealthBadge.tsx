// ── HealthBadge Component ────────────────────────────────────────────────────
import { AlertCircle, CheckCircle2, AlertTriangle } from 'lucide-react';
import type { HealthStatus } from '../../types/projects';

interface HealthBadgeProps {
  health: HealthStatus;
}

const HEALTH_COLORS: Record<HealthStatus, { bg: string; text: string; border: string; icon: React.ReactNode }> = {
  'On Track': {
    bg: 'var(--color-success)/12',
    text: 'var(--color-success)',
    border: 'var(--color-success)/20',
    icon: <CheckCircle2 size={12} />,
  },
  'At Risk': {
    bg: 'var(--color-warning)/12',
    text: 'var(--color-warning)',
    border: 'var(--color-warning)/20',
    icon: <AlertTriangle size={12} />,
  },
  Critical: {
    bg: 'var(--color-error)/12',
    text: 'var(--color-error)',
    border: 'var(--color-error)/20',
    icon: <AlertCircle size={12} />,
  },
};

export default function HealthBadge({ health }: HealthBadgeProps) {
  const current = HEALTH_COLORS[health] || HEALTH_COLORS['On Track'];

  return (
    <span
      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border"
      style={{
        background: current.bg,
        color: current.text,
        borderColor: current.border,
      }}
    >
      <span className="shrink-0">{current.icon}</span>
      {health}
    </span>
  );
}
