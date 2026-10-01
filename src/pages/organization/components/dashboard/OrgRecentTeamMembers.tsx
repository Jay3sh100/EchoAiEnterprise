import React from 'react';
import { Users, Mail } from 'lucide-react';

interface Member {
  name: string;
  role: string;
  dept: string;
  projects: number;
  lastActive: string;
  avatar: string;
}

interface OrgRecentTeamMembersProps {
  data: Member[];
}

export default function OrgRecentTeamMembers({ data }: OrgRecentTeamMembersProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Users size={20} className="text-[var(--color-accent-teal)]" />
        <h2 className="text-xl font-bold text-white tracking-tight">Recent Team Members</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.map((member, idx) => (
          <div key={idx} className="bg-[var(--color-bg-card)] border border-white/5 hover:border-white/20 transition-all rounded-3xl p-5 flex items-center justify-between group cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-black/40 border border-white/10 overflow-hidden shrink-0 relative">
                <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-[var(--color-bg-card)] rounded-full"></div>
              </div>
              <div>
                <h3 className="font-bold text-white text-sm group-hover:text-[var(--color-accent-teal)] transition-colors">{member.name}</h3>
                <p className="text-xs text-[var(--color-text-secondary)]">{member.role} • {member.dept}</p>
                <p className="text-[10px] text-[var(--color-text-muted)] mt-1">{member.projects} Projects • Active {member.lastActive}</p>
              </div>
            </div>
            <button className="w-8 h-8 rounded-full bg-white/5 text-white hover:bg-[var(--color-accent-teal)] hover:text-black flex items-center justify-center shrink-0 transition-colors opacity-0 group-hover:opacity-100">
              <Mail size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
