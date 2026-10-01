// ── MeetingTimeline Component ────────────────────────────────────────────────
import { PlayCircle, Users, CheckCircle, Info } from 'lucide-react';
import type { MeetingTimelineItem } from '../../types/meetings';

interface MeetingTimelineProps {
  timeline: MeetingTimelineItem[];
}

const ICON_MAP = {
  start: <PlayCircle size={12} />,
  speaker_change: <Users size={12} />,
  discussion: <Info size={12} />,
  end: <CheckCircle size={12} />,
};

const COLOR_MAP = {
  start: 'var(--color-success)',
  speaker_change: 'var(--color-accent-violet)',
  discussion: 'var(--color-accent-teal)',
  end: 'var(--color-error)',
};

export default function MeetingTimeline({ timeline }: MeetingTimelineProps) {
  if (!timeline || timeline.length === 0) {
    return (
      <div className="text-center py-8 text-xs" style={{ color: 'var(--color-text-muted)' }}>
        No timeline events generated for this meeting.
      </div>
    );
  }

  return (
    <div className="relative pl-6 border-l flex flex-col gap-6" style={{ borderColor: 'var(--color-border)' }}>
      {timeline.map((item) => {
        const icon = ICON_MAP[item.type] || <Info size={12} />;
        const color = COLOR_MAP[item.type] || 'var(--color-text-muted)';

        return (
          <div key={item.id} className="relative flex flex-col gap-1">
            {/* Dot Bullet */}
            <div
              className="absolute -left-[33px] top-0.5 w-4 h-4 rounded-full flex items-center justify-center border"
              style={{
                background: 'var(--color-bg-card)',
                borderColor: color,
                color,
              }}
            >
              {icon}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold px-1.5 py-0.2 bg-[var(--color-bg-secondary)] border rounded" style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}>
                {item.timestamp}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color }}>
                {item.type.replace('_', ' ')}
              </span>
            </div>

            <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
              {item.message}
            </p>
          </div>
        );
      })}
    </div>
  );
}
