import React from 'react';
import { Briefcase, ArrowRight } from 'lucide-react';

interface RecentProject {
  name: string;
  status: string;
  progress: number;
  members: number;
  health: string;
}

interface OrgRecentProjectsProps {
  data: RecentProject[];
}

export default function OrgRecentProjects({ data }: OrgRecentProjectsProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Briefcase size={20} className="text-[var(--color-accent-teal)]" />
          <h2 className="text-xl font-bold text-white tracking-tight">Recent Projects</h2>
        </div>
        <button className="text-[var(--color-accent-teal)] text-sm font-medium hover:underline flex items-center gap-1">
          View All <ArrowRight size={14} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.map((project, idx) => (
          <div key={idx} className="bg-[var(--color-bg-card)] border border-white/5 hover:border-white/20 transition-all rounded-3xl p-6 group cursor-pointer">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-black/40 to-black/20 border border-white/10 flex items-center justify-center shadow-inner">
                <span className="text-lg font-bold text-white">{project.name.charAt(0)}</span>
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full border ${
                project.health === 'Excellent' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                project.health === 'Healthy' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                'bg-amber-500/10 text-amber-400 border-amber-500/20'
              }`}>
                {project.health}
              </span>
            </div>

            <h3 className="font-bold text-white text-lg mb-1 group-hover:text-[var(--color-accent-teal)] transition-colors line-clamp-1">{project.name}</h3>
            <p className="text-sm text-[var(--color-text-secondary)] mb-6">{project.members} Team Members</p>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-1.5 bg-black/40 rounded-full overflow-hidden">
                <div className="h-full bg-[var(--color-accent-teal)] rounded-full" style={{ width: `${project.progress}%` }}></div>
              </div>
              <span className="text-xs font-bold text-white">{project.progress}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
