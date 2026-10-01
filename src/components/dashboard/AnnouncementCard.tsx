import React from 'react';
import { Megaphone } from 'lucide-react';
import { cn } from '../../utils/helpers';

interface Announcement {
  id: string;
  title: string;
  date: string;
  type: string;
}

interface AnnouncementCardProps {
  announcements: Announcement[];
}

export default function AnnouncementCard({ announcements }: AnnouncementCardProps) {
  return (
    <div className="w-full flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] overflow-hidden">
      <div className="flex items-center justify-between p-5 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        <h3 className="text-sm font-bold text-[var(--color-text-primary)] flex items-center gap-2">
          <Megaphone size={16} className="text-[var(--color-accent-violet)]" />
          Announcements
        </h3>
      </div>
      
      <div className="flex flex-col p-4 gap-4">
        {announcements.map((announcement) => (
          <div key={announcement.id} className="group cursor-pointer">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-accent-teal)] bg-[var(--color-accent-teal)]/10 px-1.5 py-0.5 rounded">
                {announcement.type}
              </span>
              <span className="text-[10px] text-[var(--color-text-muted)]">{announcement.date}</span>
            </div>
            <h4 className="text-sm font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-teal)] transition-colors">
              {announcement.title}
            </h4>
          </div>
        ))}
      </div>
    </div>
  );
}
