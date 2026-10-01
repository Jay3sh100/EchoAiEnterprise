// ── ChangeCard Component ──────────────────────────────────────────────────────
import { useState } from 'react';
import { Sparkles, Video } from 'lucide-react';
import type { RequirementChangeRequest } from '../../types/requirements';
import Button from '../ui/Button';

interface ChangeCardProps {
  changeRequest: RequirementChangeRequest;
  onAccept: (id: string) => void;
  onReject: (id: string) => void;
  onReview: (id: string) => void;
}

export default function ChangeCard({
  changeRequest: cr,
  onAccept,
  onReject,
  onReview,
}: ChangeCardProps) {
  const [showDiff, setShowDiff] = useState(false);
  const [processing, setProcessing] = useState<string | null>(null);

  const handleAction = async (action: 'accept' | 'reject' | 'review') => {
    setProcessing(action);
    try {
      if (action === 'accept') await onAccept(cr.id);
      else if (action === 'reject') await onReject(cr.id);
      else await onReview(cr.id);
    } catch (e) {
      alert('Action execution failed.');
    } finally {
      setProcessing(null);
    }
  };

  const getImpactColor = (imp: string) => {
    if (imp === 'Critical') return 'var(--color-error)';
    if (imp === 'High') return '#F59E0B';
    return '#3B82F6';
  };

  const getChangeTypeBg = (type: string) => {
    if (type.includes('Conflict')) return 'rgba(239, 68, 68, 0.08)';
    if (type.includes('Duplicate')) return 'rgba(245, 158, 11, 0.08)';
    return 'rgba(16, 185, 129, 0.08)';
  };

  const getChangeTypeColor = (type: string) => {
    if (type.includes('Conflict')) return 'var(--color-error)';
    if (type.includes('Duplicate')) return '#F59E0B';
    return 'var(--color-success)';
  };

  return (
    <div
      className="p-5 rounded-[var(--radius-lg)] border flex flex-col gap-4 relative transition-all"
      style={{
        background: 'var(--color-bg-card)',
        borderColor: 'var(--color-border)',
      }}
    >
      {/* Header Info */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <span
            className="text-[8px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider"
            style={{
              background: getChangeTypeBg(cr.changeType),
              color: getChangeTypeColor(cr.changeType),
              borderColor: getChangeTypeColor(cr.changeType),
            }}
          >
            {cr.changeType}
          </span>
          <h4 className="text-xs font-bold text-[var(--color-text-primary)] leading-snug mt-2">
            {cr.requirementTitle}
          </h4>
        </div>

        {/* AI Confidence badge */}
        <div className="text-right shrink-0">
          <span className="text-[10px] font-bold text-[var(--color-accent-teal)] flex items-center gap-0.5 justify-end">
            <Sparkles size={11} />
            {Math.round(cr.confidence * 100)}% Match
          </span>
          <span className="text-[8px] text-[var(--color-text-muted)] block mt-0.5">
            Confidence Index
          </span>
        </div>
      </div>

      {/* Suggested Action Summary description */}
      <p className="text-[10px] leading-relaxed text-[var(--color-text-secondary)]">
        <strong>Suggested Action:</strong> {cr.suggestedAction}
      </p>

      {/* Detected From source meeting minutes */}
      <div className="flex items-center gap-1.5 p-2 rounded bg-[var(--color-bg-secondary)] border text-[9px] text-[var(--color-text-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
        <Video size={11} className="text-[#F59E0B]" />
        <span>Detected From: <strong>{cr.detectedFrom}</strong></span>
      </div>

      {/* Diffs specifications comparator */}
      {showDiff && (
        <div className="flex flex-col gap-2.5 p-3 rounded border bg-[var(--color-bg-secondary)]/30 text-[9.5px] font-mono leading-relaxed" style={{ borderColor: 'var(--color-border)' }}>
          {cr.originalDescription && (
            <div>
              <span className="text-[8px] font-bold text-[var(--color-error)] uppercase tracking-wider block mb-1">- Original description</span>
              <p className="line-through text-[var(--color-text-muted)] pl-2">{cr.originalDescription}</p>
            </div>
          )}
          <div>
            <span className="text-[8px] font-bold text-[var(--color-success)] uppercase tracking-wider block mb-1">+ Suggested description</span>
            <p className="text-[var(--color-text-primary)] pl-2">{cr.suggestedDescription}</p>
          </div>
        </div>
      )}

      {/* Bottom controls */}
      <div className="flex items-center justify-between gap-3 border-t pt-3 mt-1" style={{ borderColor: 'var(--color-border)' }}>
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-semibold text-[var(--color-text-muted)]">Impact:</span>
          <span className="text-[9px] font-bold uppercase tracking-wider" style={{ color: getImpactColor(cr.impactLevel) }}>
            {cr.impactLevel}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {cr.originalDescription || cr.suggestedDescription ? (
            <button
              type="button"
              onClick={() => setShowDiff(!showDiff)}
              className="text-[10px] font-bold text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:underline mr-1 cursor-pointer"
            >
              {showDiff ? 'Hide Diffs' : 'View Diffs'}
            </button>
          ) : null}

          {cr.status === 'Pending' ? (
            <>
              <Button
                variant="secondary"
                size="sm"
                className="py-1 text-[9px]"
                loading={processing === 'reject'}
                disabled={!!processing}
                onClick={() => handleAction('reject')}
              >
                Reject
              </Button>
              <Button
                variant="secondary"
                size="sm"
                className="py-1 text-[9px]"
                loading={processing === 'review'}
                disabled={!!processing}
                onClick={() => handleAction('review')}
              >
                Review
              </Button>
              <Button
                variant="primary"
                size="sm"
                className="py-1 text-[9px] bg-[var(--color-accent-teal)] text-black"
                loading={processing === 'accept'}
                disabled={!!processing}
                onClick={() => handleAction('accept')}
              >
                Accept
              </Button>
            </>
          ) : (
            <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] px-2 py-0.5 rounded bg-[var(--color-bg-secondary)] border border-[var(--color-border)]">
              {cr.status}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
