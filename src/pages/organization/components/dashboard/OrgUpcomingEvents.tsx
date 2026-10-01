import React from 'react';
import { Calendar as CalendarIcon, Clock, Users, ArrowRight } from 'lucide-react';

interface EventItem {
  title: string;
  type: string;
  time: string;
}

interface OrgUpcomingEventsProps {
  data: EventItem[];
}

export default function OrgUpcomingEvents({ data }: OrgUpcomingEventsProps) {
  return (
    <div className="bg-[var(--color-bg-card)] border border-white/5 rounded-3xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <CalendarIcon size={20} className="text-[var(--color-accent-teal)]" />
          <h2 className="text-xl font-bold text-white tracking-tight">Upcoming Events</h2>
        </div>
        <button className="text-[var(--color-accent-teal)] text-sm font-medium hover:underline flex items-center gap-1">
          Full Calendar <ArrowRight size={14} />
        </button>
      </div>

      <div className="space-y-4">
        {data.map((event, idx) => (
          <div key={idx} className="bg-white/5 border border-white/5 hover:border-[var(--color-accent-teal)]/30 rounded-2xl p-4 flex items-center justify-between transition-colors group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-black/40 border border-white/10 flex flex-col items-center justify-center shrink-0">
                <span className="text-xs text-[var(--color-accent-teal)] font-bold uppercase">{event.time.includes('Oct 10') ? 'Oct' : 'Today'}</span>
                <span className="text-lg font-black text-white leading-none mt-0.5">{event.time.includes('Oct 10') ? '10' : '30'}</span>
              </div>
              <div>
                <h3 className="font-bold text-white group-hover:text-[var(--color-accent-teal)] transition-colors">{event.title}</h3>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-[var(--color-text-secondary)] font-medium">
                  <span className="flex items-center gap-1"><Clock size={12} /> {event.time.split(',')[1]?.trim() || event.time}</span>
                  <span className="flex items-center gap-1"><Users size={12} /> {event.type}</span>
                </div>
              </div>
            </div>
            <button className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[var(--color-accent-teal)] hover:text-black text-white flex items-center justify-center transition-colors">
              <ArrowRight size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
