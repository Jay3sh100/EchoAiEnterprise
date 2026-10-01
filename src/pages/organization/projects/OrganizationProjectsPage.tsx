import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FolderKanban, Search, Plus, Filter, Grid, List, ShieldAlert, ShieldCheck, Clock, Users, ArrowUpRight } from 'lucide-react';
import Sidebar from '../../../components/dashboard/Sidebar';
import DashboardHeader from '../../../components/dashboard/DashboardHeader';
import Button from '../../../components/ui/Button';
import { MOCK_ORG_DATA } from '../mockOrganizationData';
import { MockDatabase } from '../../../services/data/MockDatabase';
import { cn } from '../../../utils/helpers';

export default function OrganizationProjectsPage() {
  const navigate = useNavigate();
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');
  
  const allProjects = MockDatabase.getProjects();
  const projects = allProjects.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.code.toLowerCase().includes(search.toLowerCase())
  );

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
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG_DATA.organization} />
      
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG_DATA.organization} />
        
        <main className="flex-1 p-6 flex flex-col gap-6 max-w-[1600px] w-full mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <FolderKanban size={20} className="text-[var(--color-accent-teal)]" />
                Project Portfolio
              </h1>
              <p className="text-sm mt-1 text-[var(--color-text-muted)]">
                Manage and monitor all active initiatives across the organization.
              </p>
            </div>
            <Button
              variant="primary"
              icon={<Plus size={16} />}
              onClick={() => navigate('/organization/projects/create')}
            >
              Create Project
            </Button>
          </div>

          {/* Filters & Controls */}
          <div className="p-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] flex flex-col xl:flex-row items-center gap-4">
            <div className="relative w-full xl:flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
              <input
                type="text"
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-accent-teal)] transition-colors"
              />
            </div>

            <div className="flex items-center gap-3 w-full xl:w-auto overflow-x-auto pb-2 xl:pb-0 hide-scrollbar">
              <select className="px-3 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] outline-none min-w-[120px]">
                <option>All Statuses</option>
                <option>Active</option>
                <option>Planning</option>
                <option>Completed</option>
              </select>
              <select className="px-3 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] outline-none min-w-[120px]">
                <option>All Health</option>
                <option>Healthy (90%+)</option>
                <option>At Risk (&lt;75%)</option>
              </select>
              <select className="px-3 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] outline-none min-w-[120px]">
                <option>Methodology</option>
                <option>Agile</option>
                <option>Scrum</option>
                <option>Waterfall</option>
              </select>
              
              <div className="flex bg-[var(--color-bg-secondary)] rounded-[var(--radius-md)] border border-[var(--color-border)] p-1 ml-auto xl:ml-2">
                <button 
                  onClick={() => setView('grid')}
                  className={cn("p-1.5 rounded transition-colors", view === 'grid' ? 'bg-[var(--color-bg-card)] text-[var(--color-text-primary)] shadow-sm' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]')}
                >
                  <Grid size={16} />
                </button>
                <button 
                  onClick={() => setView('list')}
                  className={cn("p-1.5 rounded transition-colors", view === 'list' ? 'bg-[var(--color-bg-card)] text-[var(--color-text-primary)] shadow-sm' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]')}
                >
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Projects Grid/List */}
          <div className={cn(
            view === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "flex flex-col gap-4"
          )}>
            {projects.map(project => (
              <div 
                key={project.id}
                onClick={() => navigate(`/organization/projects/${project.id}`)}
                className={cn(
                  "group bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-lg)] hover:border-[var(--color-accent-teal)]/50 transition-all cursor-pointer overflow-hidden",
                  view === 'list' ? "flex items-center p-4 gap-6" : "flex flex-col"
                )}
              >
                {/* Header Section */}
                <div className={cn("p-5 border-b border-[var(--color-border)]", view === 'list' && "border-b-0 p-0 w-1/3 shrink-0")}>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-mono font-bold bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] px-2 py-1 rounded">
                      {project.code}
                    </span>
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-1 rounded-full",
                      project.status === 'Active' ? 'bg-[var(--color-accent-teal)]/10 text-[var(--color-accent-teal)]' :
                      project.status === 'Completed' ? 'bg-[var(--color-success)]/10 text-[var(--color-success)]' :
                      'bg-[var(--color-warning)]/10 text-[var(--color-warning)]'
                    )}>
                      {project.status}
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-[var(--color-text-primary)] truncate group-hover:text-[var(--color-accent-teal)] transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1 truncate">
                    Client: {project.client}
                  </p>
                </div>

                {/* Body Section */}
                <div className={cn("p-5 flex flex-col gap-4 flex-1", view === 'list' && "p-0 flex-row items-center")}>
                  <div className={cn("flex justify-between items-center text-sm", view === 'list' && "flex-1")}>
                    <span className="text-[var(--color-text-secondary)]">Health</span>
                    <div className="flex items-center gap-1.5 font-mono font-medium" style={{ color: getHealthColor(project.health) }}>
                      {getHealthIcon(project.health)}
                      {project.health}%
                    </div>
                  </div>

                  <div className={cn("flex flex-col gap-1.5", view === 'list' && "flex-1")}>
                    <div className="flex justify-between text-xs">
                      <span className="text-[var(--color-text-secondary)]">Progress</span>
                      <span className="font-mono">{project.progress}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[var(--color-border)] overflow-hidden">
                      <div className="h-full rounded-full bg-[var(--color-accent-teal)]" style={{ width: `${project.progress}%` }} />
                    </div>
                  </div>

                  <div className={cn("flex items-center gap-4 text-xs text-[var(--color-text-muted)]", view === 'list' && "flex-1 justify-end")}>
                    <div className="flex items-center gap-1.5" title="Team Size">
                      <Users size={14} /> {project.members}
                    </div>
                    <div className="flex items-center gap-1.5" title="Current Sprint">
                      <Clock size={14} /> {project.sprint}
                    </div>
                  </div>
                </div>
                
                {/* Footer Section */}
                <div className={cn("px-5 py-3 bg-[var(--color-bg-secondary)] border-t border-[var(--color-border)] flex items-center justify-between", view === 'list' && "border-t-0 bg-transparent py-0 px-0")}>
                  <span className="text-[10px] text-[var(--color-text-muted)]">Updated {project.lastUpdated}</span>
                  <div className="w-6 h-6 rounded bg-[var(--color-bg-card)] border border-[var(--color-border)] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]">
                    <ArrowUpRight size={12} />
                  </div>
                </div>
              </div>
            ))}
            
            {projects.length === 0 && (
              <div className="col-span-full py-12 text-center text-[var(--color-text-muted)]">
                No projects found matching your criteria.
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
