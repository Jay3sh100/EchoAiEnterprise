// ── StatCard Component ────────────────────────────────────────────────────────
import {
  FolderKanban,
  Users,
  Video,
  FileText,
  BrainCircuit,
  HardDrive,
  TrendingUp,
  TrendingDown,
  Minus,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  'stat-projects': <FolderKanban size={18} />,
  'stat-members': <Users size={18} />,
  'stat-meetings': <Video size={18} />,
  'stat-documents': <FileText size={18} />,
  'stat-ai-requests': <BrainCircuit size={18} />,
  'stat-storage': <HardDrive size={18} />,
};

interface StatCardProps {
  id: string;
  label: string;
  value: string | number;
  delta?: string;
  deltaType?: 'up' | 'down' | 'neutral';
  color: string;
}

export default function StatCard({
  id,
  label,
  value,
  delta,
  deltaType = 'neutral',
  color,
}: StatCardProps) {
  const DeltaIcon =
    deltaType === 'up'
      ? TrendingUp
      : deltaType === 'down'
        ? TrendingDown
        : Minus;

  const deltaColor =
    deltaType === 'up'
      ? 'var(--color-success)'
      : deltaType === 'down'
        ? 'var(--color-error)'
        : 'var(--color-text-muted)';

  return (
    <div
      id={id}
      className="relative rounded-[var(--radius-md)] p-5 border flex flex-col gap-3 overflow-hidden group transition-all duration-200 hover:translate-y-[-2px] hover:shadow-lg"
      style={{
        background: 'var(--color-bg-card)',
        borderColor: 'var(--color-border)',
        boxShadow: '0 2px 12px rgba(0,0,0,0.25)',
      }}
    >
      {/* Subtle glow accent in corner */}
      <div
        className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-[0.08] blur-2xl transition-opacity duration-300 group-hover:opacity-[0.14]"
        style={{ background: color }}
        aria-hidden="true"
      />

      {/* Icon */}
      <div
        className="w-9 h-9 rounded-[var(--radius-sm)] flex items-center justify-center shrink-0"
        style={{ background: `${color}18`, color }}
      >
        {ICON_MAP[id]}
      </div>

      {/* Value */}
      <div>
        <p
          className="text-2xl font-bold tracking-tight"
          style={{ color: 'var(--color-text-primary)' }}
        >
          {value}
        </p>
        <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
          {label}
        </p>
      </div>

      {/* Delta */}
      {delta && (
        <div className="flex items-center gap-1.5 mt-auto">
          <DeltaIcon size={11} style={{ color: deltaColor }} />
          <span className="text-[11px] font-medium" style={{ color: deltaColor }}>
            {delta}
          </span>
        </div>
      )}

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px] opacity-40"
        style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
      />
    </div>
  );
}
