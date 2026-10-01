// ── MeetingCard Component ────────────────────────────────────────────────────
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MoreVertical,
  ExternalLink,
  Trash2,
  Copy,
  Download,
  Calendar,
  Clock,
  User,
  Users,
  Laptop,
} from 'lucide-react';
import type { Meeting } from '../../types/meetings';
import {
  MeetingStatusBadge,
  RecordingStatusBadge,
  TranscriptStatusBadge,
  AiStatusBadge,
} from './StatusBadges';

interface MeetingCardProps {
  meeting: Meeting;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
}

export default function MeetingCard({ meeting, onDelete, onDuplicate }: MeetingCardProps) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleClose = () => setMenuOpen(false);
    window.addEventListener('click', handleClose);
    return () => window.removeEventListener('click', handleClose);
  }, []);

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (meeting.recordingInfo) {
      alert(`Downloading recording: ${meeting.recordingInfo.fileName}`);
    } else {
      alert('Recording file is missing or unavailable.');
    }
  };

  return (
    <div
      id={`meeting-card-${meeting.id}`}
      className="relative rounded-[var(--radius-lg)] border p-5 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl group"
      style={{
        background: 'var(--color-bg-card)',
        borderColor: 'var(--color-border)',
      }}
    >
      {/* Decorative background glow */}
      <div
        className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-[0.03] blur-xl transition-all duration-300 group-hover:opacity-[0.06]"
        style={{ background: 'var(--color-accent-teal)' }}
        aria-hidden="true"
      />

      {/* Header Row */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <h3
              onClick={() => navigate(`/projects/${meeting.projectId}/meetings/${meeting.id}`)}
              className="text-sm font-bold tracking-tight hover:underline cursor-pointer truncate"
              style={{ color: 'var(--color-text-primary)' }}
            >
              {meeting.title}
            </h3>
            <span
              className="text-[9px] font-semibold px-1.5 py-0.2 rounded uppercase tracking-wider"
              style={{ background: 'var(--color-bg-secondary)', color: 'var(--color-text-secondary)', border: '1px solid var(--color-border)' }}
            >
              {meeting.meetingType}
            </span>
          </div>

          <p className="text-[10px] mt-1" style={{ color: 'var(--color-text-muted)' }}>
            Platform: <strong style={{ color: 'var(--color-text-secondary)' }}>{meeting.platform}</strong>
          </p>
        </div>

        {/* Dropdown Options */}
        <div className="relative">
          <button
            type="button"
            className="p-1 rounded transition-colors hover:bg-[var(--color-bg-card-hover)] cursor-pointer"
            style={{ color: 'var(--color-text-muted)' }}
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen(!menuOpen);
            }}
            aria-label="Actions"
          >
            <MoreVertical size={16} />
          </button>

          {menuOpen && (
            <div
              className="absolute right-0 top-7 z-30 w-38 rounded-[var(--radius-sm)] border py-1.5 shadow-xl animate-fadeIn text-left"
              style={{
                background: 'var(--color-bg-card)',
                borderColor: 'var(--color-border)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold transition-colors hover:bg-[var(--color-bg-card-hover)]"
                style={{ color: 'var(--color-text-primary)' }}
                onClick={() => {
                  navigate(`/projects/${meeting.projectId}/meetings/${meeting.id}`);
                  setMenuOpen(false);
                }}
              >
                <Laptop size={12} />
                Open Details
              </button>

              <button
                type="button"
                className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold transition-colors hover:bg-[var(--color-bg-card-hover)]"
                style={{ color: 'var(--color-text-primary)' }}
                onClick={() => {
                  onDuplicate(meeting.id);
                  setMenuOpen(false);
                }}
              >
                <Copy size={12} />
                Duplicate
              </button>

              {meeting.recordingStatus === 'Available' && (
                <button
                  type="button"
                  className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold transition-colors hover:bg-[var(--color-bg-card-hover)]"
                  style={{ color: 'var(--color-text-primary)' }}
                  onClick={handleDownload}
                >
                  <Download size={12} />
                  Download Audio
                </button>
              )}

              <div className="h-px my-1" style={{ background: 'var(--color-border)' }} />

              <button
                type="button"
                className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold transition-colors hover:bg-[var(--color-bg-card-hover)]"
                style={{ color: 'var(--color-error)' }}
                onClick={() => {
                  onDelete(meeting.id);
                  setMenuOpen(false);
                }}
              >
                <Trash2 size={12} />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Overview Indicators */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <MeetingStatusBadge status={meeting.status} />
          <RecordingStatusBadge status={meeting.recordingStatus} />
        </div>
        <p className="text-xs leading-normal line-clamp-2" style={{ color: 'var(--color-text-muted)' }}>
          {meeting.description || 'No description provided.'}
        </p>
      </div>

      {/* Date, Time & Organizer Grid */}
      <div className="grid grid-cols-2 gap-2 text-[10px] p-2.5 rounded bg-[var(--color-bg-secondary)] border border-[var(--color-border)]">
        <div>
          <span style={{ color: 'var(--color-text-muted)' }}>Date & Time:</span>
          <p className="font-semibold flex items-center gap-1 mt-0.5" style={{ color: 'var(--color-text-primary)' }}>
            <Calendar size={10} />
            {new Date(meeting.date).toLocaleDateString()} @ {meeting.time}
          </p>
        </div>
        <div>
          <span style={{ color: 'var(--color-text-muted)' }}>Organizer:</span>
          <p className="font-semibold truncate flex items-center gap-1 mt-0.5" style={{ color: 'var(--color-text-primary)' }}>
            <User size={10} />
            {meeting.owner}
          </p>
        </div>
        <div className="col-span-2 mt-1.5 border-t pt-1.5 flex items-center justify-between">
          <span className="flex items-center gap-1" style={{ color: 'var(--color-text-muted)' }}>
            <Clock size={10} />
            Duration: <strong>{meeting.actualDuration || meeting.expectedDuration} mins</strong>
          </span>
          <span className="flex items-center gap-1" style={{ color: 'var(--color-text-muted)' }}>
            <Users size={10} />
            <strong>{meeting.participantsCount}</strong> Participants
          </span>
        </div>
      </div>

      {/* AI Processing badges status bar */}
      <div className="flex gap-2 flex-wrap">
        <TranscriptStatusBadge status={meeting.transcriptStatus} />
        <AiStatusBadge status={meeting.aiStatus} />
      </div>

      {/* Footer link to Recording or Transcript */}
      <div className="pt-3 border-t flex items-center justify-between" style={{ borderColor: 'var(--color-border)' }}>
        <button
          type="button"
          onClick={() => navigate(`/projects/${meeting.projectId}/meetings/${meeting.id}/transcript`)}
          className="text-[10px] font-bold text-[var(--color-accent-teal)] hover:underline cursor-pointer flex items-center gap-1"
        >
          View Transcript
          <ExternalLink size={8} />
        </button>

        <button
          type="button"
          onClick={() => navigate(`/projects/${meeting.projectId}/meetings/${meeting.id}`)}
          className="text-xs font-bold transition-colors hover:text-[var(--color-accent-teal)] cursor-pointer"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          Details &rarr;
        </button>
      </div>
    </div>
  );
}
