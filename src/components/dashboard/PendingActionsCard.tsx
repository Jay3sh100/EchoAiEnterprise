import React from 'react';
import { AlertCircle, UserPlus, FolderKanban, Shield } from 'lucide-react';
import { cn } from '../../utils/helpers';

interface PendingAction {
  id: string;
  title: string;
  description: string;
  type: string;
}

interface PendingActionsCardProps {
  actions: PendingAction[];
}

export default function PendingActionsCard({ actions }: PendingActionsCardProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'user': return <UserPlus size={16} className="text-[var(--color-warning)]" />;
      case 'project': return <FolderKanban size={16} className="text-[var(--color-accent-teal)]" />;
      case 'security': return <Shield size={16} className="text-[var(--color-error)]" />;
      default: return <AlertCircle size={16} className="text-[var(--color-text-muted)]" />;
    }
  };

  return (
    <div className="w-full flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] overflow-hidden">
      <div className="flex items-center justify-between p-5 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        <h3 className="text-sm font-bold text-[var(--color-text-primary)] flex items-center gap-2">
          <AlertCircle size={16} className="text-[var(--color-warning)]" />
          Pending Actions
        </h3>
      </div>
      
      <div className="flex flex-col divide-y divide-[var(--color-border)]">
        {actions.map((action) => (
          <div key={action.id} className="flex items-start gap-3 p-4 hover:bg-[var(--color-bg-card-hover)] transition-colors cursor-pointer">
            <div className="mt-0.5 bg-[var(--color-bg-secondary)] p-1.5 rounded border border-[var(--color-border)]">
              {getIcon(action.type)}
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[var(--color-text-primary)]">{action.title}</h4>
              <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{action.description}</p>
            </div>
          </div>
        ))}
        {actions.length === 0 && (
          <div className="p-6 text-center text-sm text-[var(--color-text-muted)]">
            All caught up! No pending actions.
          </div>
        )}
      </div>
    </div>
  );
}
