// ── DecisionsDashboardPage ────────────────────────────────────────────────────
// Route: /projects/:projectId/decisions

import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Compass,
  Search,
  Plus,
  ChevronLeft,
} from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import DecisionTable from '../../components/decision/DecisionTable';
import DecisionCard from '../../components/decision/DecisionCard';
import DecisionAnalytics from '../../components/decision/DecisionAnalytics';
import { AiFeatureWrapper } from '../../components/ui/AiFeatureWrapper';

import { useAppData } from '../../hooks/useAppData';
import {
  getDecisions,
  deleteDecision,
  submitDecisionApproval,
} from '../../api/decisions';
import { getProjectById } from '../../api/projects';
import type { Decision, DecisionType, DecisionStatus, DecisionPriority, DecisionSource } from '../../types/decisions';
import type { Project } from '../../types/projects';

const TYPES: DecisionType[] = ['Business', 'Technical', 'Architecture', 'Product', 'Security', 'Infrastructure', 'Compliance', 'Budget', 'Client'];
const STATUSES: DecisionStatus[] = ['Draft', 'Approved', 'Implemented', 'Rejected', 'Archived'];
const PRIORITIES: DecisionPriority[] = ['Low', 'Medium', 'High', 'Critical'];
const SOURCES: DecisionSource[] = ['Meeting', 'Manual', 'AI Suggested', 'Imported', 'Document'];

export default function DecisionsDashboardPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const [project, setProject] = useState<Project | null>(null);
  const [decisions, setDecisions] = useState<Decision[]>([]);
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

  // Load decisions list
  const loadDecisions = useCallback(async () => {
    if (!projectId) return;
    setLoading(true);
    try {
      const res = await getDecisions(projectId, {
        search,
        type: selectedType || undefined,
        status: selectedStatus || undefined,
        priority: selectedPriority || undefined,
        source: selectedSource || undefined,
        sortBy: sortBy as any,
        sortOrder,
      });
      setDecisions(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [projectId, search, selectedType, selectedStatus, selectedPriority, selectedSource, sortBy, sortOrder]);

  useEffect(() => {
    loadProject();
    loadDecisions();
  }, [loadProject, loadDecisions]);

  const handleDelete = async (id: string) => {
    if (confirm(`Are you sure you want to delete decision ${id}?`)) {
      await deleteDecision(id);
      loadDecisions();
    }
  };

  const handleApprove = async (id: string) => {
    const dec = decisions.find((d) => d.id === id);
    if (!dec) return;
    const pendingStep = dec.approvals.find((s) => s.decision === 'Pending');
    if (pendingStep) {
      await submitDecisionApproval(id, pendingStep.id, 'Approved', 'Auto-signed via quick dashboard action.');
      loadDecisions();
    } else {
      alert('No pending signature milestones.');
    }
  };

  const handleReject = async (id: string) => {
    const dec = decisions.find((d) => d.id === id);
    if (!dec) return;
    const pendingStep = dec.approvals.find((s) => s.decision === 'Pending');
    if (pendingStep) {
      await submitDecisionApproval(id, pendingStep.id, 'Rejected', 'Rejected via dashboard check.');
      loadDecisions();
    } else {
      alert('No pending signature milestones.');
    }
  };

  const handleExportSimulate = () => {
    alert('Simulating decisions export... Generated DECISION_MANIFEST.pdf file saved to artifacts.');
  };

  // Compile totals for metrics
  const totalCount = decisions.length;
  const rejectedCount = decisions.filter((d) => d.status === 'Rejected' || d.status === 'Archived').length;
  const highImpactCount = decisions.filter((d) => d.impactScore > 75).length;
  const aiSuggestedCount = decisions.filter((d) => d.source === 'AI Suggested').length;

  const typeCounts: Record<string, number> = {};
  const sourceCounts: Record<string, number> = {};

  // Default initializers for stability index counts
  TYPES.forEach((t) => (typeCounts[t] = 0));
  SOURCES.forEach((src) => (sourceCounts[src] = 0));

  decisions.forEach((d) => {
    if (d.type) typeCounts[d.type] = (typeCounts[d.type] || 0) + 1;
    if (d.source) sourceCounts[d.source] = (sourceCounts[d.source] || 0) + 1;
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
                id="btn-dec-back-to-project"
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
                  Decision Intelligence Cockpit
                </h2>
                {project && (
                  <p className="text-xs mt-1 text-[var(--color-text-muted)]">
                    Knowledge asset catalog for <strong>{project.name}</strong>.
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Button
                variant="secondary"
                size="sm"
                onClick={handleExportSimulate}
              >
                Export Decisions Manifest
              </Button>
              <Button
                variant="primary"
                size="sm"
                icon={<Plus size={13} />}
                onClick={() => navigate(`/projects/${projectId}/decisions/new`)}
              >
                New Decision
              </Button>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <AiFeatureWrapper features={['Decision Extraction', 'Impact Analysis', 'Alternative Generation', 'Consensus Tracking']}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1 bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Total Decisions</span>
                <p className="text-xl font-bold tracking-tight">{totalCount}</p>
              </div>

              <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1 bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">High Impact</span>
                <p className="text-xl font-bold tracking-tight text-[#E11D48]">{highImpactCount}</p>
              </div>

              <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1 bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">AI Suggested</span>
                <p className="text-xl font-bold tracking-tight text-[var(--color-accent-teal)]">{aiSuggestedCount}</p>
              </div>

              <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1 bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Rejected / Archived</span>
                <p className="text-xl font-bold tracking-tight text-[var(--color-error)]">{rejectedCount}</p>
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
                    id="dec-search-text"
                    type="text"
                    placeholder="AI Search decisions by keyword, owner, or alternatives..."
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
                      {mode === 'table' ? 'Table Grid' : mode === 'cards' ? 'Cards View' : 'AI Analytics'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dropdown Filters (only visible for grid lists) */}
              {viewMode !== 'analytics' && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <Select
                    id="select-dec-type"
                    placeholder="Decision Type"
                    options={TYPES.map((t) => ({ value: t, label: t }))}
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                  />

                  <Select
                    id="select-dec-status"
                    placeholder="Select Status"
                    options={STATUSES.map((s) => ({ value: s, label: s }))}
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                  />

                  <Select
                    id="select-dec-priority"
                    placeholder="Select Priority"
                    options={PRIORITIES.map((p) => ({ value: p, label: p }))}
                    value={selectedPriority}
                    onChange={(e) => setSelectedPriority(e.target.value)}
                  />

                  <Select
                    id="select-dec-source"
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
            ) : decisions.length === 0 ? (
              <div className="text-center p-16 border rounded-[var(--radius-lg)] bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
                <Compass size={40} className="mx-auto mb-3 opacity-30 text-[var(--color-text-muted)]" />
                <p className="font-semibold text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  No decisions found
                </p>
                <p className="text-xs mt-1 text-[var(--color-text-muted)]">
                  Try adjusting filters or formulate a new design choice.
                </p>
              </div>
            ) : viewMode === 'table' ? (
              <DecisionTable
                decisions={decisions}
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
                {decisions.map((dec) => (
                  <DecisionCard key={dec.id} decision={dec} />
                ))}
              </div>
            ) : (
              <DecisionAnalytics
                decisions={decisions}
                typeCounts={typeCounts}
                sourceCounts={sourceCounts}
              />
            )}
          </AiFeatureWrapper>

        </main>
      </div>
    </div>
  );
}
