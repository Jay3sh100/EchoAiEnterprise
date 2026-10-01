// ── Health Timeline Widget ─────────────────────────────────────────────────────
import { TrendingUp, TrendingDown } from 'lucide-react';
import type { HealthEvent } from '../../types/health';

interface HealthTimelineWidgetProps {
  events: HealthEvent[];
  compact?: boolean;
}

function gradeColor(score: number) {
  if (score >= 85) return '#22c55e';
  if (score >= 70) return '#14b8a6';
  if (score >= 50) return '#f59e0b';
  return '#ef4444';
}

const CATEGORY_COLORS: Record<string, string> = {
  Dependencies: '#f97316',
  Stakeholder:  '#22c55e',
  Risks:        '#ef4444',
  Resources:    '#14b8a6',
  Quality:      '#6366f1',
  Sprint:       '#8b5cf6',
  Requirements: '#f59e0b',
};

export default function HealthTimelineWidget({ events, compact = false }: HealthTimelineWidgetProps) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div
        className="absolute left-[18px] top-4 bottom-4 w-px"
        style={{ background: 'rgba(255,255,255,0.06)' }}
      />
      <div className="space-y-4">
        {events.map((event, i) => {
          const color = gradeColor(event.score);
          const categoryColor = CATEGORY_COLORS[event.category] || '#6b7280';
          return (
            <div key={event.id} className="relative flex items-start gap-4 pl-10">
              {/* Score dot */}
              <div
                className="absolute left-0 top-1 w-9 h-9 rounded-full flex items-center justify-center text-xs font-black border-2 z-10"
                style={{
                  background: 'var(--color-bg-secondary)',
                  borderColor: color,
                  color: color,
                }}
              >
                {event.score}
              </div>

              {/* Content card */}
              <div
                className="flex-1 rounded-lg p-3 border"
                style={{
                  background: 'var(--color-bg-secondary)',
                  borderColor: 'rgba(255,255,255,0.06)',
                }}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    {event.delta >= 0 ? (
                      <TrendingUp size={13} color="#22c55e" />
                    ) : (
                      <TrendingDown size={13} color="#ef4444" />
                    )}
                    <span
                      className="text-xs font-bold"
                      style={{ color: event.delta >= 0 ? '#22c55e' : '#ef4444' }}
                    >
                      {event.delta >= 0 ? '+' : ''}{event.delta} pts
                    </span>
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded-full"
                      style={{ background: `${categoryColor}20`, color: categoryColor }}
                    >
                      {event.category}
                    </span>
                  </div>
                  <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                </div>
                <p className="text-xs mt-1.5 font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                  {event.reason}
                </p>
                {!compact && (
                  <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                    {event.aiExplanation}
                  </p>
                )}
                {(event.linkedMeetingTitle || event.linkedRequirementId || event.linkedDecisionId) && (
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {event.linkedMeetingTitle && (
                      <span className="text-[11px] px-1.5 py-0.5 rounded font-medium" style={{ background: '#14b8a615', color: '#14b8a6' }}>
                        📹 {event.linkedMeetingTitle}
                      </span>
                    )}
                    {event.linkedRequirementId && (
                      <span className="text-[11px] px-1.5 py-0.5 rounded font-medium" style={{ background: '#6366f115', color: '#6366f1' }}>
                        📋 {event.linkedRequirementId}
                      </span>
                    )}
                    {event.linkedDecisionId && (
                      <span className="text-[11px] px-1.5 py-0.5 rounded font-medium" style={{ background: '#8b5cf615', color: '#8b5cf6' }}>
                        ⚖️ {event.linkedDecisionId}
                      </span>
                    )}
                  </div>
                )}
              </div>
              {i < events.length - 1 && <div className="sr-only">spacer</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
