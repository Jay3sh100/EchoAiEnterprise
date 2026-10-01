// ── MilestoneCard Component ──────────────────────────────────────────────────
import { Calendar, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import type { ProjectMilestone } from '../../types/projects';
import { cn } from '../../utils/helpers';

interface MilestoneCardProps {
  milestone: ProjectMilestone;
}

export default function MilestoneCard({ milestone }: MilestoneCardProps) {
  const isCompleted = milestone.status === 'Completed';
  const isInProgress = milestone.status === 'In Progress';

  return (
    <div
      className={cn(
        'p-3.5 rounded-[var(--radius-md)] border flex items-center justify-between gap-3 transition-colors',
        isCompleted
          ? 'bg-[var(--color-success)]/5 border-[var(--color-success)]/10'
          : isInProgress
            ? 'bg-[var(--color-accent-teal)]/5 border-[var(--color-accent-teal)]/20 shadow-[0_0_15px_var(--color-accent-teal)/5]'
            : 'bg-[var(--color-bg-secondary)] border-[var(--color-border)]',
      )}
    >
      <div className="flex items-center gap-3">
        {/* Status Indicator Icon */}
        <div
          className={cn(
            'w-7 h-7 rounded-full flex items-center justify-center shrink-0',
            isCompleted
              ? 'bg-[var(--color-success)]/10 text-[var(--color-success)]'
              : isInProgress
                ? 'bg-[var(--color-accent-teal)]/10 text-[var(--color-accent-teal)]'
                : 'bg-[var(--color-bg-card-hover)] text-[var(--color-text-muted)]',
          )}
        >
          {isCompleted ? (
            <CheckCircle2 size={14} />
          ) : isInProgress ? (
            <Clock size={14} className="animate-pulse" />
          ) : (
            <AlertCircle size={14} />
          )}
        </div>

        <div>
          <h4
            className="text-xs font-semibold"
            style={{ color: isCompleted ? 'var(--color-text-secondary)' : 'var(--color-text-primary)' }}
          >
            {milestone.title}
          </h4>
          <span className="text-[10px] mt-0.5 flex items-center gap-1" style={{ color: 'var(--color-text-muted)' }}>
            <Calendar size={10} />
            Due {new Date(milestone.dueDate).toLocaleDateString()}
          </span>
        </div>
      </div>

      <span
        className={cn(
          'text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider',
          isCompleted
            ? 'bg-[var(--color-success)]/10 text-[var(--color-success)]'
            : isInProgress
              ? 'bg-[var(--color-accent-teal)]/10 text-[var(--color-accent-teal)]'
              : 'bg-[var(--color-bg-card)] text-[var(--color-text-muted)] border border-[var(--color-border)]',
        )}
      >
        {milestone.status}
      </span>
    </div>
  );
}
