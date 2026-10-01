// ── Risk Root Cause Panel ─────────────────────────────────────────────────────
import { useState } from 'react';
import { Sparkles, ChevronDown, ChevronUp, FileText, MessageSquare, ShieldCheck, Link2 } from 'lucide-react';
import type { RiskRootCause } from '../../types/risks';

interface RiskRootCausePanelProps {
  rootCauses: RiskRootCause[];
  detectionReason: string;
}

export default function RiskRootCausePanel({ rootCauses, detectionReason }: RiskRootCausePanelProps) {
  const [expandedId, setExpandedId] = useState<string | null>(rootCauses[0]?.id ?? null);

  return (
    <div className="space-y-4">
      {/* AI Detection Banner */}
      <div
        className="rounded-xl border p-4 flex items-start gap-3"
        style={{ background: '#14b8a610', borderColor: '#14b8a625' }}
      >
        <Sparkles size={16} className="shrink-0 mt-0.5" color="#14b8a6" />
        <div>
          <h4 className="text-xs font-semibold mb-1" style={{ color: '#14b8a6' }}>Why AI Detected This Risk</h4>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
            {detectionReason}
          </p>
        </div>
      </div>

      {/* Root Causes */}
      {rootCauses.map((rc) => {
        const isOpen = expandedId === rc.id;
        const confColor = rc.confidenceScore >= 80 ? '#22c55e' : rc.confidenceScore >= 60 ? '#f59e0b' : '#ef4444';
        return (
          <div
            key={rc.id}
            className="rounded-xl border transition-all"
            style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}
          >
            <button
              type="button"
              className="w-full p-4 flex items-start gap-3 text-left"
              onClick={() => setExpandedId(isOpen ? null : rc.id)}
            >
              <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${confColor}15` }}>
                <Sparkles size={16} color={confColor} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 justify-between">
                  <h4 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>{rc.title}</h4>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[11px] font-bold" style={{ color: confColor }}>{rc.confidenceScore}% conf.</span>
                    {isOpen ? <ChevronUp size={14} style={{ color: 'var(--color-text-muted)' }} /> : <ChevronDown size={14} style={{ color: 'var(--color-text-muted)' }} />}
                  </div>
                </div>
                <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>{rc.description}</p>
              </div>
            </button>

            {isOpen && (
              <div className="px-4 pb-4 space-y-4">
                {/* Evidence */}
                <div className="space-y-1.5">
                  <h5 className="text-xs font-semibold flex items-center gap-1.5" style={{ color: 'var(--color-text-muted)' }}>
                    <FileText size={12} /> Supporting Evidence
                  </h5>
                  {rc.evidence.map((e, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                      <span className="shrink-0" style={{ color: confColor }}>•</span>
                      {e}
                    </div>
                  ))}
                </div>

                {/* Linked Objects */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {rc.linkedMeetings.length > 0 && (
                    <div className="rounded-lg p-3" style={{ background: 'rgba(255,255,255,0.03)' }}>
                      <h5 className="text-[11px] font-semibold flex items-center gap-1.5 mb-2" style={{ color: '#14b8a6' }}>
                        <MessageSquare size={11} /> Linked Meetings
                      </h5>
                      {rc.linkedMeetings.map((m) => (
                        <div key={m.id} className="text-[11px] py-0.5" style={{ color: 'var(--color-text-secondary)' }}>
                          {m.title} <span style={{ color: 'var(--color-text-muted)' }}>({m.date})</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {rc.linkedRequirements.length > 0 && (
                    <div className="rounded-lg p-3" style={{ background: 'rgba(255,255,255,0.03)' }}>
                      <h5 className="text-[11px] font-semibold flex items-center gap-1.5 mb-2" style={{ color: '#6366f1' }}>
                        <FileText size={11} /> Linked Requirements
                      </h5>
                      {rc.linkedRequirements.map((r) => (
                        <div key={r.id} className="text-[11px] py-0.5" style={{ color: 'var(--color-text-secondary)' }}>
                          {r.id}: {r.title}
                        </div>
                      ))}
                    </div>
                  )}
                  {rc.linkedDecisions.length > 0 && (
                    <div className="rounded-lg p-3" style={{ background: 'rgba(255,255,255,0.03)' }}>
                      <h5 className="text-[11px] font-semibold flex items-center gap-1.5 mb-2" style={{ color: '#8b5cf6' }}>
                        <ShieldCheck size={11} /> Linked Decisions
                      </h5>
                      {rc.linkedDecisions.map((d) => (
                        <div key={d.id} className="text-[11px] py-0.5" style={{ color: 'var(--color-text-secondary)' }}>
                          {d.id}: {d.title}
                        </div>
                      ))}
                    </div>
                  )}
                  {rc.linkedDependencies.length > 0 && (
                    <div className="rounded-lg p-3" style={{ background: 'rgba(255,255,255,0.03)' }}>
                      <h5 className="text-[11px] font-semibold flex items-center gap-1.5 mb-2" style={{ color: '#f97316' }}>
                        <Link2 size={11} /> Linked Dependencies
                      </h5>
                      {rc.linkedDependencies.map((dep) => (
                        <div key={dep.id} className="text-[11px] py-0.5" style={{ color: 'var(--color-text-secondary)' }}>
                          {dep.id}: {dep.title}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Historical Pattern */}
                {rc.historicalPattern && (
                  <div className="rounded-lg p-3 text-xs" style={{ background: '#f59e0b08', color: 'var(--color-text-secondary)' }}>
                    <span className="font-semibold" style={{ color: '#f59e0b' }}>Historical Pattern: </span>
                    {rc.historicalPattern}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
