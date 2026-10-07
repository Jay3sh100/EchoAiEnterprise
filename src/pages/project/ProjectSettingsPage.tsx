// ── Project Settings Page ────────────────────────────────────────────────────
// Route: /projects/:projectId/settings

import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  FolderKanban,
  Users,
  Blocks,
  BrainCircuit,
  AlertTriangle,
  ChevronLeft,
  Save,
  CheckCircle2,
  Trash2,
  Archive,
} from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Textarea from '../../components/ui/Textarea';
import Button from '../../components/ui/Button';
import LogoUpload from '../../components/organization/LogoUpload';

import { useAppData } from '../../hooks/useAppData';
import { getProjectById, updateProject, deleteProject } from '../../api/projects';
import type { Project, ProjectPriority, ProjectStatus } from '../../types/projects';
import { cn } from '../../utils/helpers';
import InviteMemberModal from '../../components/organization/InviteMemberModal';
import { AiGatewayService } from '../../services/ai/AiGatewayService';

type SettingsTab =
  | 'general'
  | 'members'
  | 'integrations'
  | 'ai-settings'
  | 'archive-delete';

const TABS: { id: SettingsTab; label: string; icon: React.ReactNode }[] = [
  { id: 'general', label: 'General', icon: <FolderKanban size={14} /> },
  { id: 'members', label: 'Members', icon: <Users size={14} /> },
  { id: 'integrations', label: 'Integrations', icon: <Blocks size={14} /> },
  { id: 'ai-settings', label: 'AI Settings', icon: <BrainCircuit size={14} /> },
  { id: 'archive-delete', label: 'Archive & Delete', icon: <AlertTriangle size={14} /> },
];

