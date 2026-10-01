// ── Project Overview Page ────────────────────────────────────────────────────
// Route: /projects/:projectId

import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  FolderKanban,
  Video,
  FileText,
  CheckCircle2,
  Users,
  BrainCircuit,
  Settings as SettingsIcon,
  HelpCircle,
  ShieldAlert,
  BarChart3,
  Calendar,
  ChevronLeft,
  TrendingUp,
  Layout,
  Layers,
  Bot,
  UserPlus,
  Upload,
} from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';
import HealthBadge from '../../components/project/HealthBadge';
import ProjectStatWidget from '../../components/project/ProjectStatWidget';
import MilestoneCard from '../../components/project/MilestoneCard';
import RiskCard from '../../components/project/RiskCard';
import QuickActionCard from '../../components/project/QuickActionCard';
import ActivityTimeline from '../../components/project/ActivityTimeline';

import { useAppData } from '../../hooks/useAppData';
import { getProjectById } from '../../api/projects';
import type { Project } from '../../types/projects';
import { cn } from '../../utils/helpers';
import InviteMemberModal from '../../components/organization/InviteMemberModal';

type OverviewTab =
  | 'overview'
  | 'meetings'
  | 'documents'
  | 'requirements'
  | 'decisions'
  | 'risks'
  | 'ai-chat'
  | 'analytics';

const TABS: { id: OverviewTab; label: string; icon: React.ReactNode }[] = [
  { id: 'overview', label: 'Overview', icon: <Layout size={13} /> },
  { id: 'meetings', label: 'Meetings', icon: <Video size={13} /> },
  { id: 'documents', label: 'Documents', icon: <FileText size={13} /> },
  { id: 'requirements', label: 'Requirements', icon: <CheckCircle2 size={13} /> },
  { id: 'decisions', label: 'Decisions', icon: <HelpCircle size={13} /> },
  { id: 'risks', label: 'Risks', icon: <ShieldAlert size={13} /> },
  { id: 'ai-chat', label: 'AI Chat', icon: <BrainCircuit size={13} /> },
  { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={13} /> },
];

