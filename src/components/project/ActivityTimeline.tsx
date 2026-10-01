// ── ActivityTimeline Component ───────────────────────────────────────────────
import { Video, FileText, CheckCircle2, Play, AlertTriangle, HelpCircle } from 'lucide-react';
import type { ProjectActivity } from '../../types/projects';

interface ActivityTimelineProps {
  activities: ProjectActivity[];
}

const ICON_MAP = {
  meeting: <Video size={12} />,
  document: <FileText size={12} />,
  requirement: <CheckCircle2 size={12} />,
  sprint: <Play size={12} />,
  risk: <AlertTriangle size={12} />,
  decision: <HelpCircle size={12} />,
};

const COLOR_MAP = {
  meeting: '#EF4444', // Red
  document: '#3B82F6', // Blue
  requirement: 'var(--color-success)', // Green
  sprint: 'var(--color-accent-teal)', // Teal
  risk: 'var(--color-warning)', // Yellow
  decision: 'var(--color-accent-violet)', // Violet
};

export default function ActivityTimeline({ activities }: ActivityTimelineProps) {
  if (!activities || activities.length === 0) {
    return (
      <div className="text-center py-6 text-xs" style={{ color: 'var(--color-text-muted)' }}>
        No recent activities logged for this project.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 relative pl-4 border-l" style={{ borderColor: 'var(--color-border)' }}>
      {activities.map((act) => {
        const icon = ICON_MAP[act.type] || <FileText size={12} />;
        const color = COLOR_MAP[act.type] || 'var(--color-text-muted)';

        return (
          <div key={act.id} className="relative flex flex-col gap-1">
            {/* Timeline bullet dot */}
            <div
              className="absolute -left-[22px] top-1 w-3.5 h-3.5 rounded-full flex items-center justify-center border"
              style={{
                background: 'var(--color-bg-card)',
                borderColor: color,
                color,
              }}
            >
              {icon}
            </div>

            <p className="text-xs font-semibold leading-snug" style={{ color: 'var(--color-text-primary)' }}>
              {act.message}
            </p>
            <span className="text-[9px]" style={{ color: 'var(--color-text-muted)' }}>
              {act.timestamp}
            </span>
          </div>
        );
      })}
    </div>
  );
}
