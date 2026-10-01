// ── Risks Dashboard Page ──────────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ShieldAlert, Search, Sparkles, Plus, Download, LayoutGrid, List, ChevronRight, RefreshCw,
} from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import { getRisks } from '../../api/risks';
import type { Risk, RiskStatus, RiskType, RiskSource, RiskSeverity } from '../../types/risks';
import RiskSummaryCards from '../../components/risk/RiskSummaryCards';
import RiskTable from '../../components/risk/RiskTable';
import RiskCard from '../../components/risk/RiskCard';
import { AiFeatureWrapper } from '../../components/ui/AiFeatureWrapper';

type ViewMode = 'table' | 'cards';

export default function RisksDashboardPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const pid = projectId ?? 'prj_001';

  const [risks, setRisks] = useState<Risk[]>([]);
  const [allRisks, setAllRisks] = useState<Risk[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<RiskStatus | ''>('');
  const [typeFilter, setTypeFilter] = useState<RiskType | ''>('');
  const [sourceFilter, setSourceFilter] = useState<RiskSource | ''>('');
  const [severityFilter, setSeverityFilter] = useState<RiskSeverity | ''>('');

  useEffect(() => {
    getRisks(pid).then((data) => {
      setAllRisks(data);
      setRisks(data);
      setLoading(false);
    });
  }, [pid]);

  useEffect(() => {
    let filtered = [...allRisks];
    if (statusFilter) filtered = filtered.filter((r) => r.status === statusFilter);
    if (typeFilter) filtered = filtered.filter((r) => r.category === typeFilter);
    if (sourceFilter) filtered = filtered.filter((r) => r.source === sourceFilter);
    if (severityFilter) filtered = filtered.filter((r) => r.severity === severityFilter);
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (r) => r.title.toLowerCase().includes(q) || r.id.toLowerCase().includes(q) || r.owner.toLowerCase().includes(q)
      );
    }
    setRisks(filtered);
  }, [statusFilter, typeFilter, sourceFilter, severityFilter, search, allRisks]);

  const selectStyle = {
    background: 'var(--color-bg-card)',
    color: 'var(--color-text-secondary)',
    border: '1px solid var(--color-border)',
  };

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />
        <div className="p-6 space-y-6 max-w-screen-xl mx-auto w-full">

          {/* Page Header */}
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="flex items-center gap-2 text-xs mb-1" style={{ color: 'var(--color-text-muted)' }}>
                <span>EchoAI Platform v2</span>
                <ChevronRight size={12} />
                <span style={{ color: '#ef4444' }}>Risk Intelligence</span>
              </div>
              <h1 className="text-2xl font-black" style={{ color: 'var(--color-text-primary)' }}>
                AI Risk Intelligence
              </h1>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                AI continuously monitors and detects project risks from meetings, requirements, decisions, and more.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => navigate(`/projects/${pid}/risks/heatmap`)}
                className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-semibold"
                style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-secondary)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                Heatmap
              </button>
              <button
                type="button"
                onClick={() => navigate(`/projects/${pid}/risks/predictions`)}
                className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-semibold"
                style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-secondary)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                Predictions
              </button>
              <button
                type="button"
                onClick={() => navigate(`/projects/${pid}/risks/register`)}
                className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-semibold"
                style={{ background: '#ef444420', color: '#ef4444', border: '1px solid #ef444430' }}
              >
                <ShieldAlert size={13} /> Register
              </button>
              <button
                type="button"
                className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-semibold"
                style={{ background: '#14b8a620', color: '#14b8a6', border: '1px solid #14b8a630' }}
              >
                <Plus size={13} /> Create Risk
              </button>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <RefreshCw size={20} className="animate-spin" style={{ color: 'var(--color-text-muted)' }} />
            </div>
          ) : (
            <AiFeatureWrapper features={['Risk Detection', 'Impact Prediction', 'Mitigation Strategy', 'Health Monitoring']}>
              {/* Summary Cards */}
              <RiskSummaryCards risks={allRisks} />

              {/* Search + Filters */}
              <div className="flex flex-wrap gap-3 items-center">
                {/* Search */}
                <div className="relative flex-1 min-w-[200px] max-w-sm">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-text-muted)' }} />
                  <input
                    type="text"
                    placeholder="Search risks..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-lg text-xs"
                    style={{ ...selectStyle, outline: 'none' }}
                  />
                </div>

                {/* AI Search */}
                <button
                  type="button"
                  className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-semibold"
                  style={{ background: '#8b5cf620', color: '#8b5cf6', border: '1px solid #8b5cf630' }}
                >
                  <Sparkles size={13} /> AI Search
                </button>

                {/* Filters */}
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as RiskStatus | '')}
                  className="text-xs px-3 py-2 rounded-lg cursor-pointer"
                  style={selectStyle}
                >
                  <option value="">All Status</option>
                  {['Open', 'Monitoring', 'Mitigating', 'Resolved', 'Closed'].map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>

                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value as RiskType | '')}
                  className="text-xs px-3 py-2 rounded-lg cursor-pointer"
                  style={selectStyle}
                >
                  <option value="">All Types</option>
                  {['Business', 'Technical', 'Security', 'Architecture', 'Budget', 'Timeline', 'Resource', 'Compliance', 'Infrastructure', 'Third Party', 'Client', 'Operational'].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>

                <select
                  value={sourceFilter}
                  onChange={(e) => setSourceFilter(e.target.value as RiskSource | '')}
                  className="text-xs px-3 py-2 rounded-lg cursor-pointer"
                  style={selectStyle}
                >
                  <option value="">All Sources</option>
                  {['AI', 'Meeting', 'Manual', 'Requirement', 'Decision', 'Sprint', 'GitHub', 'Jira'].map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>

                <select
                  value={severityFilter}
                  onChange={(e) => setSeverityFilter(e.target.value as RiskSeverity | '')}
                  className="text-xs px-3 py-2 rounded-lg cursor-pointer"
                  style={selectStyle}
                >
                  <option value="">All Severity</option>
                  {['Critical', 'High', 'Medium', 'Low'].map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>

                {/* View toggle */}
                <div className="ml-auto flex rounded-lg overflow-hidden border" style={{ borderColor: 'var(--color-border)' }}>
                  <button
                    type="button"
                    onClick={() => setViewMode('table')}
                    className="p-2 transition-colors"
                    style={{ background: viewMode === 'table' ? 'var(--color-bg-card)' : 'transparent', color: viewMode === 'table' ? '#14b8a6' : 'var(--color-text-muted)' }}
                  >
                    <List size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('cards')}
                    className="p-2 transition-colors"
                    style={{ background: viewMode === 'cards' ? 'var(--color-bg-card)' : 'transparent', color: viewMode === 'cards' ? '#14b8a6' : 'var(--color-text-muted)' }}
                  >
                    <LayoutGrid size={14} />
                  </button>
                </div>

                <button
                  type="button"
                  className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-semibold"
                  style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-muted)' }}
                >
                  <Download size={13} /> Export
                </button>
              </div>

              {/* Results count */}
              <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                Showing {risks.length} of {allRisks.length} risks
              </div>

              {/* Table or Cards */}
              {viewMode === 'table' ? (
                <RiskTable risks={risks} />
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {risks.map((risk) => (
                    <RiskCard key={risk.id} risk={risk} />
                  ))}
                </div>
              )}
            </AiFeatureWrapper>
          )}
        </div>
      </div>
    </div>
  );
}
