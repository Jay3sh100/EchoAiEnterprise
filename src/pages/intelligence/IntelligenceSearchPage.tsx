// ── Intelligence Search Page ──────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Search } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import { getKnowledgeGraph } from '../../api/intelligence';
import type { KnowledgeGraphData } from '../../types/intelligence';

export default function IntelligenceSearchPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const pid = projectId ?? 'prj_001';

  const [graphData, setGraphData] = useState<KnowledgeGraphData | null>(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  useEffect(() => {
    getKnowledgeGraph(pid).then((data) => {
      setGraphData(data);
      setLoading(false);
    });
  }, [pid]);

  const results = graphData && query.length > 1
    ? graphData.nodes.filter(n => n.label.toLowerCase().includes(query.toLowerCase()) || n.id.toLowerCase().includes(query.toLowerCase()))
    : [];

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
                Universal Intelligence Search <Search size={22} color="#8b5cf6" />
              </h1>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Search across all project entities to uncover connections.
              </p>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <RefreshCw size={20} className="animate-spin" style={{ color: 'var(--color-text-muted)' }} />
            </div>
          ) : (
            <div className="space-y-6">
              <div className="relative">
                <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-text-muted)' }} />
                <input
                  // eslint-disable-next-line jsx-a11y/no-autofocus
                  autoFocus
                  type="text"
                  placeholder="Search requirements, risks, decisions..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl text-sm border outline-none focus:border-[#8b5cf6] transition-colors"
                  style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
                />
              </div>

              {query.length > 1 && (
                <div className="rounded-xl border p-4" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                  <div className="text-xs font-semibold mb-4" style={{ color: 'var(--color-text-muted)' }}>
                    Found {results.length} results
                  </div>
                  <div className="space-y-2">
                    {results.map((node) => (
                      <div key={node.id} className="flex items-center justify-between p-3 rounded-lg border hover:bg-white/[0.02] cursor-pointer transition-colors" style={{ background: 'rgba(255,255,255,0.01)', borderColor: 'rgba(255,255,255,0.05)' }}>
                        <div>
                          <div className="font-semibold text-sm" style={{ color: 'var(--color-text-primary)' }}>{node.label}</div>
                          <div className="text-[10px] uppercase tracking-widest mt-1" style={{ color: 'var(--color-text-muted)' }}>
                            {node.type} • {node.id}
                          </div>
                        </div>
                        <button className="text-xs px-3 py-1.5 rounded-lg border" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}>
                          Explore Relations
                        </button>
                      </div>
                    ))}
                    {results.length === 0 && (
                      <div className="text-center py-8 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                        No matches found.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
