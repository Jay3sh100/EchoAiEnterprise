// ── Document Status Badges ───────────────────────────────────────────────────
import { FileText, Hourglass, CheckCircle2, Globe, Archive } from 'lucide-react';
import type { DocumentStatus, DocumentType } from '../../types/documents';

interface StatusBadgeProps {
  status: DocumentStatus;
}

export function DocumentStatusBadge({ status }: StatusBadgeProps) {
  const styles = {
    Draft: {
      bg: 'var(--color-bg-secondary)',
      border: 'var(--color-border)',
      color: 'var(--color-text-muted)',
      icon: <FileText size={10} />,
    },
    'Under Review': {
      bg: 'rgba(59, 130, 246, 0.1)',
      border: 'rgba(59, 130, 246, 0.3)',
      color: '#3B82F6',
      icon: <Hourglass size={10} className="animate-pulse" />,
    },
    Approved: {
      bg: 'rgba(16, 185, 129, 0.1)',
      border: 'rgba(16, 185, 129, 0.3)',
      color: 'var(--color-success)',
      icon: <CheckCircle2 size={10} />,
    },
    Published: {
      bg: 'rgba(139, 92, 246, 0.1)',
      border: 'rgba(139, 92, 246, 0.3)',
      color: 'var(--color-accent-violet)',
      icon: <Globe size={10} />,
    },
    Archived: {
      bg: 'var(--color-bg-secondary)',
      border: 'var(--color-border)',
      color: 'var(--color-text-muted)',
      icon: <Archive size={10} />,
    },
  }[status] || {
    bg: 'var(--color-bg-secondary)',
    border: 'var(--color-border)',
    color: 'var(--color-text-primary)',
    icon: <FileText size={10} />,
  };

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider rounded border"
      style={{
        background: styles.bg,
        borderColor: styles.border,
        color: styles.color,
      }}
    >
      {styles.icon}
      {status}
    </span>
  );
}

interface TypeTagProps {
  type: DocumentType;
}

export function DocumentTypeTag({ type }: TypeTagProps) {
  return (
    <span
      className="inline-flex items-center px-1.5 py-0.2 text-[9px] font-bold uppercase tracking-wider rounded border bg-[var(--color-bg-secondary)]"
      style={{
        borderColor: 'var(--color-border)',
        color: 'var(--color-text-secondary)',
      }}
    >
      {type}
    </span>
  );
}
