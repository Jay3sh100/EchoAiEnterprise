// ── Simulator Panel ────────────────────────────────────────────────────────────
import { useState } from 'react';
import { Play, RefreshCw, TrendingUp } from 'lucide-react';
import type { SimulatorAction, SimulationResult } from '../../types/health';
import { simulateScenario } from '../../api/health';
import CircularHealthMeter from './CircularHealthMeter';

interface SimulatorPanelProps {
  projectId: string;
  currentScore: number;
  actions: SimulatorAction[];
}

const CATEGORY_COLORS: Record<string, { text: string; bg: string }> = {
  decisions: { text: '#8b5cf6', bg: '#8b5cf615' },
  risks:     { text: '#ef4444', bg: '#ef444415' },
  schedule:  { text: '#f59e0b', bg: '#f59e0b15' },
  team:      { text: '#14b8a6', bg: '#14b8a615' },
  scope:     { text: '#6366f1', bg: '#6366f115' },
};

function gradeFromScore(s: number): 'Excellent' | 'Healthy' | 'Warning' | 'Critical' {
  if (s >= 85) return 'Excellent';
  if (s >= 70) return 'Healthy';
  if (s >= 50) return 'Warning';
  return 'Critical';
}

export default function SimulatorPanel({ projectId, currentScore, actions }: SimulatorPanelProps) {
  const [selected, setSelected] = useState<string[]>([]);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [loading, setLoading] = useState(false);

  const toggle = (id: string) =>
    setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);

  const run = async () => {
    if (selected.length === 0) return;
    setLoading(true);
    try {
      const res = await simulateScenario(projectId, selected);
      setResult(res);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setSelected([]);
    setResult(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      {/* Left: action picker */}
      <div className="lg:col-span-3 space-y-3">
        <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-muted)' }}>
          Select scenarios to simulate:
        </h3>
        {actions.map((action) => {
          const isSelected = selected.includes(action.id);
          const cc = CATEGORY_COLORS[action.category];
          return (
            <button
              key={action.id}
              type="button"
              onClick={() => toggle(action.id)}
              className="w-full text-left rounded-xl border p-4 transition-all duration-200"
              style={{
                background: isSelected ? cc.bg : 'var(--color-bg-secondary)',
                borderColor: isSelected ? cc.text + '50' : 'rgba(255,255,255,0.06)',
              }}
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all"
                  style={{
                    borderColor: isSelected ? cc.text : 'rgba(255,255,255,0.2)',
                    background: isSelected ? cc.text : 'transparent',
                  }}
                >
                  {isSelected && <span className="text-white text-[10px] font-bold">✓</span>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                      {action.label}
                    </span>
                    <span
                      className="text-[11px] font-semibold px-1.5 py-0.5 rounded capitalize"
                      style={{ background: cc.bg, color: cc.text }}
                    >
                      {action.category}
                    </span>
                    <span className="text-xs font-bold ml-auto" style={{ color: '#22c55e' }}>
                      +{action.healthGain} pts
                    </span>
                  </div>
                  <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                    {action.description}
                  </p>
                  <div className="flex gap-4 mt-1.5 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    <span>Timeline: <span className="text-teal-400">{action.timelineImpact}</span></span>
                    <span>Cost: {action.costImpact}</span>
                    <span>Risk −{action.riskReduction}%</span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={run}
            disabled={selected.length === 0 || loading}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all disabled:opacity-40"
            style={{ background: '#14b8a6', color: '#fff' }}
          >
            {loading ? <RefreshCw size={14} className="animate-spin" /> : <Play size={14} />}
            {loading ? 'Simulating…' : `Run Simulation (${selected.length} selected)`}
          </button>
          {result && (
            <button
              type="button"
              onClick={reset}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all hover:bg-white/5"
              style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-secondary)' }}
            >
              <RefreshCw size={14} /> Reset
            </button>
          )}
        </div>
      </div>

      {/* Right: result panel */}
      <div className="lg:col-span-2">
        <div
          className="rounded-xl border p-5 sticky top-4"
          style={{
            background: 'var(--color-bg-secondary)',
            borderColor: result ? '#14b8a630' : 'rgba(255,255,255,0.06)',
          }}
        >
          <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--color-text-primary)' }}>
            Simulation Result
          </h3>

          {!result ? (
            <div className="flex flex-col items-center gap-4 py-8">
              <CircularHealthMeter
                score={currentScore}
                grade={gradeFromScore(currentScore)}
                size={140}
                animated={false}
                showLabel
              />
              <p className="text-xs text-center" style={{ color: 'var(--color-text-muted)' }}>
                Select scenarios and run the simulation to see projected health.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-8">
                <div className="text-center">
                  <div className="text-xs mb-2" style={{ color: 'var(--color-text-muted)' }}>Current</div>
                  <CircularHealthMeter
                    score={result.currentScore}
                    grade={gradeFromScore(result.currentScore)}
                    size={100}
                    animated={false}
                    showLabel
                  />
                </div>
                <div className="flex flex-col items-center">
                  <TrendingUp size={24} color="#22c55e" />
                  <span className="text-lg font-black mt-1" style={{ color: '#22c55e' }}>+{result.scoreDelta}</span>
                </div>
                <div className="text-center">
                  <div className="text-xs mb-2" style={{ color: 'var(--color-text-muted)' }}>Projected</div>
                  <CircularHealthMeter
                    score={result.projectedScore}
                    grade={result.projectedGrade}
                    size={100}
                    animated
                    showLabel
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg p-2.5 text-center" style={{ background: '#14b8a610' }}>
                  <div className="font-bold" style={{ color: '#14b8a6' }}>{result.timelineImpact}</div>
                  <div style={{ color: 'var(--color-text-muted)' }}>Timeline</div>
                </div>
                <div className="rounded-lg p-2.5 text-center" style={{ background: '#6366f110' }}>
                  <div className="font-bold" style={{ color: '#6366f1' }}>{result.costImpact}</div>
                  <div style={{ color: 'var(--color-text-muted)' }}>Cost</div>
                </div>
                <div className="rounded-lg p-2.5 text-center col-span-2" style={{ background: '#22c55e10' }}>
                  <div className="font-bold" style={{ color: '#22c55e' }}>−{result.riskReduction}% Risk</div>
                  <div style={{ color: 'var(--color-text-muted)' }}>Risk Reduction</div>
                </div>
              </div>

              {result.dimensionImpacts.length > 0 && (
                <div>
                  <p className="text-xs font-semibold mb-2" style={{ color: 'var(--color-text-muted)' }}>
                    Dimension Improvements
                  </p>
                  {result.dimensionImpacts.map((d, i) => (
                    <div key={i} className="flex items-center justify-between text-xs py-1.5 border-b" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                      <span style={{ color: 'var(--color-text-secondary)' }}>{d.dimension}</span>
                      <span className="font-bold" style={{ color: '#22c55e' }}>+{d.delta} pts</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
