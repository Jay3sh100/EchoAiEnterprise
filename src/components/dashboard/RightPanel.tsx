import React from 'react';
import { Calendar, Clock, Bell } from 'lucide-react';
import { cn } from '../../utils/helpers';

interface Meeting {
  id: string;
  title: string;
  time: string;
  attendees: number;
}

interface Deadline {
  id: string;
  title: string;
  due: string;
}

interface Notification {
  id: string;
  text: string;
  time: string;
}

interface RightPanelProps {
  upcomingMeetings: Meeting[];
  deadlines: Deadline[];
  notifications: Notification[];
}

export default function RightPanel({ upcomingMeetings, deadlines, notifications }: RightPanelProps) {
  return (
    <aside className="w-full xl:w-80 flex flex-col gap-6 shrink-0 h-full overflow-y-auto">
      {/* Upcoming Meetings */}
      <div className="flex flex-col gap-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)] flex items-center gap-2">
          <Calendar size={14} />
          Upcoming Meetings
        </h3>
        <div className="flex flex-col gap-3">
          {upcomingMeetings.map(mtg => (
            <div key={mtg.id} className="p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-card)] hover:border-[var(--color-accent-teal)]/50 transition-colors cursor-pointer">
              <h4 className="text-sm font-semibold text-[var(--color-text-primary)] truncate">{mtg.title}</h4>
              <div className="flex items-center justify-between mt-2 text-[11px] text-[var(--color-text-muted)]">
                <span className="font-mono flex items-center gap-1"><Clock size={12}/> {mtg.time}</span>
                <span>{mtg.attendees} attendees</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="h-px bg-[var(--color-border)] w-full" />

      {/* Today's Deadlines */}
      <div className="flex flex-col gap-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)] flex items-center gap-2">
          <Clock size={14} />
          Today's Deadlines
        </h3>
        <div className="flex flex-col gap-3">
          {deadlines.map(dl => (
            <div key={dl.id} className="flex items-start gap-3 p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-card)]">
              <div className="w-2 h-2 mt-1.5 rounded-full bg-[var(--color-error)] shrink-0" />
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-[var(--color-text-primary)] truncate">{dl.title}</h4>
                <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">Due: {dl.due}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="h-px bg-[var(--color-border)] w-full" />

      {/* Notifications */}
      <div className="flex flex-col gap-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)] flex items-center gap-2">
          <Bell size={14} />
          Notifications
        </h3>
        <div className="flex flex-col gap-4">
          {notifications.map(notif => (
            <div key={notif.id} className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-[var(--color-bg-secondary)] border border-[var(--color-border)] flex items-center justify-center shrink-0">
                <Bell size={10} className="text-[var(--color-text-muted)]" />
              </div>
              <div>
                <p className="text-xs text-[var(--color-text-secondary)] leading-snug">{notif.text}</p>
                <p className="text-[10px] text-[var(--color-text-muted)] mt-1">{notif.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
