// ── ApprovalWorkflow Component ────────────────────────────────────────────────
import { useState } from 'react';
import { CheckCircle2, XCircle, Clock, Send, MessageSquare } from 'lucide-react';
import type { ApprovalStep } from '../../types/documents';
import Button from '../ui/Button';
import Textarea from '../ui/Textarea';

interface ApprovalWorkflowProps {
  steps: ApprovalStep[];
  onSubmitDecision: (stepId: string, decision: 'Approved' | 'Rejected', comment: string) => void;
}

export default function ApprovalWorkflow({
  steps,
  onSubmitDecision,
}: ApprovalWorkflowProps) {
  const [selectedStepId, setSelectedStepId] = useState<string>('');
  const [decision, setDecision] = useState<'Approved' | 'Rejected'>('Approved');
  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const activeStep = steps.find((s) => s.id === selectedStepId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStepId) return;
    setSubmitting(true);
    setTimeout(() => {
      onSubmitDecision(selectedStepId, decision, commentText.trim());
      setCommentText('');
      setSelectedStepId('');
      setSubmitting(false);
    }, 400);
  };

  const getDecisionIcon = (dec: ApprovalStep['decision']) => {
    if (dec === 'Approved') return <CheckCircle2 size={14} className="text-[var(--color-success)]" />;
    if (dec === 'Rejected') return <XCircle size={14} className="text-[var(--color-error)]" />;
    return <Clock size={14} className="text-[var(--color-text-muted)] animate-pulse" />;
  };

  const getDecisionBg = (dec: ApprovalStep['decision']) => {
    if (dec === 'Approved') return 'rgba(16, 185, 129, 0.05)';
    if (dec === 'Rejected') return 'rgba(239, 68, 68, 0.05)';
    return 'var(--color-bg-secondary)';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      
      {/* List of approver review rows */}
      <div className="md:col-span-2 flex flex-col gap-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
          Review Matrix Status
        </h3>

        <div className="flex flex-col gap-3">
          {steps.map((step) => {
            const hasDecision = step.decision !== 'Pending';
            return (
              <div
                key={step.id}
                className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-2 transition-all"
                style={{
                  background: getDecisionBg(step.decision),
                  borderColor: 'var(--color-border)',
                }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[var(--color-accent-teal)]/10 text-[var(--color-accent-teal)] flex items-center justify-center font-bold text-xs shrink-0">
                      {step.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                        {step.name}
                      </h4>
                      <span className="text-[9px]" style={{ color: 'var(--color-text-muted)' }}>
                        {step.role}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {getDecisionIcon(step.decision)}
                    <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-secondary)' }}>
                      {step.decision}
                    </span>
                  </div>
                </div>

                {/* Approver comments */}
                {step.comment && (
                  <div className="mt-2 p-2.5 rounded bg-[var(--color-bg-card)] border border-[var(--color-border)] text-xs flex gap-2">
                    <MessageSquare size={13} className="shrink-0 mt-0.5 text-[var(--color-text-muted)]" />
                    <div className="flex-1 min-w-0">
                      <p style={{ color: 'var(--color-text-secondary)' }}>{step.comment}</p>
                      {step.date && (
                        <span className="text-[9px] mt-1 block" style={{ color: 'var(--color-text-muted)' }}>
                          Submitted: {new Date(step.date).toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Action button to select for signing if pending */}
                {!hasDecision && (
                  <div className="flex justify-end mt-1 border-t pt-2" style={{ borderColor: 'var(--color-border)' }}>
                    <button
                      type="button"
                      onClick={() => setSelectedStepId(step.id)}
                      className="text-[10px] font-bold text-[var(--color-accent-teal)] hover:underline cursor-pointer"
                    >
                      Sign as {step.name} &rarr;
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Decision Submission Board */}
      <div className="flex flex-col gap-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
          Submit Decision
        </h3>

        {selectedStepId && activeStep ? (
          <form
            onSubmit={handleSubmit}
            className="p-5 rounded-[var(--radius-lg)] border flex flex-col gap-4"
            style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
          >
            <div>
              <span className="text-[10px] uppercase font-bold text-[var(--color-accent-teal)]">signing credentials</span>
              <h4 className="text-xs font-bold text-[var(--color-text-primary)] mt-0.5">{activeStep.name}</h4>
              <p className="text-[9px] text-[var(--color-text-muted)]">{activeStep.role}</p>
            </div>

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => setDecision('Approved')}
                className="flex-1 py-1.5 rounded border text-[10px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                style={{
                  background: decision === 'Approved' ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
                  borderColor: decision === 'Approved' ? 'var(--color-success)' : 'var(--color-border)',
                  color: decision === 'Approved' ? 'var(--color-success)' : 'var(--color-text-muted)',
                }}
              >
                <CheckCircle2 size={12} />
                Approve
              </button>
              <button
                type="button"
                onClick={() => setDecision('Rejected')}
                className="flex-1 py-1.5 rounded border text-[10px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                style={{
                  background: decision === 'Rejected' ? 'rgba(239, 68, 68, 0.1)' : 'transparent',
                  borderColor: decision === 'Rejected' ? 'var(--color-error)' : 'var(--color-border)',
                  color: decision === 'Rejected' ? 'var(--color-error)' : 'var(--color-text-muted)',
                }}
              >
                <XCircle size={12} />
                Reject
              </button>
            </div>

            <Textarea
              id="signing-comment-input"
              label="Review Remarks"
              placeholder="Add verification notes or reason for rejection..."
              rows={3}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />

            <div className="flex gap-2 mt-1">
              <Button variant="secondary" size="sm" className="flex-1 text-[10px]" onClick={() => setSelectedStepId('')}>
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                className="flex-1 text-[10px]"
                loading={submitting}
                icon={<Send size={11} />}
              >
                Submit Sign
              </Button>
            </div>
          </form>
        ) : (
          <div
            className="p-5 border border-dashed rounded-[var(--radius-lg)] text-center text-xs flex flex-col gap-1 items-center justify-center py-10"
            style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
          >
            <span>No reviewer selected.</span>
            <span>Click &quot;Sign as...&quot; in the review list to submit decisions.</span>
          </div>
        )}
      </div>

    </div>
  );
}
