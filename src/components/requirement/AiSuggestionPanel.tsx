// ── AiSuggestionPanel Component ──────────────────────────────────────────────
import { useState } from 'react';
import { Sparkles, FileCheck2, ShieldAlert } from 'lucide-react';
import type { Requirement } from '../../types/requirements';
import Button from '../ui/Button';

interface AiSuggestionPanelProps {
  requirement: Requirement;
  onApplyRefinements?: (title: string, description: string) => void;
}

export default function AiSuggestionPanel({
  requirement: req,
  onApplyRefinements,
}: AiSuggestionPanelProps) {
  const suggestions = req.aiSuggestions;
  const [activeTab, setActiveTab] = useState<'content' | 'risks' | 'testing'>('content');
  const [applying, setApplying] = useState(false);

  const handleApplyClick = () => {
    if (!onApplyRefinements) return;
    setApplying(true);
    setTimeout(() => {
      onApplyRefinements(suggestions.betterTitle, suggestions.improvedDescription);
      setApplying(false);
      alert('AI suggestions applied successfully. A new version commit has been compiled.');
    }, 500);
  };

  return (
    <div
      className="p-5 rounded-[var(--radius-lg)] border flex flex-col gap-5 w-full"
      style={{
        background: 'var(--color-bg-card)',
        borderColor: 'var(--color-border)',
        boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
      }}
    >
      {/* Title */}
      <div className="flex items-start justify-between gap-3 border-b pb-3.5" style={{ borderColor: 'var(--color-border)' }}>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-teal)] flex items-center gap-1.5">
            <Sparkles size={14} />
            AI Requirement Copilot Suggestions
          </h3>
          <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">
            Automatically refining specifications, outlining assumptions, and estimating effort.
          </p>
        </div>

        {onApplyRefinements && (
          <Button
            variant="primary"
            size="sm"
            loading={applying}
            icon={<FileCheck2 size={12} />}
            onClick={handleApplyClick}
          >
            Apply Refinements
          </Button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b pb-2" style={{ borderColor: 'var(--color-border)' }}>
        {(['content', 'risks', 'testing'] as const).map((tab) => (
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
            {tab === 'content' ? 'Content & Effort' : tab === 'risks' ? 'Concerns & Risks' : 'Testing Specs'}
          </button>
        ))}
      </div>

      {/* Workspace panel */}
      <div className="flex flex-col gap-4 text-xs">
        
        {/* Content Tab */}
        {activeTab === 'content' && (
          <div className="flex flex-col gap-4">
            {/* Suggested Title */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Suggested Title</span>
              <p className="font-bold text-[var(--color-text-primary)] border-l-2 pl-3 border-[var(--color-accent-teal)] leading-snug">
                {suggestions.betterTitle}
              </p>
            </div>

            {/* Improved Description */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Refined Details description</span>
              <p className="p-3 rounded bg-[var(--color-bg-secondary)] border text-[var(--color-text-secondary)] leading-relaxed text-[11px]" style={{ borderColor: 'var(--color-border)' }}>
                {suggestions.improvedDescription}
              </p>
            </div>

            {/* Effort point */}
            <div className="flex items-center gap-3 p-3 rounded border bg-[var(--color-accent-teal)]/5" style={{ borderColor: 'var(--color-accent-teal)/20'.replace('/20', '33') }}>
              <div className="w-7 h-7 rounded-full bg-[var(--color-accent-teal)]/10 text-[var(--color-accent-teal)] flex items-center justify-center font-bold text-[10px]">
                SP
              </div>
              <div>
                <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] block">Estimated implementation effort</span>
                <strong className="text-xs text-[var(--color-text-primary)]">{suggestions.estimatedEffort}</strong>
              </div>
            </div>
          </div>
        )}

        {/* Risks & Concerns Tab */}
        {activeTab === 'risks' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Technical concerns */}
            <div className="p-3 border rounded flex flex-col gap-1" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)/10'.replace('/10', '1a') }}>
              <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Technical Risks</span>
              <ul className="list-disc pl-4 text-[10px] leading-relaxed text-[var(--color-text-secondary)]">
                {suggestions.technicalConcerns.map((tc, i) => <li key={i}>{tc}</li>)}
              </ul>
            </div>

            {/* Security concerns */}
            <div className="p-3 border rounded flex flex-col gap-1" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)/10'.replace('/10', '1a') }}>
              <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Security Guidelines</span>
              <ul className="list-disc pl-4 text-[10px] leading-relaxed text-[var(--color-text-secondary)]">
                {suggestions.securityConcerns.map((sc, i) => <li key={i}>{sc}</li>)}
              </ul>
            </div>

            {/* Assumptions */}
            <div className="p-3 border rounded flex flex-col gap-1" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)/10'.replace('/10', '1a') }}>
              <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Hidden Assumptions</span>
              <ul className="list-disc pl-4 text-[10px] leading-relaxed text-[var(--color-text-secondary)]">
                {suggestions.assumptions.map((asm, i) => <li key={i}>{asm}</li>)}
              </ul>
            </div>

            {/* Business Concerns */}
            <div className="p-3 border rounded flex flex-col gap-1" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)/10'.replace('/10', '1a') }}>
              <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Business Concerns</span>
              <ul className="list-disc pl-4 text-[10px] leading-relaxed text-[var(--color-text-secondary)]">
                {suggestions.businessConcerns.map((bc, i) => <li key={i}>{bc}</li>)}
              </ul>
            </div>
          </div>
        )}

        {/* Testing recommendations Tab */}
        {activeTab === 'testing' && (
          <div className="flex flex-col gap-4">
            {/* Missing criteria */}
            <div className="flex flex-col gap-2">
              <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Missing Acceptance Criteria Suggestions</span>
              <ul className="list-disc pl-5 text-[10px] leading-relaxed text-[var(--color-text-secondary)]">
                {suggestions.missingCriteria.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>

            {/* Edge Cases */}
            <div className="flex flex-col gap-2">
              <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Recommended Edge Cases to Test</span>
              <ul className="list-disc pl-5 text-[10px] leading-relaxed text-[var(--color-text-secondary)]">
                {suggestions.edgeCases.map((ec, i) => <li key={i}>{ec}</li>)}
              </ul>
            </div>

            {/* Recommendations */}
            <div className="p-3 rounded border bg-blue-500/5 flex gap-2.5" style={{ borderColor: 'rgba(59, 130, 246, 0.2)' }}>
              <ShieldAlert size={14} className="text-[#3B82F6] shrink-0 mt-0.5" />
              <div>
                <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">QA Recommendations</span>
                <p className="text-[10px] text-[var(--color-text-secondary)] mt-0.5">
                  {suggestions.testingRecommendations}
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
