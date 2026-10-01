import React from 'react';
import { Briefcase, ArrowRight, Bot } from 'lucide-react';

interface Project {
  id: string;
  name: string;
  pm: string;
  health: string;
  sprint: string;
  progress: number;
  confidence: string;
  risks: number;
  decisions: number;
  teamSize: number;
  releaseDate: string;
}

interface OrgProjectsTableProps {
  data: Project[];
}

export default function OrgProjectsTable({ data }: OrgProjectsTableProps) {
  return (
    <div className="bg-[var(--color-bg-card)] border border-white/5 rounded-3xl overflow-hidden flex flex-col">
      <div className="p-6 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Briefcase size={20} className="text-[var(--color-accent-teal)]" />
          <h2 className="text-xl font-bold text-white tracking-tight">Active Projects Overview</h2>
        </div>
        
        <div className="flex items-center gap-3">
          <input 
            type="text" 
            placeholder="Search projects..." 
            className="bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-sm text-white placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent-teal)] w-64 transition-colors"
          />
          <button className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm font-medium text-white transition-colors">
            Filters
          </button>
        </div>
      </div>

      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-sm text-left">
          <thead className="bg-black/40 text-[var(--color-text-muted)] font-medium uppercase tracking-wider text-xs">
            <tr>
              <th className="px-6 py-4 rounded-tl-lg">Project Name</th>
              <th className="px-6 py-4">Project Manager</th>
              <th className="px-6 py-4">Health</th>
              <th className="px-6 py-4">Progress</th>
              <th className="px-6 py-4">Confidence</th>
              <th className="px-6 py-4 text-center">Risks</th>
              <th className="px-6 py-4 text-center">Team</th>
              <th className="px-6 py-4">Release Date</th>
              <th className="px-6 py-4 text-right rounded-tr-lg">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-[var(--color-text-secondary)]">
            {data.map((project) => (
              <tr key={project.id} className="hover:bg-white/[0.02] transition-colors group">
                <td className="px-6 py-4">
                  <div className="font-bold text-white group-hover:text-[var(--color-accent-teal)] transition-colors">{project.name}</div>
                  <div className="text-xs text-[var(--color-text-muted)] mt-1">{project.sprint}</div>
                </td>
                <td className="px-6 py-4 font-medium">{project.pm}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
                    project.health === 'Excellent' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                    project.health === 'Healthy' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                    project.health === 'Warning' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                    'bg-red-500/10 text-red-400 border-red-500/20'
                  }`}>
                    {project.health}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-[var(--color-accent-teal)] rounded-full" style={{ width: `${project.progress}%` }}></div>
                    </div>
                    <span className="text-xs font-medium">{project.progress}%</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`font-medium ${project.confidence === 'High' || project.confidence === 'Very High' ? 'text-emerald-400' : project.confidence === 'Medium' ? 'text-amber-400' : 'text-red-400'}`}>
                    {project.confidence}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`font-bold ${project.risks > 0 ? 'text-amber-400' : 'text-emerald-400'}`}>{project.risks}</span>
                </td>
                <td className="px-6 py-4 text-center font-medium">{project.teamSize}</td>
                <td className="px-6 py-4 whitespace-nowrap">{project.releaseDate}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="w-8 h-8 rounded-lg bg-[var(--color-accent-violet)]/10 text-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)] hover:text-white flex items-center justify-center transition-colors" title="Open AI Copilot">
                      <Bot size={14} />
                    </button>
                    <button className="w-8 h-8 rounded-lg bg-white/5 text-white hover:bg-white/20 flex items-center justify-center transition-colors" title="Open Project">
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
