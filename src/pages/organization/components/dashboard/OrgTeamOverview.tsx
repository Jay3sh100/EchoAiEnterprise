import React from 'react';
import { Users } from 'lucide-react';

interface TeamRole {
  role: string;
  total: number;
  available: number;
  busy: number;
  leave: number;
  capacity: string;
}

interface OrgTeamOverviewProps {
  data: TeamRole[];
}

export default function OrgTeamOverview({ data }: OrgTeamOverviewProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Users size={20} className="text-[var(--color-accent-teal)]" />
        <h2 className="text-xl font-bold text-white tracking-tight">Organization Capacity</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.map((item, idx) => (
          <div key={idx} className="bg-[var(--color-bg-card)] border border-white/5 rounded-2xl p-5 relative overflow-hidden group hover:border-[var(--color-accent-teal)]/30 transition-all">
            <h3 className="font-bold text-white mb-4 text-lg">{item.role}</h3>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-[var(--color-text-muted)] uppercase tracking-wider mb-1">Total</p>
                <p className="text-2xl font-black text-white">{item.total}</p>
              </div>
              <div>
                <p className="text-xs text-[var(--color-text-muted)] uppercase tracking-wider mb-1">Available</p>
                <p className="text-2xl font-black text-emerald-400">{item.available}</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)] font-medium mb-2">
              <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-blue-400"></div>Busy ({item.busy})</span>
              <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-red-400"></div>Leave ({item.leave})</span>
            </div>

            <div className="pt-3 border-t border-white/5 mt-3 flex justify-between items-center">
              <span className="text-xs font-bold text-[var(--color-text-muted)]">CURRENT CAPACITY</span>
              <span className="text-sm font-black text-white">{item.capacity}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
