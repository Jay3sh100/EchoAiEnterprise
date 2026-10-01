// ── RecommendationPanel Component ────────────────────────────────────────────
import { useState } from 'react';
import { Sparkles, ShieldCheck, DollarSign, Clock, Users } from 'lucide-react';
import type { Decision } from '../../types/decisions';
import Button from '../ui/Button';

interface RecommendationPanelProps {
  decision: Decision;
  onApplyRefinements?: (title: string, summary: string) => void;
}

export default function RecommendationPanel({
  decision: dec,
  onApplyRefinements,
}: RecommendationPanelProps) {
  const recs = dec.aiRecommendations;
  const [activeTab, setActiveTab] = useState<'structural' | 'scheduling' | 'security'>('structural');
  const [applying, setApplying] = useState(false);

  const handleApplyClick = () => {
    if (!onApplyRefinements) return;
    setApplying(true);
    setTimeout(() => {
      onApplyRefinements(dec.title, dec.summary);
      setApplying(false);
      alert('AI refinements applied successfully.');
    }, 500);
  };

  return (
    <div
      className="p-5 rounded-[var(--radius-lg)] border flex flex-col gap-5 w-full bg-[var(--color-bg-card)]"
      style={{ borderColor: 'var(--color-border)' }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 border-b pb-3.5" style={{ borderColor: 'var(--color-border)' }}>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-teal)] flex items-center gap-1.5">
            <Sparkles size={14} />
            AI Decision Copilot Recommendations
          </h3>
          <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">
            AI-generated recommendations detailing downstream impacts, potential risks, and testing guidelines.
          </p>
        </div>

        {onApplyRefinements && (
          <Button
            variant="primary"
            size="sm"
            loading={applying}
            onClick={handleApplyClick}
          >
            Apply Refinements
          </Button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b pb-2" style={{ borderColor: 'var(--color-border)' }}>
        {(['structural', 'scheduling', 'security'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded border transition-colors cursor-pointer"
            style={{
              background: activeTab === tab ? 'var(--color-accent-teal)/10'.replace('/10', '1a') : 'transparent',
              borderColor: activeTab === tab ? 'var(--color-accent-teal)' : 'var(--color-border)',
              color: activeTab === tab ? 'var(--color-accent-teal)' : 'var(--color-text-muted)',
            }}
          >
            {tab === 'structural' ? 'Structural Impacts' : tab === 'scheduling' ? 'Schedule & Cost' : 'Security & Compliance'}
          </button>
        ))}
      </div>

      {/* Panel contents */}
      <div className="flex flex-col gap-4 text-xs">
        
        {/* Structural Tab */}
        {activeTab === 'structural' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-3 border rounded bg-[var(--color-bg-secondary)]/20" style={{ borderColor: 'var(--color-border)' }}>
              <span className="text-[9px] font-bold uppercase text-[var(--color-text-muted)] block mb-1">Business Impact</span>
              <p className="text-[10px] text-[var(--color-text-secondary)] leading-relaxed">{recs.businessImpact}</p>
            </div>

            <div className="p-3 border rounded bg-[var(--color-bg-secondary)]/20" style={{ borderColor: 'var(--color-border)' }}>
              <span className="text-[9px] font-bold uppercase text-[var(--color-text-muted)] block mb-1">Technical Impact</span>
              <p className="text-[10px] text-[var(--color-text-secondary)] leading-relaxed">{recs.technicalImpact}</p>
            </div>

            <div className="p-3 border rounded bg-[var(--color-bg-secondary)]/20" style={{ borderColor: 'var(--color-border)' }}>
              <span className="text-[9px] font-bold uppercase text-[var(--color-text-muted)] block mb-1">Long-term Maintainability</span>
              <p className="text-[10px] text-[var(--color-text-secondary)] leading-relaxed">{recs.longTermMaintainability}</p>
            </div>
          </div>
        )}

        {/* Scheduling & Cost Tab */}
        {activeTab === 'scheduling' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded border bg-[var(--color-bg-secondary)]/10 flex gap-3" style={{ borderColor: 'var(--color-border)' }}>
              <DollarSign size={16} className="text-[var(--color-accent-teal)] shrink-0 mt-0.5" />
              <div>
                <span className="text-[9px] font-bold uppercase text-[var(--color-text-muted)] block">Estimated Cost</span>
                <strong className="text-xs text-[var(--color-text-primary)] block mt-0.5">{recs.estimatedCostImpact}</strong>
              </div>
            </div>

            <div className="p-4 rounded border bg-[var(--color-bg-secondary)]/10 flex gap-3" style={{ borderColor: 'var(--color-border)' }}>
              <Clock size={16} className="text-[#F59E0B] shrink-0 mt-0.5" />
              <div>
                <span className="text-[9px] font-bold uppercase text-[var(--color-text-muted)] block">Timeline Shift</span>
                <strong className="text-xs text-[var(--color-text-primary)] block mt-0.5">{recs.estimatedTimelineImpact}</strong>
              </div>
            </div>

            <div className="p-4 rounded border bg-[var(--color-bg-secondary)]/10 flex gap-3" style={{ borderColor: 'var(--color-border)' }}>
              <Users size={16} className="text-[var(--color-accent-violet)] shrink-0 mt-0.5" />
              <div>
                <span className="text-[9px] font-bold uppercase text-[var(--color-text-muted)] block">Resource Shift</span>
                <strong className="text-xs text-[var(--color-text-primary)] block mt-0.5">{recs.resourceImpact}</strong>
              </div>
            </div>
          </div>
        )}

        {/* Security & Compliance Tab */}
        {activeTab === 'security' && (
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3 border rounded" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-[9px] font-bold uppercase text-[var(--color-text-muted)] block mb-1">Security Impact</span>
                <p className="text-[10px] text-[var(--color-text-secondary)] leading-relaxed">{recs.securityImpact}</p>
              </div>

              <div className="p-3 border rounded" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-[9px] font-bold uppercase text-[var(--color-text-muted)] block mb-1">Compliance Guidelines</span>
                <p className="text-[10px] text-[var(--color-text-secondary)] leading-relaxed">{recs.complianceImpact}</p>
              </div>
            </div>

            <div className="p-3 border rounded bg-blue-500/5 flex gap-2.5" style={{ borderColor: 'rgba(59, 130, 246, 0.2)' }}>
              <ShieldCheck size={14} className="text-[#3B82F6] shrink-0 mt-0.5" />
              <div>
                <span className="text-[9px] font-bold uppercase text-[var(--color-text-muted)] block">QA & Testing Guidelines</span>
                <p className="text-[10px] text-[var(--color-text-secondary)] mt-0.5">
                  {recs.testingImpact}
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
