import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Map, CheckCircle2, Bell } from 'lucide-react';

export default function PMRightSidebarInfo() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  rightSidebar, notifications  } = data;

  return (
    <div className="p-5 border-t flex flex-col gap-6" style={{ borderColor: 'var(--color-border)' }}>
      <div>
        <h3 className="text-[10px] font-bold uppercase tracking-wider mb-3 text-[var(--color-text-secondary)]">Pinned Features</h3>
        <div className="flex flex-col gap-2">
          {rightSidebar.pinnedFeatures.map((f: string, i: number) => (
            <div key={i} className="flex items-center gap-2 text-xs font-medium text-[var(--color-text-primary)] hover:text-[var(--color-accent-teal)] cursor-pointer transition-colors p-2 rounded bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
              <Map size={12} className="text-[var(--color-accent-teal)]" />
              <span className="truncate">{f}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-[10px] font-bold uppercase tracking-wider mb-3 text-[var(--color-text-secondary)]">Today's Tasks</h3>
        <div className="flex flex-col gap-2">
          {rightSidebar.todayTasks.map((t: string, i: number) => (
            <div key={i} className="flex items-start gap-2 p-2 rounded bg-[var(--color-bg-primary)] border" style={{ borderColor: 'var(--color-border)' }}>
              <CheckCircle2 size={12} className="text-[var(--color-text-muted)] shrink-0 mt-0.5" />
              <span className="text-xs font-medium text-[var(--color-text-primary)]">{t}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Notifications */}
      <div>
        <h3 className="text-[10px] font-bold uppercase tracking-wider mb-3 text-[var(--color-text-secondary)] flex items-center gap-2">
          <Bell size={14} /> Notifications
        </h3>
        <div className="flex flex-col gap-3">
          {notifications.map((notif: any, i: number) => (
            <div key={i} className="flex gap-2">
              <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: notif.type === 'error' ? 'var(--color-error)' : notif.type === 'warning' ? '#f59e0b' : 'var(--color-accent-teal)' }}></div>
              <div>
                <p className="text-xs font-medium text-[var(--color-text-primary)] leading-tight">{notif.text}</p>
                <p className="text-[10px] text-[var(--color-text-muted)] mt-1">{notif.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
