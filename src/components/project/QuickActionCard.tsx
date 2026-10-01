// ── QuickActionCard Component ────────────────────────────────────────────────
import { ArrowRight } from 'lucide-react';

interface QuickActionCardProps {
  id: string;
  label: string;
  description?: string;
  icon: React.ReactNode;
  onClick: () => void;
  color?: string;
}

export default function QuickActionCard({
  id,
  label,
  description,
  icon,
  onClick,
  color = 'var(--color-accent-teal)',
}: QuickActionCardProps) {
  return (
    <button
      id={id}
      type="button"
      onClick={onClick}
      className="group relative w-full p-3 rounded-[var(--radius-md)] border text-left cursor-pointer transition-all duration-200 hover:-translate-y-0.5"
      style={{
        background: 'var(--color-bg-card)',
        borderColor: 'var(--color-border)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = color + '44';
        e.currentTarget.style.background = color + '05';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--color-border)';
        e.currentTarget.style.background = 'var(--color-bg-card)';
      }}
    >
      <div className="flex items-center gap-3">
        {/* Icon wrapper */}
        <div
          className="w-8 h-8 rounded-[var(--radius-sm)] flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
          style={{ background: `${color}12`, color }}
        >
          {icon}
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0 pr-4">
          <p className="text-xs font-semibold leading-snug truncate" style={{ color: 'var(--color-text-primary)' }}>
            {label}
          </p>
          {description && (
            <p className="text-[10px] truncate leading-normal" style={{ color: 'var(--color-text-muted)' }}>
              {description}
            </p>
          )}
        </div>

        {/* Arrow icon */}
        <ArrowRight
          size={12}
          className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-60 transition-all group-hover:translate-x-0.5"
          style={{ color }}
        />
      </div>
    </button>
  );
}
