// ── RequirementsDashboardPage ────────────────────────────────────────────────
// Route: /projects/:projectId/requirements

import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Compass,
  Search,
  Plus,
  ChevronLeft,
  Sparkles,
} from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import RequirementTable from '../../components/requirement/RequirementTable';
import RequirementCard from '../../components/requirement/RequirementCard';
import RequirementAnalyticsCards from '../../components/requirement/RequirementAnalyticsCards';
import { AiFeatureWrapper } from '../../components/ui/AiFeatureWrapper';

import { useAppData } from '../../hooks/useAppData';
import {
  getRequirements,
  deleteRequirement,
  submitRequirementApproval,
} from '../../api/requirements';
import { getProjectById } from '../../api/projects';
import type { Requirement, RequirementType, RequirementStatus, RequirementPriority, RequirementSource } from '../../types/requirements';
import type { Project } from '../../types/projects';

const TYPES: RequirementType[] = ['Business', 'Functional', 'Non Functional', 'Technical', 'Integration', 'Compliance'];
const STATUSES: RequirementStatus[] = ['Draft', 'Review', 'Approved', 'Implemented', 'Testing', 'Completed', 'Rejected'];
const PRIORITIES: RequirementPriority[] = ['Low', 'Medium', 'High', 'Critical'];
const SOURCES: RequirementSource[] = ['AI Generated', 'Meeting', 'Manual', 'Imported', 'Document', 'Client'];

