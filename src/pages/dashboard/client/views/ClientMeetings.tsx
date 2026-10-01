import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Calendar, Video, FileText, ChevronRight, Clock } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function ClientMeetings() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  meetings  } = data;

  return (
    <div className="p-6 flex flex-col gap-8 animate-fadeIn max-w-[1200px] mx-auto w-full">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <Calendar size={24} className="text-blue-500" /> Meetings
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">Manage your upcoming schedules and view past meeting summaries.</p>
        </div>
        <div className="flex bg-[var(--color-bg-secondary)] rounded-lg p-1 border" style={{ borderColor: 'var(--color-border)' }}>
          <button className="px-4 py-1.5 rounded-md bg-[var(--color-bg-card)] text-xs font-bold shadow-sm text-[var(--color-text-primary)]">Upcoming</button>
          <button className="px-4 py-1.5 rounded-md text-xs font-bold text-[var(--color-text-muted)]">Completed</button>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {meetings.map(meeting => (
          <div key={meeting.id} className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col md:flex-row md:items-center justify-between gap-6" style={{ borderColor: 'var(--color-border)' }}>
            
            <div className="flex items-start gap-4 flex-1">
              <div className="w-14 h-14 rounded-xl border bg-[var(--color-bg-secondary)] flex flex-col items-center justify-center shrink-0" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] block mb-1">{meeting.date.substring(0,3)}</span>
                <span className="text-lg font-bold text-[var(--color-text-primary)] leading-none">{meeting.date.replace(/[^0-9]/g, '') || '12'}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-base font-bold text-[var(--color-text-primary)]">{meeting.title}</h3>
                  <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${meeting.status === 'Upcoming' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'}`}>
                    {meeting.status}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs text-[var(--color-text-secondary)] mb-3">
                  <span className="flex items-center gap-1.5"><Clock size={12} /> {meeting.date} at {meeting.time}</span>
                  <span className="flex items-center gap-1.5">Organizer: {meeting.organizer}</span>
                </div>
                <p className="text-sm text-[var(--color-text-primary)]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] block mb-1">Agenda</span>
                  {meeting.agenda}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 shrink-0 md:w-48 w-full">
              {meeting.status === 'Upcoming' ? (
                <Button variant="primary" className="w-full bg-blue-500 hover:bg-blue-600 border-none flex items-center justify-center gap-2 text-white">
                  <Video size={16} /> Join Call
                </Button>
              ) : (
                <Button variant="ghost" className="w-full border bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] flex items-center justify-center gap-2" style={{ borderColor: 'var(--color-border)' }}>
                  <FileText size={16} /> View MOM
                </Button>
              )}
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
