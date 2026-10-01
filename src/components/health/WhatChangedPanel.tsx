// ── What Changed Panel ─────────────────────────────────────────────────────────
import { TrendingUp, TrendingDown, Plus, Minus, AlertCircle, CheckCircle2, Edit3 } from 'lucide-react';
import type { WhatChangedData, CompareMode } from '../../types/health';

interface WhatChangedPanelProps {
  data: WhatChangedData;
  compareMode: CompareMode;
  onModeChange: (mode: CompareMode) => void;
}

const MODES: { id: CompareMode; label: string }[] = [
  { id: 'yesterday', label: 'Yesterday vs Today' },
  { id: 'sprint',    label: 'Sprint vs Sprint' },
  { id: 'release',   label: 'Release vs Release' },
];

export default function WhatChangedPanel({ data, compareMode, onModeChange }: WhatChangedPanelProps) {
  return (
    <div className="space-y-5">
      {/* Mode selector */}
      <div className="flex gap-2 flex-wrap">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => onModeChange(m.id)}
            className="px-4 py-2 rounded-xl text-xs font-semibold transition-all"
            style={{
              background: compareMode === m.id ? '#14b8a6' : 'rgba(255,255,255,0.06)',
              color: compareMode === m.id ? '#fff' : 'var(--color-text-muted)',
            }}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Health delta banner */}
      <div
        className="rounded-xl border p-4 flex items-center gap-4"
        style={{
          background: 'var(--color-bg-secondary)',
          borderColor: data.healthDelta >= 0 ? '#22c55e30' : '#ef444430',
        }}
      >
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: data.healthDelta >= 0 ? '#22c55e15' : '#ef444415' }}
        >
          {data.healthDelta >= 0 ? <TrendingUp size={22} color="#22c55e" /> : <TrendingDown size={22} color="#ef4444" />}
        </div>
        <div>
          <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
            {data.compareLabel}
          </h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
            Overall Health: <span className="font-bold">{data.overallBefore}</span> →{' '}
            <span className="font-bold" style={{ color: data.healthDelta >= 0 ? '#22c55e' : '#ef4444' }}>
              {data.overallAfter}
            </span>
            {'  '}
            <span className="font-bold" style={{ color: data.healthDelta >= 0 ? '#22c55e' : '#ef4444' }}>
              ({data.healthDelta >= 0 ? '+' : ''}{data.healthDelta} pts)
            </span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* New Risks */}
        {data.newRisks.length > 0 && (
          <div className="rounded-xl border p-4 space-y-2" style={{ background: 'var(--color-bg-secondary)', borderColor: '#ef444420' }}>
            <div className="flex items-center gap-2">
              <AlertCircle size={14} color="#ef4444" />
              <span className="text-xs font-semibold" style={{ color: '#ef4444' }}>New Risks ({data.newRisks.length})</span>
            </div>
            {data.newRisks.map((r) => (
              <div key={r.id} className="flex items-center gap-2 text-xs">
                <Plus size={11} color="#ef4444" className="shrink-0" />
                <span style={{ color: 'var(--color-text-secondary)' }}>{r.title}</span>
                <span className="ml-auto font-semibold" style={{ color: '#ef4444' }}>{r.severity}</span>
              </div>
            ))}
          </div>
        )}

        {/* Resolved Risks */}
        {data.resolvedRisks.length > 0 && (
          <div className="rounded-xl border p-4 space-y-2" style={{ background: 'var(--color-bg-secondary)', borderColor: '#22c55e20' }}>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={14} color="#22c55e" />
              <span className="text-xs font-semibold" style={{ color: '#22c55e' }}>Resolved Risks ({data.resolvedRisks.length})</span>
            </div>
            {data.resolvedRisks.map((r) => (
              <div key={r.id} className="flex items-center gap-2 text-xs">
                <CheckCircle2 size={11} color="#22c55e" className="shrink-0" />
                <span style={{ color: 'var(--color-text-secondary)' }}>{r.title}</span>
              </div>
            ))}
          </div>
        )}

        {/* New Requirements */}
        {data.newRequirements.length > 0 && (
          <div className="rounded-xl border p-4 space-y-2" style={{ background: 'var(--color-bg-secondary)', borderColor: '#6366f120' }}>
            <div className="flex items-center gap-2">
              <Plus size={14} color="#6366f1" />
              <span className="text-xs font-semibold" style={{ color: '#6366f1' }}>New Requirements ({data.newRequirements.length})</span>
            </div>
            {data.newRequirements.map((r) => (
              <div key={r.id} className="flex items-center gap-2 text-xs">
                <span className="text-[11px] px-1.5 py-0.5 rounded shrink-0" style={{ background: '#6366f115', color: '#6366f1' }}>{r.type}</span>
                <span style={{ color: 'var(--color-text-secondary)' }}>{r.title}</span>
              </div>
            ))}
          </div>
        )}

        {/* Removed Requirements */}
        {data.removedRequirements.length > 0 && (
          <div className="rounded-xl border p-4 space-y-2" style={{ background: 'var(--color-bg-secondary)', borderColor: 'rgba(255,255,255,0.06)' }}>
            <div className="flex items-center gap-2">
              <Minus size={14} color="#f59e0b" />
              <span className="text-xs font-semibold" style={{ color: '#f59e0b' }}>Removed Requirements ({data.removedRequirements.length})</span>
            </div>
            {data.removedRequirements.map((r) => (
              <div key={r.id} className="flex items-center gap-2 text-xs">
                <Minus size={11} color="#f59e0b" className="shrink-0" />
                <span style={{ color: 'var(--color-text-muted)', textDecoration: 'line-through' }}>{r.title}</span>
              </div>
            ))}
          </div>
        )}

        {/* Changed Decisions */}
        {data.changedDecisions.length > 0 && (
          <div className="rounded-xl border p-4 space-y-2" style={{ background: 'var(--color-bg-secondary)', borderColor: '#8b5cf620' }}>
            <div className="flex items-center gap-2">
              <Edit3 size={14} color="#8b5cf6" />
              <span className="text-xs font-semibold" style={{ color: '#8b5cf6' }}>Changed Decisions ({data.changedDecisions.length})</span>
            </div>
            {data.changedDecisions.map((d) => (
              <div key={d.id} className="text-xs space-y-0.5">
                <p className="font-medium" style={{ color: 'var(--color-text-secondary)' }}>{d.title}</p>
                <p style={{ color: 'var(--color-text-muted)' }}>{d.change}</p>
              </div>
            ))}
          </div>
        )}

        {/* Timeline Changes */}
        {data.timelineChanges.length > 0 && (
          <div className="rounded-xl border p-4 space-y-2" style={{ background: 'var(--color-bg-secondary)', borderColor: '#f59e0b20' }}>
            <div className="flex items-center gap-2">
              <TrendingDown size={14} color="#f59e0b" />
              <span className="text-xs font-semibold" style={{ color: '#f59e0b' }}>Timeline Changes</span>
            </div>
            {data.timelineChanges.map((t, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <span style={{ color: 'var(--color-text-secondary)' }}>{t.item}</span>
                <div className="flex items-center gap-2">
                  <span style={{ color: 'var(--color-text-muted)' }}>{t.change}</span>
                  <span className="font-bold" style={{ color: '#f59e0b' }}>{t.delta}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Dimension Deltas */}
      {data.dimensionDeltas.length > 0 && (
        <div className="rounded-xl border p-4" style={{ background: 'var(--color-bg-secondary)', borderColor: 'rgba(255,255,255,0.06)' }}>
          <h3 className="text-xs font-semibold mb-3" style={{ color: 'var(--color-text-muted)' }}>
            Dimension Score Changes
          </h3>
          <div className="space-y-2">
            {data.dimensionDeltas.map((d, i) => {
              const delta = d.after - d.before;
              const color = delta >= 0 ? '#22c55e' : '#ef4444';
              return (
                <div key={i} className="flex items-center gap-3 text-xs">
                  <span className="w-40 shrink-0" style={{ color: 'var(--color-text-secondary)' }}>{d.dimension}</span>
                  <div className="flex-1 flex items-center gap-2">
                    <span style={{ color: 'var(--color-text-muted)' }}>{d.before}</span>
                    <div className="flex-1 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.abs(delta) * 2}%`,
                          background: color,
                          marginLeft: delta < 0 ? 'auto' : 0,
                        }}
                      />
                    </div>
                    <span style={{ color: 'var(--color-text-muted)' }}>{d.after}</span>
                  </div>
                  <span className="w-12 text-right font-bold shrink-0" style={{ color }}>
                    {delta >= 0 ? '+' : ''}{delta}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
