// ── ProgressCard Component ───────────────────────────────────────────────────

interface ProgressCardProps {
  progress: number;
  color?: string;
  label?: string;
}

export default function ProgressCard({
  progress,
  color = 'var(--color-accent-teal)',
  label = 'Progress',
}: ProgressCardProps) {
  return (
    <div className="flex flex-col gap-2 w-full">
      <div className="flex justify-between items-center text-xs">
        <span style={{ color: 'var(--color-text-secondary)' }}>{label}</span>
        <span className="font-bold" style={{ color: 'var(--color-text-primary)' }}>
          {progress}%
        </span>
      </div>
      <div
        className="w-full h-2 rounded-full overflow-hidden"
        style={{ background: 'var(--color-bg-secondary)', border: '1px solid var(--color-border)' }}
      >
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${progress}%`,
            background: color,
            boxShadow: `0 0 10px ${color}33`,
          }}
        />
      </div>
    </div>
  );
}
