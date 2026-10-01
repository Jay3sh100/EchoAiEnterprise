// ── Risk Predictions Page ─────────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight, RefreshCw, Sparkles, AlertTriangle, TrendingUp, Filter } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import { getRiskPredictions } from '../../api/risks';
import type { RiskPrediction } from '../../types/risks';
import RiskPredictionCard from '../../components/risk/RiskPredictionCard';

export default function RiskPredictionsPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const pid = projectId ?? 'prj_001';

  const [predictions, setPredictions] = useState<RiskPrediction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRiskPredictions(pid).then((data) => {
      setPredictions(data);
      setLoading(false);
    });
  }, [pid]);

  const sortedPredictions = [...predictions].sort((a, b) => b.probability - a.probability);
  const avgConf = predictions.length ? Math.round(predictions.reduce((s, p) => s + p.confidence, 0) / predictions.length) : 0;
  const highProbCount = predictions.filter((p) => p.probability >= 70).length;

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />
        <div className="p-6 space-y-6 max-w-screen-xl mx-auto w-full">
          
          {/* Header */}
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="flex items-center gap-2 text-xs mb-1" style={{ color: 'var(--color-text-muted)' }}>
                <span>Risks</span>
                <ChevronRight size={12} />
                <span style={{ color: '#14b8a6' }}>AI Predictions</span>
              </div>
              <h1 className="text-2xl font-black flex items-center gap-2" style={{ color: 'var(--color-text-primary)' }}>
                Future Risk Forecast <Sparkles size={20} color="#14b8a6" />
              </h1>
              <p className="text-xs mt-1 max-w-2xl leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                EchoAI continuously analyzes project velocity, meeting sentiment, and historical data to predict risks before they materialize.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-semibold"
                style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-secondary)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <ArrowLeft size={13} /> Back to Dashboard
              </button>
              <button
                type="button"
                className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-semibold"
                style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-muted)' }}
              >
                <Filter size={13} /> Filter
              </button>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <RefreshCw size={20} className="animate-spin" style={{ color: 'var(--color-text-muted)' }} />
            </div>
          ) : (
            <>
              {/* Forecast Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-xl border p-4 flex items-center gap-4" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ background: '#14b8a620' }}>
                    <Sparkles size={20} color="#14b8a6" />
                  </div>
                  <div>
                    <div className="text-2xl font-black" style={{ color: '#14b8a6' }}>{avgConf}%</div>
                    <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Avg. AI Confidence</div>
                  </div>
                </div>
                <div className="rounded-xl border p-4 flex items-center gap-4" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ background: '#ef444420' }}>
                    <AlertTriangle size={20} color="#ef4444" />
                  </div>
                  <div>
                    <div className="text-2xl font-black" style={{ color: '#ef4444' }}>{highProbCount}</div>
                    <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>High Probability Forecasts</div>
                  </div>
                </div>
                <div className="rounded-xl border p-4 flex items-center gap-4" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ background: '#f59e0b20' }}>
                    <TrendingUp size={20} color="#f59e0b" />
                  </div>
                  <div>
                    <div className="text-2xl font-black" style={{ color: '#f59e0b' }}>+3</div>
                    <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Increasing Risk Trends</div>
                  </div>
                </div>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {sortedPredictions.map((pred) => (
                  <RiskPredictionCard key={pred.id} prediction={pred} />
                ))}
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}
