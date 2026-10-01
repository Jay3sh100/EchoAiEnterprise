// ── Knowledge Graph Page ──────────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BrainCircuit, ArrowLeft, RefreshCw, ZoomIn, ZoomOut, Filter, Download } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import { getKnowledgeGraph } from '../../api/intelligence';
import type { KnowledgeGraphData } from '../../types/intelligence';
import KnowledgeGraph from '../../components/intelligence/KnowledgeGraph';

export default function KnowledgeGraphPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const pid = projectId ?? 'prj_001';

  const [graphData, setGraphData] = useState<KnowledgeGraphData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getKnowledgeGraph(pid).then((g) => {
      setGraphData(g);
      setLoading(false);
    });
  }, [pid]);

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen">
        <DashboardHeader org={MOCK_ORG} />
        
        {/* Full screen layout for the graph */}
        <div className="flex-1 flex flex-col p-6 max-w-screen-2xl mx-auto w-full">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-4 shrink-0">
            <div>
              <button onClick={() => navigate(`/projects/${pid}/intelligence`)} className="flex items-center gap-1.5 text-xs text-[#14b8a6] hover:underline mb-2">
                <ArrowLeft size={12} /> Back to Dashboard
              </button>
              <h1 className="text-2xl font-black flex items-center gap-2" style={{ color: 'var(--color-text-primary)' }}>
                Project Knowledge Graph <BrainCircuit size={22} color="#14b8a6" />
              </h1>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Interactive digital twin of all project entities and relationships.
              </p>
            </div>
            <div className="flex gap-2">
              <button className="p-2 rounded-lg border bg-black/20 hover:bg-white/5 transition-colors" style={{ borderColor: 'var(--color-border)' }}>
                <ZoomIn size={16} />
              </button>
              <button className="p-2 rounded-lg border bg-black/20 hover:bg-white/5 transition-colors" style={{ borderColor: 'var(--color-border)' }}>
                <ZoomOut size={16} />
              </button>
              <button className="px-3 py-2 rounded-lg border bg-black/20 hover:bg-white/5 transition-colors flex items-center gap-2 text-xs font-semibold" style={{ borderColor: 'var(--color-border)' }}>
                <Filter size={14} /> Filter Nodes
              </button>
              <button className="px-3 py-2 rounded-lg border bg-black/20 hover:bg-white/5 transition-colors flex items-center gap-2 text-xs font-semibold" style={{ borderColor: 'var(--color-border)' }}>
                <Download size={14} /> Export Graph
              </button>
            </div>
          </div>

          {loading || !graphData ? (
            <div className="flex-1 flex items-center justify-center">
              <RefreshCw size={24} className="animate-spin" style={{ color: 'var(--color-text-muted)' }} />
            </div>
          ) : (
            <div className="flex-1 flex flex-col rounded-xl overflow-hidden border" style={{ borderColor: 'var(--color-border)' }}>
              {/* Full height graph container */}
              <div className="flex-1 relative bg-black/40">
                {/* The SVG internal height is fixed, but it stretches to fill via width/height="100%" */}
                <KnowledgeGraph data={graphData} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