export default function RequirementsDashboardPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const [project, setProject] = useState<Project | null>(null);
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('');
  const [selectedSource, setSelectedSource] = useState('');
  const [sortBy, setSortBy] = useState('id');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Sub-view Toggle
  const [viewMode, setViewMode] = useState<'table' | 'cards' | 'analytics'>('table');

  // Load project
  const loadProject = useCallback(async () => {
    if (!projectId) return;
    try {
      const p = await getProjectById(projectId);
      setProject(p);
    } catch (e) {
      console.error(e);
    }
  }, [projectId]);

  // Load requirements list
  const loadRequirements = useCallback(async () => {
    if (!projectId) return;
    setLoading(true);
    try {
      const res = await getRequirements(projectId, {
        search,
        type: selectedType || undefined,
        status: selectedStatus || undefined,
        priority: selectedPriority || undefined,
        source: selectedSource || undefined,
        sortBy: sortBy as any,
        sortOrder,
      });
      setRequirements(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [projectId, search, selectedType, selectedStatus, selectedPriority, selectedSource, sortBy, sortOrder]);

  useEffect(() => {
    loadProject();
    loadRequirements();
  }, [loadProject, loadRequirements]);

  const handleDelete = async (id: string) => {
    if (confirm(`Are you sure you want to delete requirement ${id}?`)) {
      await deleteRequirement(id);
      loadRequirements();
    }
  };

  const handleApprove = async (id: string) => {
    const req = requirements.find((r) => r.id === id);
    if (!req) return;
    const pendingStep = req.approvals.find((s) => s.decision === 'Pending');
    if (pendingStep) {
      await submitRequirementApproval(id, pendingStep.id, 'Approved', 'Auto-signed via quick dashboard action.');
      loadRequirements();
    } else {
      alert('No pending signature milestones.');
    }
  };

  const handleReject = async (id: string) => {
    const req = requirements.find((r) => r.id === id);
    if (!req) return;
    const pendingStep = req.approvals.find((s) => s.decision === 'Pending');
    if (pendingStep) {
      await submitRequirementApproval(id, pendingStep.id, 'Rejected', 'Rejected via dashboard check.');
      loadRequirements();
    } else {
      alert('No pending signature milestones.');
    }
  };

  const handleImportSimulate = () => {
    alert('Simulating bulk specifications ingestion from JIRA backlog...');
  };

  // Compile totals for metrics
  const totalCount = requirements.length;
  const criticalCount = requirements.filter((r) => r.priority === 'Critical').length;
  const reviewCount = requirements.filter((r) => r.status === 'Review').length;
  const approvedCount = requirements.filter((r) => r.status === 'Approved').length;

  const typeCounts: Record<string, number> = {};
  const statusCounts: Record<string, number> = {};
  const priorityCounts: Record<string, number> = {};
  const sourceCounts: Record<string, number> = {};

  // Default initializers for stability index counts
  TYPES.forEach((t) => (typeCounts[t] = 0));
  STATUSES.forEach((s) => (statusCounts[s] = 0));
  PRIORITIES.forEach((p) => (priorityCounts[p] = 0));
  SOURCES.forEach((src) => (sourceCounts[src] = 0));

  requirements.forEach((r) => {
    if (r.type) typeCounts[r.type] = (typeCounts[r.type] || 0) + 1;
    if (r.status) statusCounts[r.status] = (statusCounts[r.status] || 0) + 1;
    if (r.priority) priorityCounts[r.priority] = (priorityCounts[r.priority] || 0) + 1;
    if (r.source) sourceCounts[r.source] = (sourceCounts[r.source] || 0) + 1;
  });

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}
    >
      <Sidebar org={MOCK_ORG} />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />

        <main className="flex-1 p-6 flex flex-col gap-6 max-w-7xl w-full mx-auto animate-fadeIn">
          
          {/* Top navigation row */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <Button
                id="btn-req-back-to-project"
                variant="ghost"
                size="sm"
                icon={<ChevronLeft size={14} />}
                onClick={() => navigate(`/projects/${projectId}`)}
              >
                Project Cockpit
              </Button>
              <div className="h-6 w-px" style={{ background: 'var(--color-border)' }} />
              <div>
                <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                  <Compass size={20} style={{ color: 'var(--color-accent-teal)' }} />
                  Requirement Intelligence
                </h2>
                {project && (
                  <p className="text-xs mt-1 text-[var(--color-text-muted)]">
                    Single Source of Truth specification matrix for <strong>{project.name}</strong>.
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Button
                variant="secondary"
                size="sm"
                icon={<Sparkles size={13} />}
                onClick={() => navigate(`/projects/${projectId}/requirements/change-requests`)}
              >
                Change Requests (AI Scope Alert)
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleImportSimulate}
              >
                Import Logs
              </Button>
              <Button
                variant="primary"
                size="sm"
                icon={<Plus size={13} />}
                onClick={() => navigate(`/projects/${projectId}/requirements/new`)}
              >
                New Spec
              </Button>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <AiFeatureWrapper features={['AI Requirement Extraction', 'Scope Change Detection', 'Impact Analysis', 'Automated PRDs']}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1 bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Total Specs</span>
                <p className="text-xl font-bold tracking-tight">{totalCount}</p>
              </div>

              <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1 bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Under BA Review</span>
                <p className="text-xl font-bold tracking-tight text-[#3B82F6]">{reviewCount}</p>
              </div>

              <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1 bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Approved Sign-offs</span>
                <p className="text-xl font-bold tracking-tight text-[var(--color-success)]">{approvedCount}</p>
              </div>

              <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1 bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Critical Paths</span>
                <p className="text-xl font-bold tracking-tight text-[var(--color-error)]">{criticalCount}</p>
              </div>
            </div>

            {/* Filter Toolbar bar */}
            <div
              className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-4"
              style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
            >
              <div className="flex flex-col lg:flex-row items-center gap-4">
                {/* Search */}
                <div className="relative w-full lg:flex-1">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
                  />
                  <input
                    id="req-search-text"
                    type="text"
                    placeholder="AI Context Search requirements by ID, title description, or owner initials..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-sm rounded border outline-none bg-[var(--color-bg-secondary)]"
                    style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
                  />
                </div>

                {/* View Selector Buttons */}
                <div className="flex items-center gap-1.5 border rounded p-1 bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                  {(['table', 'cards', 'analytics'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setViewMode(mode)}
                      className="px-3 py-1.5 rounded text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer"
                      style={{
                        background: viewMode === mode ? 'var(--color-bg-card)' : 'transparent',
                        color: viewMode === mode ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
                        boxShadow: viewMode === mode ? '0 2px 8px rgba(0,0,0,0.2)' : 'none',
                      }}
                    >
                      {mode === 'table' ? 'Table Grid' : mode === 'cards' ? 'Spec Cards' : 'AI Analytics'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dropdown Filters (only visible for grid lists) */}
              {viewMode !== 'analytics' && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <Select
                    id="select-type"
                    placeholder="Requirement Type"
                    options={TYPES.map((t) => ({ value: t, label: t }))}
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                  />

                  <Select
                    id="select-status"
                    placeholder="Select Status"
                    options={STATUSES.map((s) => ({ value: s, label: s }))}
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                  />

                  <Select
                    id="select-priority"
                    placeholder="Select Priority"
                    options={PRIORITIES.map((p) => ({ value: p, label: p }))}
                    value={selectedPriority}
                    onChange={(e) => setSelectedPriority(e.target.value)}
                  />

                  <Select
                    id="select-source"
                    placeholder="Source Origin"
                    options={SOURCES.map((src) => ({ value: src, label: src }))}
                    value={selectedSource}
                    onChange={(e) => setSelectedSource(e.target.value)}
                  />
                </div>
              )}
            </div>

            {/* Workspace Views */}
            {loading ? (
              <div className="flex justify-center py-16">
                <div className="w-10 h-10 rounded-full border-4 border-[var(--color-accent-teal)]/20 border-t-[var(--color-accent-teal)] animate-spin" />
              </div>
            ) : requirements.length === 0 ? (
              <div className="text-center p-16 border rounded-[var(--radius-lg)] bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
                <Compass size={40} className="mx-auto mb-3 opacity-30 text-[var(--color-text-muted)]" />
                <p className="font-semibold text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  No requirements discovered
                </p>
                <p className="text-xs mt-1 text-[var(--color-text-muted)]">
                  Try refining search queries or ingest meeting transcripts to trigger automated discovery.
                </p>
              </div>
            ) : viewMode === 'table' ? (
              <RequirementTable
                requirements={requirements}
                sortBy={sortBy}
                sortOrder={sortOrder}
                onSort={(field) => {
                  const nextOrder = sortBy === field && sortOrder === 'asc' ? 'desc' : 'asc';
                  setSortBy(field);
                  setSortOrder(nextOrder);
                }}
                onDelete={handleDelete}
                onApprove={handleApprove}
                onReject={handleReject}
              />
            ) : viewMode === 'cards' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {requirements.map((req) => (
                  <RequirementCard key={req.id} requirement={req} />
                ))}
              </div>
            ) : (
              <RequirementAnalyticsCards
                totalCount={totalCount}
                typeCounts={typeCounts}
                statusCounts={statusCounts}
                sourceCounts={sourceCounts}
              />
            )}
          </AiFeatureWrapper>

        </main>
      </div>
    </div>
  );
}