export default function ProjectOverviewPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<OverviewTab>('overview');
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

  // Load project
  const fetchProject = useCallback(async () => {
    if (!projectId) return;
    setLoading(true);
    try {
      const res = await getProjectById(projectId);
      setProject(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    fetchProject();
  }, [fetchProject]);

  if (loading) {
    return (
      <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)' }}>
        <Sidebar org={MOCK_ORG} />
        <div className="flex-1 flex flex-col h-screen overflow-y-auto">
          <DashboardHeader org={MOCK_ORG} />
          <div className="flex-1 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border-4 border-[var(--color-accent-teal)]/20 border-t-[var(--color-accent-teal)] animate-spin" />
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)' }}>
        <Sidebar org={MOCK_ORG} />
        <div className="flex-1 flex flex-col h-screen overflow-y-auto">
          <DashboardHeader org={MOCK_ORG} />
          <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <h2 className="text-xl font-bold">Project Not Found</h2>
            <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
              The project you are looking for does not exist or has been deleted.
            </p>
            <Button variant="primary" className="mt-4" onClick={() => navigate('/projects')}>
              Back to Projects
            </Button>
          </main>
        </div>
      </div>
    );
  }

  const accentColor = project.color || 'var(--color-accent-teal)';

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}
    >
      <Sidebar org={MOCK_ORG} />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />

        {/* Inner Content Area */}
        <main className="flex-1 p-6 flex flex-col gap-6 max-w-7xl w-full mx-auto animate-fadeIn">
          {/* Header Title section */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b pb-4" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border"
                style={{
                  borderColor: `${accentColor}22`,
                  background: `${accentColor}12`,
                  color: accentColor,
                }}
              >
                <FolderKanban size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-lg font-bold tracking-tight">{project.name}</h1>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-[var(--color-bg-card)] border border-[var(--color-border)]" style={{ color: 'var(--color-text-secondary)' }}>
                    {project.code}
                  </span>
                  <HealthBadge health={project.health} />
                </div>
                <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                  Client: <strong style={{ color: 'var(--color-text-secondary)' }}>{project.clientName}</strong> · Status:{' '}
                  <strong style={{ color: 'var(--color-text-secondary)' }}>{project.status}</strong>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                id="btn-back-projects-cockpit"
                variant="secondary"
                size="sm"
                icon={<ChevronLeft size={14} />}
                onClick={() => navigate('/projects')}
              >
                Projects List
              </Button>
              <Button
                id="btn-settings-cockpit"
                variant="secondary"
                size="sm"
                icon={<SettingsIcon size={14} />}
                onClick={() => navigate(`/projects/${project.id}/settings`)}
              >
                Settings
              </Button>
            </div>
          </div>

          {/* Top Summary Stats Cards */}
          <section aria-labelledby="project-stats-heading" className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            <h2 id="project-stats-heading" className="sr-only">Project Stats Summary</h2>
            <ProjectStatWidget id="widget-health" label="Overall Health" value={project.healthDetail.overall + '%'} icon={<TrendingUp size={16} />} color={accentColor} />
            <ProjectStatWidget id="widget-sprint" label="Sprint Progress" value={project.progress + '%'} icon={<Layers size={16} />} color="var(--color-accent-violet)" />
            <ProjectStatWidget id="widget-reqs" label="Requirements" value="24" icon={<CheckCircle2 size={16} />} color="var(--color-success)" />
            <ProjectStatWidget id="widget-risks" label="Open Risks" value={project.risks.length} icon={<ShieldAlert size={16} />} color="var(--color-error)" />
            <ProjectStatWidget id="widget-meetings" label="Meetings" value="8" icon={<Video size={16} />} color="#EF4444" />
            <ProjectStatWidget id="widget-docs" label="Documents" value="15" icon={<FileText size={16} />} color="#3B82F6" />
            <ProjectStatWidget id="widget-team" label="Team Size" value={project.teamMembers.length} icon={<Users size={16} />} color="#10B981" />
            <ProjectStatWidget id="widget-decisions" label="Decisions" value={project.decisions.length} icon={<HelpCircle size={16} />} color="#F59E0B" />
          </section>

          {/* Tab Navigation */}
          <div className="flex border-b overflow-x-auto no-scrollbar" style={{ borderColor: 'var(--color-border)' }} role="tablist">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                role="tab"
                aria-selected={activeTab === tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex items-center gap-1.5 px-5 py-3 text-xs font-semibold whitespace-nowrap border-b-2 -mb-px transition-all duration-150',
                  activeTab === tab.id
                    ? 'border-[var(--color-accent-teal)] text-[var(--color-accent-teal)] bg-[var(--color-accent-teal)]/5'
                    : 'border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]',
                )}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
            
            {/* Settings Tab Shortcut */}
            <button
              id="tab-settings-shortcut"
              type="button"
              onClick={() => navigate(`/projects/${project.id}/settings`)}
              className="flex items-center gap-1.5 px-5 py-3 text-xs font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] border-b-2 border-transparent -mb-px whitespace-nowrap transition-all"
            >
              <SettingsIcon size={13} />
              Settings
            </button>
          </div>

          {/* ── TAB DETAILS CONTAINER ── */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
            
            {/* Left/Middle Column (Dynamic Tab Content) */}
            <div className="lg:col-span-3 flex flex-col gap-6">
              
              {/* ── OVERVIEW TAB ── */}
              {activeTab === 'overview' && (
                <div className="flex flex-col gap-6">
                  {/* Project Description card */}
                  <div className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-3" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                    <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent-teal)' }}>
                      Project Description
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                      {project.description}
                    </p>
                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {project.technologyStack.map((tech) => (
                        <span key={tech} className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Client Info, Timeline & Current Sprint Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Client Info */}
                    <div className="rounded-[var(--radius-md)] border p-4 flex flex-col gap-2" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Client Information</span>
                      <p className="font-bold text-sm" style={{ color: 'var(--color-text-primary)' }}>{project.clientName}</p>
                      <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Project Type: {project.projectType}</p>
                    </div>

                    {/* Timeline */}
                    <div className="rounded-[var(--radius-md)] border p-4 flex flex-col gap-2" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Timeline</span>
                      <p className="font-bold text-sm flex items-center gap-1.5" style={{ color: 'var(--color-text-primary)' }}>
                        <Calendar size={13} style={{ color: 'var(--color-accent-teal)' }} />
                        {new Date(project.startDate).toLocaleDateString()} - {new Date(project.expectedEndDate).toLocaleDateString()}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Priority: {project.priority}</p>
                    </div>

                    {/* Current Sprint */}
                    <div className="rounded-[var(--radius-md)] border p-4 flex flex-col gap-2" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Current Sprint</span>
                      <p className="font-bold text-sm" style={{ color: 'var(--color-text-primary)' }}>{project.currentSprint}</p>
                      <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Health Status: {project.health}</p>
                    </div>
                  </div>

                  {/* Milestones grid */}
                  <div className="flex flex-col gap-3">
                    <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
                      Upcoming Milestones
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {project.milestones.map((ms) => (
                        <MilestoneCard key={ms.id} milestone={ms} />
                      ))}
                    </div>
                  </div>

                  {/* Recent Meetings & Decisions Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Decisions */}
                    <div className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-4" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                      <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent-teal)' }}>
                        Recent Decisions
                      </h3>
                      <div className="flex flex-col gap-3">
                        {project.decisions.length === 0 ? (
                          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>No decisions logged yet.</p>
                        ) : (
                          project.decisions.slice(0, 3).map((dec) => (
                            <div key={dec.id} className="p-3 rounded bg-[var(--color-bg-secondary)] border border-[var(--color-border)] flex flex-col gap-1">
                              <div className="flex justify-between items-center text-xs">
                                <span className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>{dec.title}</span>
                                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--color-success)]/10 text-[var(--color-success)]">{dec.status}</span>
                              </div>
                              <span className="text-[9px] mt-1" style={{ color: 'var(--color-text-muted)' }}>
                                Approved by {dec.decider} on {new Date(dec.date).toLocaleDateString()}
                              </span>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Activities timeline feed */}
                    <div className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-4" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                      <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent-teal)' }}>
                        Recent Activity Feed
                      </h3>
                      <ActivityTimeline activities={project.activities} />
                    </div>
                  </div>

                  {/* Risks section */}
                  <div className="flex flex-col gap-3">
                    <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
                      Recent Risks
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {project.risks.length === 0 ? (
                        <div className="col-span-2 text-center p-6 border rounded-[var(--radius-md)] text-xs text-[var(--color-text-muted)]" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                          No risks open for this project.
                        </div>
                      ) : (
                        project.risks.map((risk) => (
                          <RiskCard key={risk.id} risk={risk} />
                        ))
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* ── MEETINGS TAB ── */}
              {activeTab === 'meetings' && (
                <div className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-4" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                  <h3 className="font-bold text-sm">Project Meetings Calendar</h3>
                  <div className="p-12 text-center">
                    <Video size={36} className="mx-auto mb-2 opacity-30" />
                    <p className="font-semibold text-xs" style={{ color: 'var(--color-text-secondary)' }}>No Meetings scheduled this week.</p>
                    <Button variant="secondary" className="mt-4" size="sm">Schedule Call</Button>
                  </div>
                </div>
              )}

              {/* ── DOCUMENTS TAB ── */}
              {activeTab === 'documents' && (
                <div className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-4" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                  <h3 className="font-bold text-sm">Project Specifications & BRDs</h3>
                  <div className="p-12 text-center">
                    <FileText size={36} className="mx-auto mb-2 opacity-30" />
                    <p className="font-semibold text-xs" style={{ color: 'var(--color-text-secondary)' }}>No documents uploaded yet.</p>
                    <Button variant="secondary" className="mt-4" size="sm">Upload Document</Button>
                  </div>
                </div>
              )}

              {/* ── REQUIREMENTS TAB ── */}
              {activeTab === 'requirements' && (
                <div className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-4" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                  <h3 className="font-bold text-sm">Product Requirements Document (PRD)</h3>
                  <div className="p-12 text-center">
                    <CheckCircle2 size={36} className="mx-auto mb-2 opacity-30" />
                    <p className="font-semibold text-xs" style={{ color: 'var(--color-text-secondary)' }}>Requirements log is empty.</p>
                    <Button variant="secondary" className="mt-4" size="sm">Add Requirement</Button>
                  </div>
                </div>
              )}

              {/* ── DECISIONS TAB ── */}
              {activeTab === 'decisions' && (
                <div className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-4" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                  <h3 className="font-bold text-sm">Architecture & Scope Decisions</h3>
                  <div className="flex flex-col gap-2">
                    {project.decisions.map((dec) => (
                      <div key={dec.id} className="p-4 rounded bg-[var(--color-bg-secondary)] border border-[var(--color-border)] flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-xs text-[var(--color-text-primary)]">{dec.title}</p>
                          <span className="text-[10px] text-[var(--color-text-muted)] mt-1 block">Approved on {new Date(dec.date).toLocaleDateString()} by {dec.decider}</span>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--color-success)]/10 text-[var(--color-success)]">{dec.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── RISKS TAB ── */}
              {activeTab === 'risks' && (
                <div className="flex flex-col gap-4">
                  <h3 className="font-bold text-sm">Project Risk Registry</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.risks.map((risk) => (
                      <RiskCard key={risk.id} risk={risk} />
                    ))}
                  </div>
                </div>
              )}

              {/* ── AI CHAT TAB ── */}
              {activeTab === 'ai-chat' && (
                <div className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-4" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)', minHeight: '350px' }}>
                  <h3 className="font-bold text-sm flex items-center gap-2">
                    <Bot size={18} style={{ color: 'var(--color-accent-teal)' }} />
                    Project Copilot
                  </h3>
                  <p className="text-xs -mt-2" style={{ color: 'var(--color-text-muted)' }}>Ask questions about this project's requirements, meetings transcripts, or timeline.</p>
                  
                  <div className="flex-1 bg-[var(--color-bg-secondary)] border rounded-[var(--radius-sm)] p-4 flex flex-col justify-end min-h-[220px]" style={{ borderColor: 'var(--color-border)' }}>
                    <div className="flex items-start gap-3 text-xs leading-normal max-w-[80%]">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0" style={{ background: 'var(--color-accent-teal)/20', color: 'var(--color-accent-teal)' }}>
                        <Bot size={13} />
                      </div>
                      <div className="p-3 rounded-[var(--radius-md)] bg-[var(--color-bg-card)] border" style={{ borderColor: 'var(--color-border)' }}>
                        Hello! I am your Project Copilot. I have indexed all meetings, specifications, and requirements for <strong>{project.name}</strong>. How can I help you today?
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <input
                      id="ai-chat-input"
                      type="text"
                      placeholder="Ask copilot about sprint progress or open risks..."
                      className="flex-1 px-4 py-2 text-xs rounded border outline-none bg-[var(--color-bg-secondary)]"
                      style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
                    />
                    <Button variant="primary" size="sm">Send</Button>
                  </div>
                </div>
              )}

              {/* ── ANALYTICS TAB ── */}
              {activeTab === 'analytics' && (
                <div className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-4" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                  <h3 className="font-bold text-sm">Sprint Velocity & Resource Allocation</h3>
                  <div className="p-12 text-center">
                    <BarChart3 size={36} className="mx-auto mb-2 opacity-30" />
                    <p className="font-semibold text-xs" style={{ color: 'var(--color-text-secondary)' }}>Analytics rendering. Collecting telemetry data...</p>
                  </div>
                </div>
              )}

            </div>

            {/* Right Sidebar Column */}
            <div className="flex flex-col gap-6">
              
              {/* Health Score Progress Indicator Widget */}
              <div
                className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-4"
                style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
              >
                <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent-teal)' }}>
                  Health Diagnostics
                </h3>

                <div className="flex flex-col gap-3 text-xs">
                  {/* Timeline score */}
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--color-text-secondary)' }}>Timeline</span>
                      <span className="font-bold">{project.healthDetail.timeline}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
                      <div className="h-full rounded bg-[var(--color-accent-teal)]" style={{ width: `${project.healthDetail.timeline}%` }} />
                    </div>
                  </div>

                  {/* Scope score */}
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--color-text-secondary)' }}>Scope</span>
                      <span className="font-bold">{project.healthDetail.scope}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
                      <div className="h-full rounded bg-[var(--color-accent-violet)]" style={{ width: `${project.healthDetail.scope}%` }} />
                    </div>
                  </div>

                  {/* Quality score */}
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--color-text-secondary)' }}>Quality</span>
                      <span className="font-bold">{project.healthDetail.quality}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
                      <div className="h-full rounded bg-[var(--color-success)]" style={{ width: `${project.healthDetail.quality}%` }} />
                    </div>
                  </div>

                  {/* Budget score */}
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--color-text-secondary)' }}>Budget</span>
                      <span className="font-bold">{project.healthDetail.budget}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
                      <div className="h-full rounded bg-[#EF4444]" style={{ width: `${project.healthDetail.budget}%` }} />
                    </div>
                  </div>

                  {/* Resources score */}
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--color-text-secondary)' }}>Resources</span>
                      <span className="font-bold">{project.healthDetail.resources}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
                      <div className="h-full rounded bg-[#F59E0B]" style={{ width: `${project.healthDetail.resources}%` }} />
                    </div>
                  </div>

                  {/* Dependencies score */}
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--color-text-secondary)' }}>Dependencies</span>
                      <span className="font-bold">{project.healthDetail.dependencies}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
                      <div className="h-full rounded bg-[#3B82F6]" style={{ width: `${project.healthDetail.dependencies}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar Quick Actions Grid */}
              <div
                className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-4"
                style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
              >
                <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent-teal)' }}>
                  Cockpit Actions
                </h3>

                <div className="flex flex-col gap-2.5">
                  <QuickActionCard id="btn-action-meeting" label="Create Meeting" description="Schedule developer call" icon={<Video size={15} />} onClick={() => alert('Schedule meeting action')} color="var(--color-error)" />
                  <QuickActionCard id="btn-action-brd" label="Generate BRD" description="AI spec creation" icon={<FileText size={15} />} onClick={() => alert('Generate BRD action')} color="var(--color-accent-teal)" />
                  <QuickActionCard id="btn-action-stories" label="Generate User Stories" description="Create Jira backlog items" icon={<CheckCircle2 size={15} />} onClick={() => alert('Generate stories action')} color="var(--color-accent-violet)" />
                  <QuickActionCard id="btn-action-ai-chat" label="Open AI Chat" description="Consult project copilot" icon={<BrainCircuit size={15} />} onClick={() => setActiveTab('ai-chat')} color="#F59E0B" />
                  <QuickActionCard id="btn-action-invite" label="Invite Team Member" description="Assign project credentials" icon={<UserPlus size={15} />} onClick={() => setIsInviteModalOpen(true)} color="#10B981" />
                  <QuickActionCard id="btn-action-upload" label="Upload Document" description="Attach spec PDFs" icon={<Upload size={15} />} onClick={() => alert('Upload document action')} color="#3B82F6" />
                </div>
              </div>

            </div>

          </div>
        </main>
      </div>

      <InviteMemberModal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        onSave={async (payload) => {
          console.log('Inviting member to project:', payload);
          // Simulating API call
          await new Promise((resolve) => setTimeout(resolve, 800));
        }}
      />
    </div>
  );
}
