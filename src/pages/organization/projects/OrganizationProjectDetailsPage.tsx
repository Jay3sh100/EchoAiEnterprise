import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FolderKanban, Users, Video, FileText, Compass, ShieldAlert, Activity, BarChart3, Clock, Settings, ArrowLeft, MoreVertical, LayoutDashboard } from 'lucide-react';
import Sidebar from '../../../components/dashboard/Sidebar';
import DashboardHeader from '../../../components/dashboard/DashboardHeader';
import Button from '../../../components/ui/Button';
import { MOCK_ORG_DATA } from '../mockOrganizationData';
import { cn } from '../../../utils/helpers';

const TABS = [
  { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={14} /> },
  { id: 'team', label: 'Team', icon: <Users size={14} /> },
  { id: 'meetings', label: 'Meetings', icon: <Video size={14} /> },
  { id: 'requirements', label: 'Requirements', icon: <Compass size={14} /> },
  { id: 'documents', label: 'Documents', icon: <FileText size={14} /> },
  { id: 'risks', label: 'Risks', icon: <ShieldAlert size={14} /> },
  { id: 'health', label: 'Health', icon: <Activity size={14} /> },
  { id: 'reports', label: 'Reports', icon: <BarChart3 size={14} /> },
];

export default function OrganizationProjectDetailsPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  
  const project = MOCK_ORG_DATA.projects.find(p => p.id === projectId) || MOCK_ORG_DATA.projects[0];

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG_DATA.organization} />
      
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG_DATA.organization} />
        
        <main className="flex-1 p-6 flex flex-col gap-6 max-w-[1600px] w-full mx-auto">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigate('/organization/projects')}
                className="w-8 h-8 flex items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-secondary)] hover:bg-[var(--color-bg-card-hover)] transition-colors text-[var(--color-text-muted)]"
              >
                <ArrowLeft size={16} />
              </button>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-xl font-bold tracking-tight">{project.name}</h1>
                  <span className={cn(
                    "text-[10px] font-bold px-2 py-0.5 rounded-full",
                    project.status === 'Active' ? 'bg-[var(--color-accent-teal)]/10 text-[var(--color-accent-teal)]' :
                    project.status === 'Completed' ? 'bg-[var(--color-success)]/10 text-[var(--color-success)]' :
                    'bg-[var(--color-warning)]/10 text-[var(--color-warning)]'
                  )}>
                    {project.status}
                  </span>
                </div>
                <p className="text-xs mt-1 text-[var(--color-text-muted)] flex items-center gap-2 font-mono">
                  {project.code} <span className="opacity-50">•</span> {project.client}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="secondary" icon={<Settings size={14} />}>Settings</Button>
              <button className="p-2 rounded-[var(--radius-sm)] border border-[var(--color-border)] hover:bg-[var(--color-bg-card-hover)] text-[var(--color-text-muted)] transition-colors">
                <MoreVertical size={16} />
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-[var(--color-border)] flex overflow-x-auto hide-scrollbar">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap",
                  activeTab === tab.id 
                    ? "border-[var(--color-accent-teal)] text-[var(--color-accent-teal)] bg-[var(--color-accent-teal)]/5" 
                    : "border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border)]"
                )}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content Placeholder */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
              
              {/* Left Column: Stats & Timeline */}
              <div className="lg:col-span-2 flex flex-col gap-6">
                
                {/* Stats Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { label: 'Health Score', value: `${project.health}%`, color: 'text-[var(--color-success)]' },
                    { label: 'Progress', value: `${project.progress}%`, color: 'text-[var(--color-accent-teal)]' },
                    { label: 'Current Sprint', value: project.sprint, color: 'text-[var(--color-accent-violet)]' },
                    { label: 'Team Size', value: project.members, color: 'text-[var(--color-text-primary)]' },
                  ].map(stat => (
                    <div key={stat.label} className="p-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] flex flex-col gap-1">
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-[var(--color-text-muted)]">{stat.label}</span>
                      <span className={cn("text-lg font-bold font-mono", stat.color)}>{stat.value}</span>
                    </div>
                  ))}
                </div>

                {/* Progress Card */}
                <div className="p-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] flex flex-col gap-4">
                  <h3 className="text-sm font-bold flex items-center gap-2">
                    <Activity size={16} className="text-[var(--color-accent-teal)]" />
                    Overall Completion
                  </h3>
                  <div className="flex items-end gap-3 mb-2">
                    <span className="text-3xl font-bold font-mono text-[var(--color-text-primary)]">{project.progress}%</span>
                    <span className="text-xs text-[var(--color-text-muted)] mb-1.5">of scheduled work completed</span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--color-bg-secondary)] overflow-hidden border border-[var(--color-border)]">
                    <div className="h-full rounded-full bg-gradient-to-r from-[var(--color-accent-teal)] to-[var(--color-accent-violet)]" style={{ width: `${project.progress}%` }} />
                  </div>
                </div>

              </div>
              
              {/* Right Column: Milestones & Info */}
              <div className="flex flex-col gap-6">
                
                <div className="p-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] flex flex-col gap-4">
                  <h3 className="text-sm font-bold">Upcoming Milestones</h3>
                  <div className="flex flex-col gap-4 relative">
                    <div className="absolute left-1.5 top-2 bottom-2 w-px bg-[var(--color-border)]" />
                    
                    {[
                      { title: 'Sprint 5 Planning', date: 'Tomorrow', status: 'pending' },
                      { title: 'Client Review Sync', date: 'Next Week', status: 'upcoming' },
                    ].map((ms, i) => (
                      <div key={i} className="flex gap-4 relative z-10">
                        <div className="w-3 h-3 rounded-full bg-[var(--color-bg-primary)] border-2 border-[var(--color-accent-teal)] mt-1 shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-[var(--color-text-primary)]">{ms.title}</p>
                          <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">{ms.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

          {activeTab !== 'overview' && (
            <div className="flex-1 flex flex-col items-center justify-center border border-dashed border-[var(--color-border)] rounded-[var(--radius-lg)] p-12 text-center animate-fadeIn bg-[var(--color-bg-card)]">
              <FolderKanban size={48} className="text-[var(--color-border)] mb-4" />
              <h3 className="text-lg font-bold text-[var(--color-text-primary)] capitalize">{activeTab}</h3>
              <p className="text-sm text-[var(--color-text-muted)] mt-2 max-w-sm">
                Detailed information for {activeTab} will appear here. This module is part of the Organization Workspace.
              </p>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
