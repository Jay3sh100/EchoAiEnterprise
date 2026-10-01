// ── Risk Timeline Widget ──────────────────────────────────────────────────────
import { AlertTriangle, CheckCircle, Shield, ArrowUp, RefreshCw, Edit3 } from 'lucide-react';
import type { RiskTimelineEvent } from '../../types/risks';

interface RiskTimelineWidgetProps {
  events: RiskTimelineEvent[];
}

const STAGE_CONFIG: Record<RiskTimelineEvent['stage'], { icon: typeof AlertTriangle; color: string }> = {
  Detected:  { icon: AlertTriangle, color: '#f59e0b' },
  Approved:  { icon: Shield, color: '#6366f1' },
  Mitigating:{ icon: RefreshCw, color: '#3b82f6' },
  Reduced:   { icon: ArrowUp, color: '#14b8a6' },
  Resolved:  { icon: CheckCircle, color: '#22c55e' },
  Escalated: { icon: AlertTriangle, color: '#ef4444' },
  Updated:   { icon: Edit3, color: '#8b5cf6' },
};

export default function RiskTimelineWidget({ events }: RiskTimelineWidgetProps) {
  return (
    <div className="space-y-0">
      {events.map((event, idx) => {
        const config = STAGE_CONFIG[event.stage];
        const Icon = config.icon;
        const isLast = idx === events.length - 1;

        return (
          <div key={event.id} className="flex gap-4">
            {/* Timeline line + dot */}
            <div className="flex flex-col items-center">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 z-10"
                style={{ background: `${config.color}20`, border: `2px solid ${config.color}` }}
              >
                <Icon size={15} color={config.color} />
              </div>
              {!isLast && (
                <div className="w-0.5 flex-1 min-h-[32px]" style={{ background: 'var(--color-border)' }} />
              )}
            </div>

            {/* Content */}
            <div className="pb-6 flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-semibold" style={{ color: config.color }}>
                  {event.stage}
                </span>
                <span className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                  {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
              <h4 className="text-sm font-medium mt-1" style={{ color: 'var(--color-text-primary)' }}>
                {event.event}
              </h4>
              <p className="text-xs mt-0.5 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                {event.description}
              </p>
              <div className="flex items-center gap-3 mt-1.5 text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                {event.owner && <span>by {event.owner}</span>}
                {event.linkedMeetingTitle && (
                  <span style={{ color: '#14b8a6' }}>📎 {event.linkedMeetingTitle}</span>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
