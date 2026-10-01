// ── AI Reasoning Explorer Page ────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Network } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import { getAIExplanation } from '../../api/intelligence';
import type { AIExplanation } from '../../types/intelligence';
import ReasoningViewer from '../../components/intelligence/ReasoningViewer';
import EvidencePanel from '../../components/intelligence/EvidencePanel';

export default function AIReasoningExplorerPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const pid = projectId ?? 'prj_001';

  const [explanation, setExplanation] = useState<AIExplanation | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAIExplanation(pid, 'demo-query').then((data) => {
      setExplanation(data);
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
                AI Reasoning Explorer <Network size={22} color="#8b5cf6" />
              </h1>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Transparent breakdown of how EchoAI reaches conclusions.
              </p>
            </div>
          </div>

          {loading || !explanation ? (
            <div className="flex items-center justify-center h-64">
              <RefreshCw size={20} className="animate-spin" style={{ color: 'var(--color-text-muted)' }} />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <div className="rounded-xl border p-5 mb-6" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                  <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--color-text-primary)' }}>
                    "{explanation.question}"
                  </h2>
                  <ReasoningViewer explanation={explanation} />
                </div>
              </div>
              <div>
                <EvidencePanel evidence={explanation.affectedObjects} title="Affected Objects" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
