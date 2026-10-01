// ── Risk Heatmap Matrix ────────────────────────────────────────────────────────
import { useState } from 'react';
import type { HeatmapCell } from '../../types/risks';

interface RiskHeatmapMatrixProps {
  cells: HeatmapCell[];
  onCellClick?: (cell: HeatmapCell) => void;
}

const PROB_LABELS = ['Very High', 'High', 'Medium', 'Low'] as const;
const IMPACT_LABELS = ['Low', 'Medium', 'High', 'Critical'] as const;

function cellColor(prob: string, impact: string): string {
  const p = PROB_LABELS.indexOf(prob as typeof PROB_LABELS[number]);
  const i = IMPACT_LABELS.indexOf(impact as typeof IMPACT_LABELS[number]);
  const score = (3 - p) + i; // 0-6 scale
  if (score >= 5) return '#ef4444';
  if (score >= 4) return '#f97316';
  if (score >= 3) return '#f59e0b';
  if (score >= 2) return '#eab308';
  return '#22c55e';
}

export default function RiskHeatmapMatrix({ cells, onCellClick }: RiskHeatmapMatrixProps) {
  const [hoveredCell, setHoveredCell] = useState<string | null>(null);

  const getCell = (prob: string, impact: string) =>
    cells.find((c) => c.probability === prob && c.impact === impact) ?? { probability: prob as HeatmapCell['probability'], impact: impact as HeatmapCell['impact'], risks: [], count: 0 };

  return (
    <div className="rounded-xl border p-6" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
      <div className="flex items-center gap-3 mb-6">
        <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
          Risk Heatmap — Probability × Impact
        </h3>
        <div className="flex items-center gap-2 ml-auto text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{ background: '#22c55e' }} /> Low</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{ background: '#f59e0b' }} /> Medium</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{ background: '#f97316' }} /> High</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{ background: '#ef4444' }} /> Critical</span>
        </div>
      </div>

      <div className="flex">
        {/* Y-axis label */}
        <div className="flex flex-col justify-center mr-3">
          <span
            className="text-[10px] font-semibold uppercase tracking-widest -rotate-90 whitespace-nowrap"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Probability
          </span>
        </div>

        <div className="flex-1">
          {/* Grid */}
          <div className="grid grid-cols-[80px_1fr_1fr_1fr_1fr] gap-1">
            {/* Corner cell */}
            <div />
            {/* Impact headers */}
            {IMPACT_LABELS.map((impact) => (
              <div
                key={impact}
                className="text-center text-[11px] font-semibold py-2"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {impact}
              </div>
            ))}

            {/* Rows */}
            {PROB_LABELS.map((prob) => (
              <>
                <div
                  key={`label-${prob}`}
                  className="flex items-center text-[11px] font-semibold pr-2 text-right"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {prob}
                </div>
                {IMPACT_LABELS.map((impact) => {
                  const cell = getCell(prob, impact);
                  const key = `${prob}-${impact}`;
                  const bg = cellColor(prob, impact);
                  return (
                    <button
                      key={key}
                      type="button"
                      className="relative aspect-square rounded-lg transition-all duration-200 flex items-center justify-center cursor-pointer border-2"
                      style={{
                        background: cell.count > 0 ? `${bg}30` : 'rgba(255,255,255,0.02)',
                        borderColor: hoveredCell === key ? bg : 'transparent',
                      }}
                      onMouseEnter={() => setHoveredCell(key)}
                      onMouseLeave={() => setHoveredCell(null)}
                      onClick={() => onCellClick?.(cell)}
                    >
                      {cell.count > 0 && (
                        <div className="flex flex-col items-center gap-0.5">
                          <span className="text-lg font-black" style={{ color: bg }}>
                            {cell.count}
                          </span>
                          <span className="text-[9px]" style={{ color: 'var(--color-text-muted)' }}>
                            risk{cell.count > 1 ? 's' : ''}
                          </span>
                        </div>
                      )}
                      {/* Tooltip */}
                      {hoveredCell === key && cell.count > 0 && (
                        <div
                          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 w-48 rounded-lg border p-2 shadow-xl"
                          style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
                        >
                          {cell.risks.map((r) => (
                            <div key={r.id} className="flex items-center gap-2 text-[11px] py-0.5">
                              <span className="font-mono font-semibold" style={{ color: '#14b8a6' }}>{r.id}</span>
                              <span className="truncate" style={{ color: 'var(--color-text-secondary)' }}>{r.title}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </button>
                  );
                })}
              </>
            ))}
          </div>

          {/* X-axis label */}
          <div className="text-center mt-3">
            <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: 'var(--color-text-muted)' }}>
              Impact
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
