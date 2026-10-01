// ── StatusBadges Component ───────────────────────────────────────────────────
import { Clock, PlayCircle, XCircle, CheckCircle2, AlertTriangle, Cpu } from 'lucide-react';
import type {
  MeetingStatus,
  RecordingStatus,
  TranscriptStatus,
  AiStatus,
} from '../../types/meetings';

// Meeting Status Badge
export function MeetingStatusBadge({ status }: { status: MeetingStatus }) {
  const styles = {
    Upcoming: { bg: '#3B82F6/10', text: '#3B82F6', border: '#3B82F6/20', icon: <Clock size={10} /> },
    Completed: { bg: 'var(--color-success)/10', text: 'var(--color-success)', border: 'var(--color-success)/20', icon: <CheckCircle2 size={10} /> },
    Cancelled: { bg: 'var(--color-error)/10', text: 'var(--color-error)', border: 'var(--color-error)/20', icon: <XCircle size={10} /> },
  }[status] || { bg: 'var(--color-bg-secondary)', text: 'var(--color-text-muted)', border: 'var(--color-border)', icon: <Clock size={10} /> };

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold border"
      style={{ background: styles.bg.replace('/10', '1a'), color: styles.text, borderColor: styles.border.replace('/20', '33') }}
    >
      {styles.icon}
      {status}
    </span>
  );
}

// Recording Status Badge
export function RecordingStatusBadge({ status }: { status: RecordingStatus }) {
  const styles = {
    Available: { bg: 'var(--color-accent-teal)/10', text: 'var(--color-accent-teal)', border: 'var(--color-accent-teal)/20', icon: <PlayCircle size={10} /> },
    Recording: { bg: 'var(--color-error)/10', text: 'var(--color-error)', border: 'var(--color-error)/20', icon: <span className="w-1.5 h-1.5 rounded-full bg-current animate-ping shrink-0" /> },
    Missing: { bg: 'var(--color-bg-secondary)', text: 'var(--color-text-muted)', border: 'var(--color-border)', icon: <AlertTriangle size={10} /> },
  }[status] || { bg: 'var(--color-bg-secondary)', text: 'var(--color-text-muted)', border: 'var(--color-border)', icon: <AlertTriangle size={10} /> };

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold border"
      style={{ background: styles.bg.replace('/10', '1a'), color: styles.text, borderColor: styles.border.replace('/20', '33') }}
    >
      {styles.icon}
      Recording: {status}
    </span>
  );
}

// Transcript Status Badge
export function TranscriptStatusBadge({ status }: { status: TranscriptStatus }) {
  const styles = {
    Available: { bg: 'var(--color-accent-violet)/10', text: 'var(--color-accent-violet)', border: 'var(--color-accent-violet)/20', icon: <CheckCircle2 size={10} /> },
    Processing: { bg: '#F59E0B/10', text: '#F59E0B', border: '#F59E0B/20', icon: <span className="w-1.5 h-1.5 rounded-full border border-current border-t-transparent animate-spin shrink-0" /> },
    Missing: { bg: 'var(--color-bg-secondary)', text: 'var(--color-text-muted)', border: 'var(--color-border)', icon: <AlertTriangle size={10} /> },
  }[status] || { bg: 'var(--color-bg-secondary)', text: 'var(--color-text-muted)', border: 'var(--color-border)', icon: <AlertTriangle size={10} /> };

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold border"
      style={{ background: styles.bg.replace('/10', '1a'), color: styles.text, borderColor: styles.border.replace('/20', '33') }}
    >
      {styles.icon}
      Transcript: {status}
    </span>
  );
}

// AI Status Badge
export function AiStatusBadge({ status }: { status: AiStatus }) {
  const styles = {
    Completed: { bg: 'var(--color-accent-teal)/10', text: 'var(--color-accent-teal)', border: 'var(--color-accent-teal)/20', icon: <Cpu size={10} /> },
    Processing: { bg: '#F59E0B/10', text: '#F59E0B', border: '#F59E0B/20', icon: <span className="w-1.5 h-1.5 rounded-full border border-current border-t-transparent animate-spin shrink-0" /> },
    Pending: { bg: 'var(--color-bg-secondary)', text: 'var(--color-text-muted)', border: 'var(--color-border)', icon: <Clock size={10} /> },
  }[status] || { bg: 'var(--color-bg-secondary)', text: 'var(--color-text-muted)', border: 'var(--color-border)', icon: <Clock size={10} /> };

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold border"
      style={{ background: styles.bg.replace('/10', '1a'), color: styles.text, borderColor: styles.border.replace('/20', '33') }}
    >
      {styles.icon}
      AI: {status}
    </span>
  );
}
