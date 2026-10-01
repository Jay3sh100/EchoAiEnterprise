// ── ParticipantCard Component ────────────────────────────────────────────────
import { MessageSquare } from 'lucide-react';
import type { MeetingParticipant } from '../../types/meetings';

interface ParticipantCardProps {
  participant: MeetingParticipant;
  totalSpeakingTime?: number; // Sum of speaking time across all participants to compute percentage
}

export default function ParticipantCard({
  participant,
  totalSpeakingTime = 1,
}: ParticipantCardProps) {
  const speakTime = participant.speakingTime || 0;
  const pct = Math.round((speakTime / Math.max(totalSpeakingTime, 1)) * 100);

  // Helper to format speaking duration
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return mins > 0 ? `${mins}m ${remainingSecs}s` : `${remainingSecs}s`;
  };

  return (
    <div
      className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-3 transition-colors hover:bg-[var(--color-bg-card-hover)]"
      style={{
        background: 'var(--color-bg-card)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {/* Avatar circle */}
          <div className="w-8 h-8 rounded-full bg-[var(--color-accent-teal)]/10 text-[var(--color-accent-teal)] flex items-center justify-center font-bold text-xs shrink-0">
            {participant.name.charAt(0)}
          </div>
          
          <div className="min-w-0">
            <h4 className="text-xs font-semibold truncate" style={{ color: 'var(--color-text-primary)' }}>
              {participant.name}
            </h4>
            <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
              {participant.role}
            </span>
          </div>
        </div>

        {/* Joined / Left Time */}
        {(participant.joinedTime || participant.leftTime) && (
          <span className="text-[9px] px-2 py-0.5 rounded bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}>
            {participant.joinedTime} - {participant.leftTime}
          </span>
        )}
      </div>

      {/* Speaking Share Bar */}
      {speakTime > 0 && (
        <div className="flex flex-col gap-1.5 pt-1.5 border-t" style={{ borderColor: 'var(--color-border)' }}>
          <div className="flex items-center justify-between text-[10px] text-[var(--color-text-secondary)]">
            <span className="flex items-center gap-1">
              <MessageSquare size={11} style={{ color: 'var(--color-accent-teal)' }} />
              Speaking Time: <strong>{formatTime(speakTime)}</strong>
            </span>
            <span className="font-bold">{pct}% Share</span>
          </div>
          
          <div className="h-1.5 w-full rounded bg-[var(--color-bg-secondary)] overflow-hidden">
            <div
              className="h-full rounded transition-all duration-300"
              style={{
                width: `${pct}%`,
                background: 'var(--color-accent-teal)',
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
