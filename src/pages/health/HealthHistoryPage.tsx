// ── Health History Page ────────────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import { getHealthHistory } from '../../api/health';
import type { HealthHistoryData, HistoryRange } from '../../types/health';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import HealthTimelineWidget from '../../components/health/HealthTimelineWidget';
import TrendSparkline from '../../components/health/TrendSparkline';

const RANGES: { id: HistoryRange; label: string }[] = [
  { id: 'daily',   label: 'Daily' },
  { id: 'weekly',  label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
  { id: 'sprint',  label: 'Sprint' },
  { id: 'release', label: 'Release' },
];

const DIMENSION_COLORS: Record<string, string> = {
  timeline: '#14b8a6',
  scope: '#6366f1',
  requirements: '#f59e0b',
  decisions: '#8b5cf6',
  risks: '#ef4444',
  resources: '#22c55e',
  quality: '#14b8a6',
  budget: '#f97316',
  sprint: '#6366f1',
  documentation: '#94a3b8',
  stakeholder: '#22c55e',
  dependencies: '#f97316',
};

export default function HealthHistoryPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const pid = projectId ?? 'prj_001';

  const [range, setRange] = useState<HistoryRange>('weekly');
  const [data, setData] = useState<HealthHistoryData | null>(null);

  useEffect(() => {
    getHealthHistory(pid, range).then(setData);
  }, [pid, range]);

  if (!data) {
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

  const trendPoints = data.overallTrend;
  const trendMin = Math.min(...trendPoints);
  const trendMax = Math.max(...trendPoints);

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />
        <div className="p-6 space-y-6 max-w-screen-xl mx-auto w-full">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate(`/projects/${pid}/health`)}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors hover:bg-white/10"
              style={{ background: 'rgba(255,255,255,0.06)' }}
            >
              <ArrowLeft size={16} color="var(--color-text-secondary)" />
            </button>
            <div>
              <h1 className="text-xl font-black" style={{ color: 'var(--color-text-primary)' }}>
                Health Timeline
              </h1>
              <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
                Historical health events and AI explanations
              </p>
            </div>
          </div>
          <div className="flex gap-1.5">
            {RANGES.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRange(r.id)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                style={{
                  background: range === r.id ? '#14b8a6' : 'rgba(255,255,255,0.06)',
                  color: range === r.id ? '#fff' : 'var(--color-text-muted)',
                }}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Overall trend chart */}
        <div
          className="rounded-2xl border p-6"
          style={{ background: 'var(--color-bg-secondary)', borderColor: 'rgba(255,255,255,0.06)' }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
              Overall Health Trend
            </h3>
            <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--color-text-muted)' }}>
              <span>Min: <span className="font-bold" style={{ color: '#ef4444' }}>{trendMin}</span></span>
              <span>Max: <span className="font-bold" style={{ color: '#22c55e' }}>{trendMax}</span></span>
              <span>Current: <span className="font-bold" style={{ color: '#14b8a6' }}>{trendPoints[trendPoints.length - 1]}</span></span>
            </div>
          </div>
          <div className="rounded-xl p-4" style={{ background: 'rgba(255,255,255,0.03)' }}>
            <TrendSparkline
              data={trendPoints}
              color="#14b8a6"
              width={900}
              height={80}
              showArea
            />
          </div>

          {/* Score labels */}
          <div className="flex justify-between mt-2 text-xs" style={{ color: 'var(--color-text-muted)' }}>
            {trendPoints.map((s, i) => (
              <span key={i}>{s}</span>
            ))}
          </div>
        </div>

        {/* Dimension heatmap */}
        <div
          className="rounded-2xl border p-6"
          style={{ background: 'var(--color-bg-secondary)', borderColor: 'rgba(255,255,255,0.06)' }}
        >
          <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--color-text-primary)' }}>
            Dimension Trends
          </h3>
          <div className="space-y-3">
            {Object.entries(data.dimensionTrends).map(([dim, trend]) => {
              const color = DIMENSION_COLORS[dim] || '#6b7280';
              const current = trend[trend.length - 1];
              const dimLabel = dim.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
              return (
                <div key={dim} className="flex items-center gap-4">
                  <span className="w-36 shrink-0 text-xs capitalize" style={{ color: 'var(--color-text-muted)' }}>
                    {dimLabel}
                  </span>
                  <div className="flex-1">
                    <TrendSparkline data={trend} color={color} width={300} height={24} />
                  </div>
                  <span className="w-8 text-right text-xs font-bold shrink-0" style={{ color }}>
                    {current}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Timeline events */}
        <div
          className="rounded-2xl border p-6"
          style={{ background: 'var(--color-bg-secondary)', borderColor: 'rgba(255,255,255,0.06)' }}
        >
          <h3 className="text-sm font-semibold mb-5" style={{ color: 'var(--color-text-primary)' }}>
            Health Events
          </h3>
          <HealthTimelineWidget events={data.events} compact={false} />
        </div>
        </div>
      </div>
    </div>
  );
}
