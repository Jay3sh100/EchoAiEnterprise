import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ShieldAlert, ShieldCheck, Clock } from 'lucide-react';
import { cn } from '../../utils/helpers';

interface Project {
  id: string;
  name: string;
  client: string;
  pm: string;
  status: string;
  health: number;
  progress: number;
  teamSize: number;
  lastUpdated: string;
}

interface ProjectTableProps {
  projects: Project[];
}

export default function ProjectTable({ projects }: ProjectTableProps) {
  const navigate = useNavigate();

  const getHealthIcon = (health: number) => {
    if (health >= 90) return <ShieldCheck size={14} className="text-[var(--color-success)]" />;
    if (health >= 75) return <Clock size={14} className="text-[var(--color-warning)]" />;
    return <ShieldAlert size={14} className="text-[var(--color-error)]" />;
  };

  const getHealthColor = (health: number) => {
    if (health >= 90) return 'var(--color-success)';
    if (health >= 75) return 'var(--color-warning)';
    return 'var(--color-error)';
  };

  return (
    <div className="w-full overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)]">
      <table className="w-full text-left text-sm text-[var(--color-text-secondary)]">
        <thead className="bg-[var(--color-bg-secondary)] border-b border-[var(--color-border)] text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
          <tr>
            <th className="px-6 py-4">Project Name</th>
            <th className="px-6 py-4">Client</th>
            <th className="px-6 py-4">Project Manager</th>
            <th className="px-6 py-4 text-center">Status</th>
            <th className="px-6 py-4 text-center">Health</th>
            <th className="px-6 py-4">Progress</th>
            <th className="px-6 py-4 text-center">Team</th>
            <th className="px-6 py-4">Last Updated</th>
            <th className="px-6 py-4 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--color-border)]">
          {projects.map((project) => (
            <tr 
              key={project.id} 
              className="hover:bg-[var(--color-bg-card-hover)] transition-colors cursor-pointer group"
              onClick={() => navigate(`/projects/${project.id}`)}
            >
              <td className="px-6 py-4 font-semibold text-[var(--color-text-primary)] whitespace-nowrap">
                {project.name}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">{project.client}</td>
              <td className="px-6 py-4 whitespace-nowrap">{project.pm}</td>
              <td className="px-6 py-4 text-center whitespace-nowrap">
                <span className={cn(
                  "px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide",
                  project.status === 'Active' ? 'bg-[var(--color-accent-teal)]/10 text-[var(--color-accent-teal)]' :
                  project.status === 'Planning' ? 'bg-[var(--color-accent-violet)]/10 text-[var(--color-accent-violet)]' :
                  'bg-[var(--color-error)]/10 text-[var(--color-error)]'
                )}>
                  {project.status}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center justify-center gap-1.5 font-mono font-medium" style={{ color: getHealthColor(project.health) }}>
                  {getHealthIcon(project.health)}
                  {project.health}%
                </div>
              </td>
              <td className="px-6 py-4 min-w-[120px]">
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-1.5 bg-[var(--color-border)] rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-1000"
                      style={{ width: `${project.progress}%`, background: 'var(--color-accent-teal)' }}
                    />
                  </div>
                  <span className="text-[10px] font-mono font-medium">{project.progress}%</span>
                </div>
              </td>
              <td className="px-6 py-4 text-center font-mono">{project.teamSize}</td>
              <td className="px-6 py-4 text-[11px] text-[var(--color-text-muted)] whitespace-nowrap">{project.lastUpdated}</td>
              <td className="px-6 py-4 text-right">
                <button 
                  className="p-1.5 rounded bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] group-hover:text-[var(--color-text-primary)] transition-colors opacity-0 group-hover:opacity-100"
                  aria-label="Open project"
                >
                  <ChevronRight size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
