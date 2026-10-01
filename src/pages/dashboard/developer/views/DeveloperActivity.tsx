import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Activity, Bell, GitPullRequest, MessageSquare, CheckCircle } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function DeveloperActivity() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  activityFeed, notifications  } = data;

  return (
    <div className="p-6 flex flex-col md:flex-row gap-8 animate-fadeIn max-w-7xl mx-auto w-full h-full">
      
      {/* Left: Activity Timeline */}
      <div className="md:w-2/3 flex flex-col gap-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <Activity size={18} /> My Activity Timeline
          </h2>
          <Button variant="ghost" size="sm" className="bg-[var(--color-bg-card)] border" style={{ borderColor: 'var(--color-border)' }}>Filter Activity</Button>
        </div>

        <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-6 relative" style={{ borderColor: 'var(--color-border)' }}>
          <div className="absolute left-9 top-6 bottom-6 w-px bg-[var(--color-border)]"></div>
          
          {activityFeed.map((act) => (
            <div key={act.id} className="flex items-start gap-4 relative z-10 group">
              <div className="w-6 h-6 rounded-full border-2 bg-[var(--color-bg-primary)] flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-110 transition-transform" style={{ borderColor: 'var(--color-accent-teal)' }}>
                {act.action.includes('Completed') ? <CheckCircle size={10} className="text-[var(--color-accent-teal)]" /> : 
                 act.action.includes('Review') ? <GitPullRequest size={10} className="text-[var(--color-accent-teal)]" /> : 
                 <MessageSquare size={10} className="text-[var(--color-accent-teal)]" />}
              </div>
              <div className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-primary)] flex-1" style={{ borderColor: 'var(--color-border)' }}>
                <p className="text-sm font-medium text-[var(--color-text-primary)] leading-snug">
                  You {act.action} <span className="font-bold text-[var(--color-accent-teal)] cursor-pointer hover:underline">{act.target}</span>
                </p>
                <p className="text-[10px] font-bold uppercase tracking-wider mt-2 text-[var(--color-text-muted)]">{act.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Notifications */}
      <div className="md:w-1/3 flex flex-col gap-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <Bell size={18} /> Notifications
          </h2>
          <Button variant="ghost" size="sm" className="text-xs">Mark all read</Button>
        </div>

        <div className="flex flex-col gap-3">
          {notifications.map(notif => (
            <div key={notif.id} className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)] hover:bg-[var(--color-bg-secondary)] transition-colors cursor-pointer border-l-4" 
              style={{ 
                borderTopColor: 'var(--color-border)', 
                borderRightColor: 'var(--color-border)', 
                borderBottomColor: 'var(--color-border)',
                borderLeftColor: notif.type === 'warning' ? '#f59e0b' : notif.type === 'info' ? 'var(--color-accent-teal)' : 'var(--color-accent-violet)'
              }}>
              <p className="text-sm font-medium text-[var(--color-text-primary)] mb-2 leading-snug">{notif.text}</p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">{notif.date}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
