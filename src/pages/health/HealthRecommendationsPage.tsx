// ── Health Recommendations Page ────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Zap, TrendingUp } from 'lucide-react';
import { getRecommendations } from '../../api/health';
import type { Recommendation, RecommendationPriority } from '../../types/health';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import RecommendationCard from '../../components/health/RecommendationCard';

const PRIORITY_ORDER: RecommendationPriority[] = ['critical', 'high', 'medium', 'low'];
const PRIORITY_COLORS = {
  critical: { text: '#ef4444', bg: '#ef444415' },
  high:     { text: '#f97316', bg: '#f9731615' },
  medium:   { text: '#f59e0b', bg: '#f59e0b15' },
  low:      { text: '#14b8a6', bg: '#14b8a615' },
};

export default function HealthRecommendationsPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const pid = projectId ?? 'prj_001';

  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [filter, setFilter] = useState<RecommendationPriority | 'all'>('all');
  const [sortBy, setSortBy] = useState<'priority' | 'impact' | 'effort'>('priority');

  useEffect(() => {
    getRecommendations(pid).then(setRecommendations);
  }, [pid]);

  const filtered = recommendations.filter((r) => filter === 'all' || r.priority === filter);

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'impact') return b.expectedHealthGain - a.expectedHealthGain;
    if (sortBy === 'effort') {
      const effortMap = { low: 0, medium: 1, high: 2 };
      return effortMap[a.estimatedEffort] - effortMap[b.estimatedEffort];
    }
    return PRIORITY_ORDER.indexOf(a.priority) - PRIORITY_ORDER.indexOf(b.priority);
  });

  const totalGain = recommendations.reduce((s, r) => s + r.expectedHealthGain, 0);
  const critical = recommendations.filter((r) => r.priority === 'critical').length;
  const high = recommendations.filter((r) => r.priority === 'high').length;

  if (!recommendations.length) {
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
                Recommendations Center
              </h1>
              <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
                AI-prioritized actions to improve project health
              </p>
            </div>
          </div>
        </div>

        {/* Impact summary banner */}
        <div
          className="rounded-2xl border p-5 flex items-center gap-6 flex-wrap"
          style={{ background: 'var(--color-bg-secondary)', borderColor: '#22c55e25' }}
        >
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
            style={{ background: '#22c55e15' }}
          >
            <TrendingUp size={26} color="#22c55e" />
          </div>
          <div className="flex-1">
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-3xl font-black" style={{ color: '#22c55e' }}>+{totalGain}%</span>
              <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Total potential health improvement if all recommendations are implemented
              </span>
            </div>
            <div className="flex gap-4 mt-2 text-xs" style={{ color: 'var(--color-text-muted)' }}>
              <span><span className="font-bold" style={{ color: '#ef4444' }}>{critical}</span> Critical</span>
              <span><span className="font-bold" style={{ color: '#f97316' }}>{high}</span> High Priority</span>
              <span><span className="font-bold" style={{ color: 'var(--color-text-secondary)' }}>{recommendations.length}</span> Total</span>
            </div>
          </div>
          <div className="flex flex-col gap-1.5 shrink-0">
            <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--color-text-muted)' }}>
              <Zap size={11} color="#f59e0b" />
              <span>Low effort actions available: <span className="font-bold" style={{ color: '#f59e0b' }}>
                {recommendations.filter((r) => r.estimatedEffort === 'low').length}
              </span></span>
            </div>
          </div>
        </div>

        {/* Filters & sort */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
              style={{ background: filter === 'all' ? '#14b8a6' : 'rgba(255,255,255,0.06)', color: filter === 'all' ? '#fff' : 'var(--color-text-muted)' }}
            >
              All ({recommendations.length})
            </button>
            {PRIORITY_ORDER.map((p) => {
              const count = recommendations.filter((r) => r.priority === p).length;
              const c = PRIORITY_COLORS[p];
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setFilter(p)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all"
                  style={{
                    background: filter === p ? c.bg : 'rgba(255,255,255,0.06)',
                    color: filter === p ? c.text : 'var(--color-text-muted)',
                    border: filter === p ? `1px solid ${c.text}40` : '1px solid transparent',
                  }}
                >
                  {p} ({count})
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--color-text-muted)' }}>
            Sort by:
            {(['priority', 'impact', 'effort'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSortBy(s)}
                className="px-2.5 py-1 rounded-lg font-semibold capitalize transition-all"
                style={{
                  background: sortBy === s ? 'rgba(255,255,255,0.1)' : 'transparent',
                  color: sortBy === s ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {sorted.map((rec) => (
            <RecommendationCard
              key={rec.id}
              recommendation={rec}
              onAction={(id) => console.log('Action triggered:', id)}
            />
          ))}
        </div>
        </div>
      </div>
    </div>
  );
}
