// ── Project Health Page (Main Hub) ────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import {
  Activity, RefreshCw, Download, ChevronRight,
  TrendingUp, TrendingDown, Minus, Sparkles, AlertTriangle, CheckCircle,
} from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import {
  getProjectHealth,
  getRootCauses,
  getHealthBreakdown,
  getExecutiveSummary,
  getWhatChanged,
  getHealthGraph,
  SIMULATOR_ACTIONS,
} from '../../api/health';
import type {
  ProjectHealth,
  RootCause,
  HealthBreakdownItem,
  ExecutiveSummary,
  WhatChangedData,
  HealthGraphData,
  CompareMode,
} from '../../types/health';
import CircularHealthMeter from '../../components/health/CircularHealthMeter';
import HealthDimensionCard from '../../components/health/HealthDimensionCard';
import RootCauseCard from '../../components/health/RootCauseCard';
import HealthBreakdownCard from '../../components/health/HealthBreakdownCard';
import ExecutiveReportCard from '../../components/health/ExecutiveReportCard';
import WhatChangedPanel from '../../components/health/WhatChangedPanel';
import SimulatorPanel from '../../components/health/SimulatorPanel';
import HealthKnowledgeGraph from '../../components/health/HealthKnowledgeGraph';
import { AiFeatureWrapper } from '../../components/ui/AiFeatureWrapper';
import HelpIcon from '../../components/help/HelpIcon';

const TABS = [
  { id: 'dashboard',  label: 'Dashboard',      icon: Activity },
  { id: 'rootcause',  label: 'Root Cause',      icon: Sparkles },
  { id: 'breakdown',  label: 'Health Breakdown', icon: ChevronRight },
  { id: 'executive',  label: 'Executive Summary', icon: Download },
  { id: 'whatchanged',label: 'What Changed',    icon: TrendingDown },
  { id: 'simulator',  label: 'Simulator',       icon: RefreshCw },
  { id: 'graph',      label: 'Health Graph',    icon: Activity },
] as const;

type TabId = (typeof TABS)[number]['id'];

function gradeColor(score: number) {
  if (score >= 85) return '#22c55e';
  if (score >= 70) return '#14b8a6';
  if (score >= 50) return '#f59e0b';
  return '#ef4444';
}

