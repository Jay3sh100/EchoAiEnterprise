// ── Risk Heatmap Page ─────────────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight, RefreshCw, Filter } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import { getRiskHeatmap } from '../../api/risks';
import type { HeatmapCell } from '../../types/risks';
import RiskHeatmapMatrix from '../../components/risk/RiskHeatmapMatrix';

export default function RiskHeatmapPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const pid = projectId ?? 'prj_001';

  const [cells, setCells] = useState<HeatmapCell[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCell, setSelectedCell] = useState<HeatmapCell | null>(null);

  useEffect(() => {
    getRiskHeatmap(pid).then((data) => {
      setCells(data);
      setLoading(false);
    });
  }, [pid]);

  const handleCellClick = (cell: HeatmapCell) => {
    if (cell.count > 0) setSelectedCell(cell);
    else setSelectedCell(null);
  };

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
                <span style={{ color: '#f59e0b' }}>Heatmap</span>
              </div>
              <h1 className="text-2xl font-black" style={{ color: 'var(--color-text-primary)' }}>
                Risk Heatmap
              </h1>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Interactive probability vs. impact matrix for all open and mitigating risks.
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
                <Filter size={13} /> Filter View
              </button>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <RefreshCw size={20} className="animate-spin" style={{ color: 'var(--color-text-muted)' }} />
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <RiskHeatmapMatrix cells={cells} onCellClick={handleCellClick} />
              </div>

              {/* Side Panel for Selected Cell */}
              <div className="rounded-xl border p-6 flex flex-col" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                {selectedCell ? (
                  <>
                    <h3 className="text-sm font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
                      Selected Quadrant
                    </h3>
                    <div className="flex gap-4 text-xs mb-6" style={{ color: 'var(--color-text-muted)' }}>
                      <span>Prob: <strong style={{ color: 'var(--color-text-secondary)' }}>{selectedCell.probability}</strong></span>
                      <span>Impact: <strong style={{ color: 'var(--color-text-secondary)' }}>{selectedCell.impact}</strong></span>
                      <span>Count: <strong style={{ color: '#14b8a6' }}>{selectedCell.count}</strong></span>
                    </div>

                    <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                      {selectedCell.risks.map((r) => (
                        <div
                          key={r.id}
                          className="p-3 rounded-lg border cursor-pointer hover:bg-white/5 transition-colors"
                          style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.05)' }}
                          onClick={() => navigate(`/projects/${pid}/risks/${r.id}`)}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-mono text-[11px] font-bold" style={{ color: '#14b8a6' }}>{r.id}</span>
                            <span className="text-[11px] font-bold" style={{ color: r.score >= 75 ? '#ef4444' : r.score >= 50 ? '#f59e0b' : '#22c55e' }}>
                              Score: {r.score}
                            </span>
                          </div>
                          <p className="text-xs font-medium line-clamp-2" style={{ color: 'var(--color-text-secondary)' }}>
                            {r.title}
                          </p>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-center">
                    <div className="w-12 h-12 rounded-full mb-3 flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.05)' }}>
                      <Filter size={20} style={{ color: 'var(--color-text-muted)' }} />
                    </div>
                    <p className="text-sm font-semibold mb-1" style={{ color: 'var(--color-text-secondary)' }}>No Quadrant Selected</p>
                    <p className="text-xs max-w-[200px]" style={{ color: 'var(--color-text-muted)' }}>
                      Click on any colored square in the heatmap to view the specific risks in that probability/impact quadrant.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
