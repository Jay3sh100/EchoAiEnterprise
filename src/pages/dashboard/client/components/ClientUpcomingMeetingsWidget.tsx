import React from 'react';
import { Calendar } from 'lucide-react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import Button from '../../../../components/ui/Button';

export default function ClientUpcomingMeetingsWidget() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  meetings  } = data;

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
        <Calendar size={18} className="text-blue-500" /> Upcoming Meetings
      </h2>
      <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4" style={{ borderColor: 'var(--color-border)' }}>
        {meetings.filter((m: any) => m.status === 'Upcoming').map((meeting: any) => (
          <div key={meeting.id} className="flex flex-col gap-3">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-sm font-bold text-[var(--color-text-primary)]">{meeting.title}</h3>
                <p className="text-[10px] text-[var(--color-text-secondary)] mt-0.5">Organizer: {meeting.organizer}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2 rounded bg-[var(--color-bg-secondary)] border text-center" style={{ borderColor: 'var(--color-border)' }}>
                <span className="block text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-0.5">Date</span>
                <span className="text-xs font-bold text-[var(--color-text-primary)]">{meeting.date}</span>
              </div>
              <div className="p-2 rounded bg-[var(--color-bg-secondary)] border text-center" style={{ borderColor: 'var(--color-border)' }}>
                <span className="block text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-0.5">Time</span>
                <span className="text-xs font-bold text-[var(--color-text-primary)]">{meeting.time}</span>
              </div>
            </div>
            <Button variant="primary" size="sm" className="w-full bg-blue-500 hover:bg-blue-600 border-none text-white text-xs">Join Meeting</Button>
          </div>
        ))}
      </div>
    </div>
  );
}
