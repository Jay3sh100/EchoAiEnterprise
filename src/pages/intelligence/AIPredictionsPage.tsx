// ── AI Predictions Page ───────────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Zap } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import { getAIPredictions } from '../../api/intelligence';
import type { AIPrediction } from '../../types/intelligence';
import IntelligencePredictionCard from '../../components/intelligence/IntelligencePredictionCard';

export default function AIPredictionsPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const pid = projectId ?? 'prj_001';

  const [predictions, setPredictions] = useState<AIPrediction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAIPredictions(pid).then((data) => {
      setPredictions(data);
      setLoading(false);
    });
  }, [pid]);

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="p-6 space-y-6 max-w-screen-xl mx-auto w-full">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <button onClick={() => navigate(`/projects/${pid}/intelligence`)} className="flex items-center gap-1.5 text-xs text-[#14b8a6] hover:underline mb-2">
                <ArrowLeft size={12} /> Back to Dashboard
              </button>
              <h1 className="text-2xl font-black flex items-center gap-2" style={{ color: 'var(--color-text-primary)' }}>
                Intelligence Predictions <Zap size={22} color="#f59e0b" />
              </h1>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Proactive forecasts predicting project trajectory.
              </p>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <RefreshCw size={20} className="animate-spin" style={{ color: 'var(--color-text-muted)' }} />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {predictions.map(pred => (
                <IntelligencePredictionCard key={pred.id} prediction={pred} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