export default function ProjectHealthPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const hashTab = (location.hash.replace('#', '') as TabId) || 'dashboard';
  const [activeTab, setActiveTab] = useState<TabId>(hashTab);
  const [refreshing, setRefreshing] = useState(false);

  const [health, setHealth] = useState<ProjectHealth | null>(null);
  const [rootCauses, setRootCauses] = useState<RootCause[]>([]);
  const [breakdown, setBreakdown] = useState<HealthBreakdownItem[]>([]);
  const [executive, setExecutive] = useState<ExecutiveSummary | null>(null);
  const [whatChanged, setWhatChanged] = useState<WhatChangedData | null>(null);
  const [compareMode, setCompareMode] = useState<CompareMode>('yesterday');
  const [graphData, setGraphData] = useState<HealthGraphData | null>(null);

  const pid = projectId ?? 'prj_001';

  useEffect(() => {
    Promise.all([
      getProjectHealth(pid),
      getRootCauses(pid),
      getHealthBreakdown(pid),
      getExecutiveSummary(pid),
      getWhatChanged(pid, compareMode),
      getHealthGraph(pid),
    ]).then(([h, rc, bd, ex, wc, gd]) => {
      setHealth(h);
      setRootCauses(rc);
      setBreakdown(bd);
      setExecutive(ex);
      setWhatChanged(wc);
      setGraphData(gd);
    });
  }, [pid]);

  useEffect(() => {
    getWhatChanged(pid, compareMode).then(setWhatChanged);
  }, [compareMode, pid]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await getProjectHealth(pid).then(setHealth);
    setTimeout(() => setRefreshing(false), 800);
  };

  const switchTab = (tab: TabId) => {
    setActiveTab(tab);
    navigate(`#${tab}`, { replace: true });
  };

  if (!health) {
    return (
      <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
        <Sidebar org={MOCK_ORG} />
        <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
          <DashboardHeader org={MOCK_ORG} />
          <div className="flex items-center justify-center h-64">
            <RefreshCw size={20} className="animate-spin" style={{ color: 'var(--color-text-muted)' }} />
          </div>
        </div>
      </div>
    );
  }

  const positive = rootCauses.filter((r) => r.signal === 'positive');
  const negative = rootCauses.filter((r) => r.signal === 'negative');

  const lastUpdated = new Date(health.lastUpdated).toLocaleString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  });

  const TrendIcon =
    health.trend === 'up' ? TrendingUp :
    health.trend === 'down' ? TrendingDown : Minus;
  const trendColor =
    health.trend === 'up' ? '#22c55e' :
    health.trend === 'down' ? '#ef4444' : '#6b7280';

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />
        <div className="p-6 space-y-6 max-w-screen-xl mx-auto w-full">

        {/* ── Page Header ─────────────────────────────────────────────────── */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-2 text-xs mb-1" style={{ color: 'var(--color-text-muted)' }}>
              <span>{health.projectName}</span>
              <ChevronRight size={12} />
              <span style={{ color: '#14b8a6' }}>Project Health Engine</span>
            </div>
            <h1 className="text-2xl font-black flex items-center" style={{ color: 'var(--color-text-primary)' }}>
              AI Project Health
              <HelpIcon topicId="project-health" context={{ projectName: health.projectName, currentValue: health.overallScore }} />
            </h1>
            <div className="flex items-center gap-4 mt-1 text-xs flex-wrap" style={{ color: 'var(--color-text-muted)' }}>
              <span className="px-2 py-0.5 rounded-full" style={{ background: '#14b8a615', color: '#14b8a6' }}>
                {health.currentSprint}
              </span>
              <span>Last updated: {lastUpdated}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => navigate(`/projects/${pid}/health/history`)}
              className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-semibold transition-all hover:opacity-90"
              style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-secondary)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              History
            </button>
            <button
              type="button"
              onClick={() => navigate(`/projects/${pid}/health/predictions`)}
              className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-semibold transition-all hover:opacity-90"
              style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-secondary)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              Predictions
            </button>
            <button
              type="button"
              onClick={() => navigate(`/projects/${pid}/health/recommendations`)}
              className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-semibold transition-all hover:opacity-90"
              style={{ background: '#14b8a620', color: '#14b8a6', border: '1px solid #14b8a630' }}
            >
              Recommendations
            </button>
            <button
              type="button"
              onClick={handleRefresh}
              className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-semibold transition-all"
              style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-secondary)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <RefreshCw size={13} className={refreshing ? 'animate-spin' : ''} />
              {refreshing ? 'Refreshing…' : 'Refresh AI'}
            </button>
          </div>
        </div>

        <AiFeatureWrapper features={['Project Health Scoring', 'Root Cause Analysis', 'Executive Summaries', 'Health Prediction Simulator']}>
          {/* ── Hero Health Card ─────────────────────────────────────────────── */}
          <div
            className="rounded-2xl border p-6"
            style={{
              background: 'var(--color-bg-secondary)',
              borderColor: `${gradeColor(health.overallScore)}30`,
            }}
          >
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              <div className="flex flex-col items-center gap-3">
                <CircularHealthMeter
                  score={health.overallScore}
                  grade={health.grade}
                  previousScore={health.previousScore}
                  size={200}
                  animated
                  showLabel
                />
                <div className="flex items-center gap-1.5 text-xs" style={{ color: trendColor }}>
                  <TrendIcon size={14} />
                  <span>
                    {health.trend === 'up' ? 'Improving' : health.trend === 'down' ? 'Declining' : 'Stable'}
                    {' vs previous score'}
                  </span>
                </div>
              </div>

              <div className="flex-1 space-y-4">
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                  {health.aiSummary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: '#22c55e' }}>
                      <CheckCircle size={13} /> Key Wins
                    </div>
                    {health.keyWins.map((w, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                        <span style={{ color: '#22c55e' }}>•</span>
                        {w}
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: '#ef4444' }}>
                      <AlertTriangle size={13} /> Key Concerns
                    </div>
                    {health.keyConcerns.map((c, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                        <span style={{ color: '#ef4444' }}>•</span>
                        {c}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Tabs ────────────────────────────────────────────────────────── */}
          <div className="flex gap-1 flex-wrap">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => switchTab(tab.id)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold transition-all"
                style={{
                  background: activeTab === tab.id ? '#14b8a6' : 'rgba(255,255,255,0.05)',
                  color: activeTab === tab.id ? '#fff' : 'var(--color-text-muted)',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* ── Dashboard Tab ────────────────────────────────────────────────── */}
          {activeTab === 'dashboard' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {health.dimensions.map((dim) => (
                <HealthDimensionCard key={dim.id} dimension={dim} />
              ))}
            </div>
          )}

          {/* ── Root Cause Tab ───────────────────────────────────────────────── */}
          {activeTab === 'rootcause' && (
            <div className="space-y-6">
              <div
                className="px-4 py-3 rounded-xl text-xs flex items-start gap-2"
                style={{ background: '#14b8a610', color: '#14b8a6' }}
              >
                <Sparkles size={14} className="shrink-0 mt-0.5" />
                <span>
                  AI has analyzed all meetings, requirements, decisions, and risks to identify the root causes behind the current health score.
                  Every finding is backed by evidence.
                </span>
              </div>
              {negative.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold flex items-center gap-2" style={{ color: '#ef4444' }}>
                    <AlertTriangle size={15} /> Negative Signals ({negative.length})
                  </h3>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {negative.map((rc) => <RootCauseCard key={rc.id} rootCause={rc} />)}
                  </div>
                </div>
              )}
              {positive.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold flex items-center gap-2" style={{ color: '#22c55e' }}>
                    <CheckCircle size={15} /> Positive Signals ({positive.length})
                  </h3>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {positive.map((rc) => <RootCauseCard key={rc.id} rootCause={rc} />)}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── Health Breakdown Tab ─────────────────────────────────────────── */}
          {activeTab === 'breakdown' && (
            <div className="space-y-3">
              <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                Click any dimension to expand detailed AI analysis, supporting evidence, and recommendations.
              </p>
              {breakdown.map((item) => (
                <HealthBreakdownCard key={item.id} item={item} />
              ))}
            </div>
          )}

          {/* ── Executive Summary Tab ────────────────────────────────────────── */}
          {activeTab === 'executive' && executive && (
            <ExecutiveReportCard summary={executive} />
          )}

          {/* ── What Changed Tab ─────────────────────────────────────────────── */}
          {activeTab === 'whatchanged' && whatChanged && (
            <WhatChangedPanel
              data={whatChanged}
              compareMode={compareMode}
              onModeChange={setCompareMode}
            />
          )}

          {/* ── Simulator Tab ────────────────────────────────────────────────── */}
          {activeTab === 'simulator' && (
            <div className="space-y-4">
              <div
                className="px-4 py-3 rounded-xl text-xs flex items-start gap-2"
                style={{ background: '#6366f110', color: '#6366f1' }}
              >
                <RefreshCw size={14} className="shrink-0 mt-0.5" />
                <span>
                  Use the simulator to model "what if" scenarios. Select one or more actions and run the simulation to see the projected health score, timeline impact, cost, and risk reduction.
                </span>
              </div>
              <SimulatorPanel
                projectId={pid}
                currentScore={health.overallScore}
                actions={SIMULATOR_ACTIONS}
              />
            </div>
          )}

          {/* ── Health Graph Tab ─────────────────────────────────────────────── */}
          {activeTab === 'graph' && graphData && (
            <HealthKnowledgeGraph data={graphData} />
          )}
        </AiFeatureWrapper>
        </div>
      </div>
    </div>
  );
}
