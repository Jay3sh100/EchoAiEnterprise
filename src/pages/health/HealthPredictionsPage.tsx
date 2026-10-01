// ── Health Predictions Page ────────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, ShieldAlert, TrendingUp, TrendingDown } from 'lucide-react';
import { getPredictions } from '../../api/health';
import type { Prediction } from '../../types/health';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import PredictionCard from '../../components/health/PredictionCard';

function probabilityBucket(p: number): string {
  if (p >= 70) return 'High Risk';
  if (p >= 45) return 'Medium Risk';
  return 'Low Risk';
}

function probabilityColor(p: number): string {
  if (p >= 70) return '#ef4444';
  if (p >= 45) return '#f59e0b';
  return '#22c55e';
}

export default function HealthPredictionsPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const pid = projectId ?? 'prj_001';

  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [filter, setFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');

  useEffect(() => {
    getPredictions(pid).then(setPredictions);
  }, [pid]);

  const filtered = predictions.filter((p) => {
    if (filter === 'high') return p.probability >= 70;
    if (filter === 'medium') return p.probability >= 45 && p.probability < 70;
    if (filter === 'low') return p.probability < 45;
    return true;
  });

  const highRisk = predictions.filter((p) => p.probability >= 70).length;
  const medRisk = predictions.filter((p) => p.probability >= 45 && p.probability < 70).length;
  const lowRisk = predictions.filter((p) => p.probability < 45).length;
  const avgProb = predictions.length
    ? Math.round(predictions.reduce((s, p) => s + p.probability, 0) / predictions.length)
    : 0;

  if (!predictions.length) {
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
              Predictive Analytics
            </h1>
            <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
              AI probability forecasts for key project risks
            </p>
          </div>
        </div>

        {/* Summary metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'High Risk', value: highRisk, color: '#ef4444', bg: '#ef444415' },
            { label: 'Medium Risk', value: medRisk, color: '#f59e0b', bg: '#f59e0b15' },
            { label: 'Low Risk', value: lowRisk, color: '#22c55e', bg: '#22c55e15' },
            { label: 'Avg Probability', value: `${avgProb}%`, color: '#14b8a6', bg: '#14b8a615' },
          ].map((m) => (
            <div
              key={m.label}
              className="rounded-xl border p-4 text-center"
              style={{ background: 'var(--color-bg-secondary)', borderColor: 'rgba(255,255,255,0.06)' }}
            >
              <div className="text-2xl font-black" style={{ color: m.color }}>{m.value}</div>
              <div className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>{m.label}</div>
            </div>
          ))}
        </div>

        {/* Risk heatmap */}
        <div
          className="rounded-xl border p-5"
          style={{ background: 'var(--color-bg-secondary)', borderColor: 'rgba(255,255,255,0.06)' }}
        >
          <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--color-text-primary)' }}>
            Risk Probability Overview
          </h3>
          <div className="space-y-3">
            {predictions.map((p) => {
              const color = probabilityColor(p.probability);
              const TrendIcon = p.trend === 'up' ? TrendingUp : p.trend === 'down' ? TrendingDown : ShieldAlert;
              const trendColor = p.trend === 'up' ? '#ef4444' : p.trend === 'down' ? '#22c55e' : '#6b7280';
              return (
                <div key={p.id} className="flex items-center gap-3 text-xs">
                  <TrendIcon size={13} color={trendColor} className="shrink-0" />
                  <span className="w-52 shrink-0" style={{ color: 'var(--color-text-secondary)' }}>
                    {p.label}
                  </span>
                  <div className="flex-1 h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${p.probability}%`, background: color }}
                    />
                  </div>
                  <span className="w-12 text-right font-bold shrink-0" style={{ color }}>
                    {p.probability}%
                  </span>
                  <span
                    className="w-24 text-right shrink-0 font-semibold"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {probabilityBucket(p.probability)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Filter */}
        <div className="flex gap-2">
          {(['all', 'high', 'medium', 'low'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all"
              style={{
                background: filter === f ? '#14b8a6' : 'rgba(255,255,255,0.06)',
                color: filter === f ? '#fff' : 'var(--color-text-muted)',
              }}
            >
              {f === 'all' ? 'All Predictions' : `${f} Risk`}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((p) => <PredictionCard key={p.id} prediction={p} />)}
        </div>
        </div>
      </div>
    </div>
  );
}
