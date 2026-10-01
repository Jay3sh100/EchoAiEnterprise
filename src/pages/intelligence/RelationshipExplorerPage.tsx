// ── Relationship Explorer Page ────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Share2 } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import { getKnowledgeGraph } from '../../api/intelligence';
import type { KnowledgeGraphData } from '../../types/intelligence';
import RelationshipExplorer from '../../components/intelligence/RelationshipExplorer';

export default function RelationshipExplorerPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const pid = projectId ?? 'prj_001';

  const [graphData, setGraphData] = useState<KnowledgeGraphData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getKnowledgeGraph(pid).then((data) => {
      setGraphData(data);
      setLoading(false);
    });
  }, [pid]);

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="p-6 space-y-6 max-w-screen-md mx-auto w-full">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <button onClick={() => navigate(`/projects/${pid}/intelligence`)} className="flex items-center gap-1.5 text-xs text-[#14b8a6] hover:underline mb-2">
                <ArrowLeft size={12} /> Back to Dashboard
              </button>
              <h1 className="text-2xl font-black flex items-center gap-2" style={{ color: 'var(--color-text-primary)' }}>
                Relationship Explorer <Share2 size={22} color="#14b8a6" />
              </h1>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Expand nodes to discover cascading impacts across the project.
              </p>
            </div>
          </div>

          {loading || !graphData ? (
            <div className="flex items-center justify-center h-64">
              <RefreshCw size={20} className="animate-spin" style={{ color: 'var(--color-text-muted)' }} />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-xs font-semibold px-2" style={{ color: 'var(--color-text-muted)' }}>
                Select a starting node to drill down into its relationships:
              </div>
              <RelationshipExplorer data={graphData} rootNodeId="req_1" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
