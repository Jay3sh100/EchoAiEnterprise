import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Bell, CheckSquare, FileText, Calendar, CheckCircle2, MoreHorizontal, Trash2 } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function ClientNotifications() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  notifications  } = data;

  const getIcon = (type: string) => {
    switch(type) {
      case 'Meeting': return <Calendar size={16} className="text-blue-500" />;
      case 'Approval': return <CheckSquare size={16} className="text-amber-500" />;
      case 'Document': return <FileText size={16} className="text-[var(--color-accent-violet)]" />;
      default: return <Bell size={16} className="text-[var(--color-text-muted)]" />;
    }
  };

  return (
    <div className="p-6 flex flex-col gap-8 animate-fadeIn max-w-[800px] mx-auto w-full">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <Bell size={24} className="text-[var(--color-text-secondary)]" /> Notifications
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">Stay updated on your project's latest activities.</p>
        </div>
        <Button variant="ghost" className="bg-[var(--color-bg-secondary)] border text-[var(--color-text-primary)] flex items-center gap-2" style={{ borderColor: 'var(--color-border)' }}>
          <CheckCircle2 size={14} /> Mark all as read
        </Button>
      </div>

      <div className="flex flex-col gap-2">
        {notifications.map(notif => (
          <div key={notif.id} className="p-4 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex items-start gap-4 group hover:bg-[var(--color-bg-secondary)] transition-colors" style={{ borderColor: 'var(--color-border)' }}>
            <div className="w-10 h-10 rounded-full bg-[var(--color-bg-primary)] border flex items-center justify-center shrink-0" style={{ borderColor: 'var(--color-border)' }}>
              {getIcon(notif.type)}
            </div>
            <div className="flex-1 pt-0.5">
              <h3 className="text-sm font-bold text-[var(--color-text-primary)]">{notif.title}</h3>
              <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">{notif.text}</p>
              <span className="text-[10px] text-[var(--color-text-muted)] mt-2 block">Just now</span>
            </div>
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-2 text-[var(--color-text-muted)] hover:text-emerald-500 transition-colors rounded hover:bg-[var(--color-bg-primary)]">
                <CheckCircle2 size={14} />
              </button>
              <button className="p-2 text-[var(--color-text-muted)] hover:text-rose-500 transition-colors rounded hover:bg-[var(--color-bg-primary)]">
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
