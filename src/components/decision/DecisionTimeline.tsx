// ── DecisionTimeline Component ───────────────────────────────────────────────
import {
  MessageSquare,
  HelpCircle,
  CheckCircle2,
  Play,
  CheckCircle,
} from 'lucide-react';
import type { Decision } from '../../types/decisions';

interface DecisionTimelineProps {
  decision: Decision;
}

export default function DecisionTimeline({ decision: dec }: DecisionTimelineProps) {
  const isApproved = dec.status !== 'Draft' && dec.status !== 'Rejected';
  const isImplemented = dec.status === 'Implemented';

  // Build the chronological stages list
  const steps = [
    {
      title: 'Discussion Started',
      description: 'Potential system modifications highlighted in meetings logs analysis.',
      who: dec.owner,
      when: new Date(dec.createdAt).toLocaleDateString(),
      icon: <MessageSquare size={13} />,
      status: 'Completed',
    },
    {
      title: 'Options Proposed',
      description: `Formulated ${dec.alternativesConsidered.length} structural design options.`,
      who: dec.owner,
      when: new Date(dec.createdAt).toLocaleDateString(),
      icon: <HelpCircle size={13} />,
      status: 'Completed',
    },
    {
      title: 'Decision Approved',
      description: dec.reason,
      who: 'Approvals board signees',
      when: dec.decisionDate,
      icon: <CheckCircle2 size={13} />,
      status: isApproved ? 'Completed' : 'Pending',
    },
    {
      title: 'Implementation Started',
      description: 'Development tasks and testing scripts scheduled in sprint backlog.',
      who: dec.owner,
      when: dec.sprint,
      icon: <Play size={13} />,
      status: isImplemented ? 'Completed' : isApproved ? 'Active' : 'Pending',
    },
    {
      title: 'Completed',
      description: 'Deployment checks completed and code shipped to production.',
      who: 'CI/CD pipeline',
      when: dec.release,
      icon: <CheckCircle size={13} />,
      status: isImplemented ? 'Completed' : 'Pending',
    },
  ];

  return (
    <div className="flex flex-col gap-5 w-full">
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
          Chronological Decision Milestones
        </h3>
        <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">
          History log of decision discussions, approvals, and implementation status.
        </p>
      </div>

      <div className="relative pl-6 border-l flex flex-col gap-6" style={{ borderColor: 'var(--color-border)' }}>
        {steps.map((step, idx) => {
          const isDone = step.status === 'Completed';
          const isActive = step.status === 'Active';

          return (
            <div key={idx} className="relative flex flex-col gap-1 text-xs">
              
              {/* Timeline Connector Dot */}
              <div
                className="absolute -left-[32px] top-0.5 w-4 h-4 rounded-full flex items-center justify-center border bg-[var(--color-bg-card)]"
                style={{
                  borderColor: isDone ? 'var(--color-success)' : isActive ? 'var(--color-accent-teal)' : 'var(--color-border)',
                  color: isDone ? 'var(--color-success)' : isActive ? 'var(--color-accent-teal)' : 'var(--color-text-muted)',
                }}
              >
                {step.icon}
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-bold text-[var(--color-text-primary)]">
                  {step.title}
                </h4>
                <span className="text-[9px] uppercase tracking-wider font-semibold" style={{ color: isDone ? 'var(--color-success)' : isActive ? 'var(--color-accent-teal)' : 'var(--color-text-muted)' }}>
                  [{step.status}]
                </span>
                
                <span className="text-[9px] text-[var(--color-text-muted)] ml-auto">
                  {step.when} · Owner: <strong>{step.who}</strong>
                </span>
              </div>

              <p className="text-[11px] leading-relaxed text-[var(--color-text-secondary)] mt-0.5">
                {step.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