export default function ProjectSettingsPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

  // General Form
  const [generalForm, setGeneralForm] = useState({
    name: '',
    description: '',
    status: 'Planning' as ProjectStatus,
    priority: 'Medium' as ProjectPriority,
    startDate: '',
    expectedEndDate: '',
    clientName: '',
    logo: '',
  });

  // AI Settings
  const [aiForm, setAiForm] = useState({
    defaultLlm: 'GPT-4o',
    docModel: 'Claude 3.5 Sonnet',
    summaryModel: 'Gemini 1.5 Flash',
    temperature: 0.5,
  });

  // Load project settings
  const fetchProject = useCallback(async () => {
    if (!projectId) return;
    setLoading(true);
    try {
      const res = await getProjectById(projectId);
      if (res) {
        setProject(res);
        setGeneralForm({
          name: res.name,
          description: res.description,
          status: res.status,
          priority: res.priority,
          startDate: res.startDate,
          expectedEndDate: res.expectedEndDate,
          clientName: res.clientName,
          logo: res.logo || '',
        });
      }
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
            <Button variant="primary" className="mt-4" onClick={() => navigate('/projects')}>
              Back to Projects
            </Button>
          </main>
        </div>
      </div>
    );
  }

  const handleSaveGeneral = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProject(project.id, {
        name: generalForm.name,
        description: generalForm.description,
        status: generalForm.status,
        priority: generalForm.priority,
        startDate: generalForm.startDate,
        expectedEndDate: generalForm.expectedEndDate,
        clientName: generalForm.clientName,
        logo: generalForm.logo || undefined,
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
      fetchProject();
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleArchive = async () => {
    const nextStatus: ProjectStatus = project.status === 'Archived' ? 'Active' : 'Archived';
    await updateProject(project.id, { status: nextStatus });
    fetchProject();
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to permanently delete this project? This is irreversible.')) {
      await deleteProject(project.id);
      navigate('/projects');
    }
  };

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}
    >
      <Sidebar org={MOCK_ORG} />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />

        <main className="flex-1 p-6 flex flex-col gap-6 max-w-5xl w-full mx-auto animate-fadeIn">
          {/* Header Title */}
          <div className="flex items-center gap-3 border-b pb-4" style={{ borderColor: 'var(--color-border)' }}>
            <Button
              id="btn-back-overview-settings"
              variant="ghost"
              size="sm"
              icon={<ChevronLeft size={14} />}
              onClick={() => navigate(`/projects/${project.id}`)}
            >
              Back to Overview
            </Button>
            <div className="h-6 w-px" style={{ background: 'var(--color-border)' }} />
            <div>
              <h2 className="text-xl font-bold tracking-tight">{project.name} Settings</h2>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Configure parameters, roles, external connections, and AI Copilot defaults.
              </p>
            </div>
          </div>

          {/* Success Banner */}
          {saveSuccess && (
            <div
              className="flex items-center gap-2 rounded-[var(--radius-sm)] px-4 py-3 text-sm border animate-fadeIn"
              style={{
                background: 'var(--color-success)/10',
                borderColor: 'var(--color-success)/30',
                color: 'var(--color-success)',
              }}
            >
              <CheckCircle2 size={16} />
              Project configuration updated.
            </div>
          )}

          {/* Layout Columns */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
            {/* Tabs List */}
            <div className="flex flex-row md:flex-col overflow-x-auto md:overflow-visible gap-1 pb-2 md:pb-0 border-b md:border-b-0 md:border-r" style={{ borderColor: 'var(--color-border)' }} role="tablist">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  id={`settings-tab-${tab.id}`}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex items-center gap-2.5 px-4 py-2.5 rounded-[var(--radius-sm)] text-sm font-medium transition-all cursor-pointer whitespace-nowrap md:mr-4',
                    activeTab === tab.id
                      ? tab.id === 'archive-delete'
                        ? 'bg-[var(--color-error)]/10 text-[var(--color-error)]'
                        : 'bg-[var(--color-accent-teal)]/10 text-[var(--color-accent-teal)]'
                      : 'text-[var(--color-text-muted)] hover:bg-[var(--color-bg-card)] hover:text-[var(--color-text-primary)]',
                  )}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Right Card Panel */}
            <div
              className="md:col-span-3 rounded-[var(--radius-md)] border p-6"
              style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
            >
              {/* ── GENERAL TAB ── */}
              {activeTab === 'general' && (
                <form id="proj-settings-general" onSubmit={handleSaveGeneral} className="flex flex-col gap-6">
                  <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent-teal)' }}>General Specifications</h3>
                  
                  <div className="flex flex-col gap-4">
                    <Input
                      id="sett-proj-name"
                      label="Project Name"
                      required
                      value={generalForm.name}
                      onChange={(e) => setGeneralForm({ ...generalForm, name: e.target.value })}
                    />
                    <Textarea
                      id="sett-proj-desc"
                      label="Description"
                      rows={3}
                      value={generalForm.description}
                      onChange={(e) => setGeneralForm({ ...generalForm, description: e.target.value })}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Select
                        id="sett-proj-status"
                        label="Status"
                        options={[
                          { value: 'Active', label: 'Active' },
                          { value: 'Planning', label: 'Planning' },
                          { value: 'Completed', label: 'Completed' },
                          { value: 'Archived', label: 'Archived' },
                        ]}
                        value={generalForm.status}
                        onChange={(e) => setGeneralForm({ ...generalForm, status: e.target.value as ProjectStatus })}
                      />
                      <Select
                        id="sett-proj-priority"
                        label="Priority"
                        options={[
                          { value: 'Low', label: 'Low' },
                          { value: 'Medium', label: 'Medium' },
                          { value: 'High', label: 'High' },
                          { value: 'Critical', label: 'Critical' },
                        ]}
                        value={generalForm.priority}
                        onChange={(e) => setGeneralForm({ ...generalForm, priority: e.target.value as ProjectPriority })}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <Input
                        id="sett-proj-client"
                        label="Client Name"
                        value={generalForm.clientName}
                        onChange={(e) => setGeneralForm({ ...generalForm, clientName: e.target.value })}
                      />
                      <Input
                        id="sett-proj-start"
                        label="Start Date"
                        type="date"
                        value={generalForm.startDate}
                        onChange={(e) => setGeneralForm({ ...generalForm, startDate: e.target.value })}
                      />
                      <Input
                        id="sett-proj-end"
                        label="Expected End Date"
                        type="date"
                        value={generalForm.expectedEndDate}
                        onChange={(e) => setGeneralForm({ ...generalForm, expectedEndDate: e.target.value })}
                      />
                    </div>

                    <LogoUpload
                      value={generalForm.logo}
                      onChange={(logo) => setGeneralForm({ ...generalForm, logo: logo || '' })}
                      orgName={generalForm.name}
                    />
                  </div>

                  <div className="flex justify-end pt-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
                    <Button id="btn-save-general" type="submit" variant="primary" loading={saving} icon={<Save size={14} />}>
                      Save Changes
                    </Button>
                  </div>
                </form>
              )}

              {/* ── MEMBERS TAB ── */}
              {activeTab === 'members' && (
                <div className="flex flex-col gap-6">
                  <div className="flex justify-between items-start sm:items-center flex-col sm:flex-row gap-4">
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent-teal)' }}>Project Access Control</h3>
                      <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>Assigned users and roles active inside this project's workspace.</p>
                    </div>
                    <Button variant="primary" size="sm" onClick={() => setIsInviteModalOpen(true)}>
                      Invite Member
                    </Button>
                  </div>

                  <div className="flex flex-col gap-3">
                    {project.teamMembers.map((member) => (
                      <div key={member.id} className="p-3 rounded border flex items-center justify-between" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}>
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full bg-[var(--color-accent-teal)]/10 text-[var(--color-accent-teal)] flex items-center justify-center font-bold text-xs">
                            {member.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>{member.name}</p>
                            <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>{member.role}</span>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" className="text-[var(--color-error)] hover:bg-[var(--color-error)]/10 text-[10px]">Remove</Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── INTEGRATIONS TAB ── */}
              {activeTab === 'integrations' && (
                <div className="flex flex-col gap-6">
                  <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent-teal)' }}>Connected Channels</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {['Google Meet', 'Zoom', 'Jira', 'Slack', 'GitHub'].map((service) => (
                      <div key={service} className="p-4 rounded-[var(--radius-md)] border flex flex-col justify-between gap-4" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}>
                        <div>
                          <h4 className="text-xs font-bold" style={{ color: 'var(--color-text-primary)' }}>{service}</h4>
                          <p className="text-[10px] mt-1" style={{ color: 'var(--color-text-muted)' }}>Synch activities, logs and tokens directly to your project cockpit.</p>
                        </div>
                        <div className="flex justify-end">
                          <Button variant="secondary" size="sm">Configure</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── AI SETTINGS TAB ── */}
              {activeTab === 'ai-settings' && (() => {
                const aiRes = AiGatewayService.getProjectAIResolution(project.id);
                return (
                  <div className="flex flex-col gap-6 animate-fadeIn">
                    <div className="flex items-center gap-2">
                      <BrainCircuit size={18} style={{ color: 'var(--color-accent-teal)' }} />
                      <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent-teal)' }}>Project AI Configuration</h3>
                    </div>

                    <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-4 bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider">Configuration Source</span>
                          <p className="text-sm font-bold text-[var(--color-text-primary)] mt-0.5">{aiRes.configurationSource}</p>
                        </div>
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                          ● {aiRes.status}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--color-text-secondary)]">
                        This project automatically inherits and uses the centrally configured EchoAI platform providers. Project users do not enter separate API keys.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-primary)] flex flex-col gap-2" style={{ borderColor: 'var(--color-border)' }}>
                        <span className="text-[10px] font-bold text-[var(--color-text-muted)] uppercase tracking-wider">LLM Provider</span>
                        <h4 className="text-sm font-bold text-[var(--color-accent-teal)]">{aiRes.llmProvider.name}</h4>
                        <div className="flex items-center justify-between text-xs mt-1 pt-2 border-t" style={{ borderColor: 'var(--color-border)' }}>
                          <span className="text-[var(--color-text-muted)]">Model:</span>
                          <span className="font-mono text-[var(--color-text-primary)] font-bold">{aiRes.llmProvider.model}</span>
                        </div>
                      </div>

                      <div className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-primary)] flex flex-col gap-2" style={{ borderColor: 'var(--color-border)' }}>
                        <span className="text-[10px] font-bold text-[var(--color-text-muted)] uppercase tracking-wider">Speech Provider</span>
                        <h4 className="text-sm font-bold text-[var(--color-accent-violet)]">{aiRes.speechProvider.name}</h4>
                        <div className="flex items-center justify-between text-xs mt-1 pt-2 border-t" style={{ borderColor: 'var(--color-border)' }}>
                          <span className="text-[var(--color-text-muted)]">Model:</span>
                          <span className="font-mono text-[var(--color-text-primary)] font-bold">{aiRes.speechProvider.model}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* ── ARCHIVE & DELETE TAB ── */}
              {activeTab === 'archive-delete' && (
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-2 text-[var(--color-error)]">
                    <AlertTriangle size={16} />
                    <h3 className="text-sm font-semibold uppercase tracking-wider">Danger Zone</h3>
                  </div>

                  <div className="flex flex-col gap-4">
                    {/* Archive block */}
                    <div className="p-4 rounded border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}>
                      <div>
                        <h4 className="text-xs font-bold" style={{ color: 'var(--color-text-primary)' }}>
                          {project.status === 'Archived' ? 'Restore Project' : 'Archive Project'}
                        </h4>
                        <p className="text-[10px] mt-1" style={{ color: 'var(--color-text-muted)' }}>
                          {project.status === 'Archived'
                            ? 'Bring this project back online to enable updates, meetings, and AI chat indexing.'
                            : 'Set this project as read-only. It will remain searchable but files and settings cannot be altered.'}
                        </p>
                      </div>
                      <Button variant="secondary" size="sm" icon={<Archive size={13} />} onClick={handleToggleArchive}>
                        {project.status === 'Archived' ? 'Restore Project' : 'Archive Project'}
                      </Button>
                    </div>

                    {/* Delete block */}
                    <div className="p-4 rounded border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4" style={{ borderColor: 'var(--color-error)/30', background: 'var(--color-error)/5' }}>
                      <div>
                        <h4 className="text-xs font-bold text-[var(--color-error)]">Delete Project</h4>
                        <p className="text-[10px] mt-1" style={{ color: 'var(--color-text-muted)' }}>Permanently delete this project and erase all requirements, decisions, risks, and chat logs.</p>
                      </div>
                      <Button variant="danger" size="sm" icon={<Trash2 size={13} />} onClick={handleDelete}>
                        Delete Project
                      </Button>
                    </div>
                  </div>
                </div>
              )}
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
