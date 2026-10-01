// ── ProjectStatWidget Component ──────────────────────────────────────────────

interface ProjectStatWidgetProps {
  id: string;
  label: string;
  value: string | number | React.ReactNode;
  icon: React.ReactNode;
  color?: string;
}

export default function ProjectStatWidget({
  id,
  label,
  value,
  icon,
  color = 'var(--color-accent-teal)',
}: ProjectStatWidgetProps) {
  return (
    <div
      id={id}
      className="p-4 rounded-[var(--radius-md)] border flex items-center justify-between gap-4 transition-all hover:translate-y-[-1px]"
      style={{
        background: 'var(--color-bg-card)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex-1 min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
          {label}
        </p>
        <div className="text-lg font-bold mt-1 tracking-tight" style={{ color: 'var(--color-text-primary)' }}>
          {value}
        </div>
      </div>

      <div
        className="w-8 h-8 rounded-[var(--radius-sm)] flex items-center justify-center shrink-0"
        style={{ background: `${color}12`, color }}
      >
        {icon}
      </div>
    </div>
  );
}
