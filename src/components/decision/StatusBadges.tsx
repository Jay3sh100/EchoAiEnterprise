// ── StatusBadges Components — Decision Intelligence ──────────────────────────
import {
  AlertTriangle,
  AlertCircle,
  HelpCircle,
  FileCheck2,
  Users,
  Settings,
  Bot,
  Video,
  FileText,
  RefreshCw,
  Clock,
  Sparkles,
} from 'lucide-react';
import type {
  DecisionPriority,
  DecisionStatus,
  DecisionType,
  DecisionSource,
} from '../../types/decisions';

// ── PRIORITY BADGE ──
export function DecisionPriorityBadge({ priority }: { priority: DecisionPriority }) {
  let bg = 'var(--color-bg-secondary)';
  let color = 'var(--color-text-secondary)';
  let borderColor = 'var(--color-border)';
  let icon = <HelpCircle size={10} />;

  if (priority === 'Critical') {
    bg = 'rgba(239, 68, 68, 0.08)';
    color = 'var(--color-error)';
    borderColor = 'var(--color-error)';
    icon = <AlertTriangle size={10} />;
  } else if (priority === 'High') {
    bg = 'rgba(245, 158, 11, 0.08)';
    color = '#F59E0B';
    borderColor = '#F59E0B';
    icon = <AlertCircle size={10} />;
  } else if (priority === 'Medium') {
    bg = 'rgba(59, 130, 246, 0.08)';
    color = '#3B82F6';
    borderColor = '#3B82F6';
    icon = <Sparkles size={10} />;
  } else if (priority === 'Low') {
    bg = 'rgba(16, 185, 129, 0.08)';
    color = 'var(--color-success)';
    borderColor = 'var(--color-success)';
    icon = <Clock size={10} />;
  }

  return (
    <span
      className="inline-flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider whitespace-nowrap"
      style={{ background: bg, color, borderColor }}
    >
      {icon}
      {priority}
    </span>
  );
}

// ── STATUS BADGE ──
export function DecisionStatusBadge({ status }: { status: DecisionStatus }) {
  let bg = 'var(--color-bg-secondary)';
  let color = 'var(--color-text-secondary)';
  let borderColor = 'var(--color-border)';

  if (status === 'Approved' || status === 'Implemented') {
    bg = 'rgba(16, 185, 129, 0.05)';
    color = 'var(--color-success)';
    borderColor = 'var(--color-success)/20'.replace('/20', '33');
  } else if (status === 'Rejected') {
    bg = 'rgba(239, 68, 68, 0.05)';
    color = 'var(--color-error)';
    borderColor = 'var(--color-error)/20'.replace('/20', '33');
  } else if (status === 'Draft') {
    bg = 'rgba(245, 158, 11, 0.05)';
    color = '#F59E0B';
    borderColor = '#F59E0B/20'.replace('/20', '33');
  } else if (status === 'Archived') {
    bg = 'rgba(156, 163, 175, 0.05)';
    color = '#9CA3AF';
    borderColor = '#9CA3AF/20'.replace('/20', '33');
  }

  return (
    <span
      className="inline-flex items-center text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase tracking-wider whitespace-nowrap"
      style={{ background: bg, color, borderColor }}
    >
      {status}
    </span>
  );
}

// ── DECISION TYPE TAG ──
export function DecisionTypeTag({ type }: { type: DecisionType }) {
  let bg = 'var(--color-bg-secondary)';
  let color = 'var(--color-text-secondary)';
  let borderColor = 'var(--color-border)';
  let icon = <Settings size={10} />;

  if (type === 'Business') {
    bg = 'rgba(16, 185, 129, 0.05)';
    color = 'var(--color-success)';
    borderColor = 'var(--color-success)/20'.replace('/20', '33');
    icon = <FileText size={10} />;
  } else if (type === 'Technical' || type === 'Architecture') {
    bg = 'rgba(59, 130, 246, 0.05)';
    color = '#3B82F6';
    borderColor = '#3B82F6/20'.replace('/20', '33');
    icon = <FileCheck2 size={10} />;
  } else if (type === 'Security' || type === 'Infrastructure') {
    bg = 'rgba(139, 92, 246, 0.05)';
    color = 'var(--color-accent-violet)';
    borderColor = 'var(--color-accent-violet)/20'.replace('/20', '33');
    icon = <RefreshCw size={10} />;
  } else if (type === 'Compliance' || type === 'Budget') {
    bg = 'rgba(239, 68, 68, 0.05)';
    color = 'var(--color-error)';
    borderColor = 'var(--color-error)/20'.replace('/20', '33');
    icon = <AlertCircle size={10} />;
  }

  return (
    <span
      className="inline-flex items-center gap-1 text-[9px] font-semibold px-2 py-0.5 rounded border whitespace-nowrap"
      style={{ background: bg, color, borderColor }}
    >
      {icon}
      {type}
    </span>
  );
}

// ── SOURCE BADGE ──
export function DecisionSourceBadge({ source }: { source: DecisionSource }) {
  let icon = <Users size={10} />;
  if (source === 'AI Suggested') icon = <Bot size={10} className="text-[var(--color-accent-teal)]" />;
  else if (source === 'Meeting') icon = <Video size={10} className="text-[#F59E0B]" />;
  else if (source === 'Document') icon = <FileText size={10} className="text-[#3B82F6]" />;

  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--color-text-secondary)] whitespace-nowrap">
      {icon}
      {source}
    </span>
  );
}
