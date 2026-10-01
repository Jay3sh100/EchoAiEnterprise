// ── RequirementDetailsPage ───────────────────────────────────────────────────
// Route: /projects/:projectId/requirements/:requirementId

import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  FileText,
  Clock,
  MessageSquare,
  CheckCircle2,
  Paperclip,
  ChevronLeft,
  Sparkles,
  Edit2,
  Video,
  GitBranch,
  HelpCircle,
  AlertTriangle,
  History,
} from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';

import { useAppData } from '../../hooks/useAppData';
import {
  getRequirementById,
  addRequirementComment,
  submitRequirementApproval,
  updateRequirement,
} from '../../api/requirements';
import type { Requirement } from '../../types/requirements';
import {
  RequirementPriorityBadge,
  RequirementStatusBadge,
  RequirementTypeTag,
} from '../../components/requirement/StatusBadges';
import TraceabilityMatrix from '../../components/requirement/TraceabilityMatrix';
import KnowledgeGraph from '../../components/requirement/KnowledgeGraph';
import ApprovalTimeline from '../../components/requirement/ApprovalTimeline';
import AiSuggestionPanel from '../../components/requirement/AiSuggestionPanel';
import { cn } from '../../utils/helpers';

type DetailTab =
  | 'overview'
  | 'history'
  | 'traceability'
  | 'dependencies'
  | 'approvals'
  | 'comments'
  | 'ai-insights';

const TABS: { id: DetailTab; label: string; icon: React.ReactNode }[] = [
  { id: 'overview', label: 'Overview Specs', icon: <FileText size={13} /> },
  { id: 'history', label: 'Version Revisions', icon: <Clock size={13} /> },
  { id: 'traceability', label: 'Traceability Matrix', icon: <GitBranch size={13} /> },
  { id: 'dependencies', label: 'Linked Graph Relations', icon: <Paperclip size={13} /> },
  { id: 'approvals', label: 'Sign Approvals', icon: <CheckCircle2 size={13} /> },
  { id: 'comments', label: 'Discussions', icon: <MessageSquare size={13} /> },
  { id: 'ai-insights', label: 'AI Suggestion Copilot', icon: <Sparkles size={13} /> },
];

export default function RequirementDetailsPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId, requirementId } = useParams<{ projectId: string; requirementId: string }>();
  const navigate = useNavigate();

  const [req, setReq] = useState<Requirement | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');

  // Comment Form state
  const [commentText, setCommentText] = useState('');
  const [addingComment, setAddingComment] = useState(false);

  const fetchRequirement = useCallback(async () => {
    if (!requirementId) return;
    setLoading(true);
    try {
      const res = await getRequirementById(requirementId);
      setReq(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [requirementId]);

  useEffect(() => {
    fetchRequirement();
  }, [fetchRequirement]);

  const handlePostComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!requirementId || !commentText.trim()) return;

    setAddingComment(true);
    try {
      await addRequirementComment(requirementId, 'Sarah Connor', 'Product Manager', commentText.trim());
      setCommentText('');
      const res = await getRequirementById(requirementId);
      setReq(res);
    } catch (err) {
      alert('Failed to post comment.');
    } finally {
      setAddingComment(false);
    }
  };

  const handleSignOffApproval = async (
    stepId: string,
    decision: 'Approved' | 'Rejected',
    comment: string
  ) => {
    if (!requirementId) return;
    try {
      const updated = await submitRequirementApproval(requirementId, stepId, decision, comment);
      setReq(updated);
    } catch (err) {
      alert('Failed to submit approval.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)' }}>
        <Sidebar org={MOCK_ORG} />
        <div className="flex-1 flex flex-col h-screen overflow-y-auto">
          <DashboardHeader org={MOCK_ORG} />
          <div className="flex-1 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border-4 border-[var(--color-accent-teal)]/20 border-t-[var(--color-accent-teal)] animate-spin" />
          </div>
        </div>
      </div>
    );
  }

  if (!req) {
    return (
      <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)' }}>
        <Sidebar org={MOCK_ORG} />
        <div className="flex-1 flex flex-col h-screen overflow-y-auto">
          <DashboardHeader org={MOCK_ORG} />
          <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <h2 className="text-xl font-bold">Requirement Not Found</h2>
            <Button variant="primary" className="mt-4" onClick={() => navigate(`/projects/${projectId}/requirements`)}>
              Back to Dashboard
            </Button>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}
    >
      <Sidebar org={MOCK_ORG} />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />

        <main className="flex-1 p-6 flex flex-col gap-6 max-w-7xl w-full mx-auto animate-fadeIn">
          
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b pb-4" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex items-center gap-3">
              <Button
                id="btn-back-to-dashboard"
                variant="ghost"
                size="sm"
                icon={<ChevronLeft size={14} />}
                onClick={() => navigate(`/projects/${projectId}/requirements`)}
              >
                Back to Dashboard
              </Button>
              <div className="h-6 w-px" style={{ background: 'var(--color-border)' }} />
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-lg font-bold tracking-tight">{req.id}: {req.title}</h1>
                  <RequirementTypeTag type={req.type} />
                  <RequirementPriorityBadge priority={req.priority} />
                  <RequirementStatusBadge status={req.status} />
                </div>
                
                <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                  Version: <strong>{req.version}</strong> · Owner: <strong>{req.owner}</strong> · Last updated:{' '}
                  <strong>{new Date(req.lastUpdated).toLocaleString()}</strong>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                icon={<History size={13} />}
                onClick={() => navigate(`/projects/${projectId}/requirements/${req.id}/history`)}
              >
                Version Timeline
              </Button>
              <Button
                variant="primary"
                size="sm"
                icon={<Edit2 size={13} />}
                onClick={() => navigate(`/projects/${projectId}/requirements/${req.id}/history?compare=true`)}
              >
                Compare Versions
              </Button>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1 bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Complexity Scope</span>
              <p className="text-base font-bold tracking-tight">{req.complexity} complexity</p>
            </div>

            <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1 bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Story Points Size</span>
              <p className="text-base font-bold tracking-tight">{req.storyPoints} points</p>
            </div>

            <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1 bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">AI Discovery Match</span>
              <p className="text-base font-bold tracking-tight text-[var(--color-accent-teal)]">
                {req.aiConfidence ? `${Math.round(req.aiConfidence * 100)}%` : 'N/A'}
              </p>
            </div>

            <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1 bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Linked Nodes count</span>
              <p className="text-base font-bold tracking-tight text-[var(--color-accent-violet)]">
                {Object.values(req.linkedData).flat().length} nodes
              </p>
            </div>
          </div>

          {/* Tabs Navigation bar */}
          <div className="flex border-b overflow-x-auto no-scrollbar" style={{ borderColor: 'var(--color-border)' }} role="tablist">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex items-center gap-1.5 px-5 py-3 text-xs font-semibold border-b-2 -mb-px whitespace-nowrap transition-all duration-150',
                  activeTab === tab.id
                    ? 'border-[var(--color-accent-teal)] text-[var(--color-accent-teal)] bg-[var(--color-accent-teal)]/5'
                    : 'border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]',
                )}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Workspace Panels and Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
            
            {/* Main tab panel */}
            <div className="lg:col-span-3 flex flex-col gap-6">
              
              {/* ── OVERVIEW TAB ── */}
              {activeTab === 'overview' && (
                <div className="flex flex-col gap-5">
                  {/* Summary & Description */}
                  <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4" style={{ borderColor: 'var(--color-border)' }}>
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-accent-teal)]">Specification description</span>
                      <p className="text-xs leading-relaxed text-[var(--color-text-secondary)] mt-2 font-mono whitespace-pre-wrap">
                        {req.description}
                      </p>
                    </div>

                    <div className="border-t pt-4" style={{ borderColor: 'var(--color-border)' }}>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Business Value justification</span>
                      <p className="text-xs leading-relaxed text-[var(--color-text-secondary)] mt-1.5 font-mono">
                        {req.businessValue}
                      </p>
                    </div>
                  </div>

                  {/* Acceptance Criteria */}
                  <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-3" style={{ borderColor: 'var(--color-border)' }}>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-primary)]">
                      Acceptance Criteria Checklist
                    </h3>
                    <ul className="list-disc pl-5 text-xs text-[var(--color-text-secondary)] flex flex-col gap-1.5">
                      {req.acceptanceCriteria.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Success metrics */}
                  <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-3" style={{ borderColor: 'var(--color-border)' }}>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-primary)]">
                      Success metrics & KPIs
                    </h3>
                    <ul className="list-disc pl-5 text-xs text-[var(--color-text-secondary)] flex flex-col gap-1.5">
                      {req.successMetrics.map((sm, i) => (
                        <li key={i}>{sm}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* ── HISTORY TAB ── */}
              {activeTab === 'history' && (
                <div className="flex flex-col gap-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    Requirement Version logs
                  </h3>
                  <div className="relative pl-6 border-l flex flex-col gap-6" style={{ borderColor: 'var(--color-border)' }}>
                    {req.versions.map((v, i) => (
                      <div key={i} className="relative flex flex-col gap-1.5 text-xs">
                        <div className="absolute -left-[31px] top-0.5 w-3.5 h-3.5 rounded-full flex items-center justify-center border bg-[var(--color-bg-card)] text-[var(--color-accent-teal)]" style={{ borderColor: 'var(--color-accent-teal)' }}>
                          <Clock size={10} />
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[var(--color-text-primary)]">{v.versionNumber}</span>
                          <span className="text-[10px] text-[var(--color-text-muted)]">
                            {new Date(v.createdAt).toLocaleString()} by {v.createdBy}
                          </span>
                        </div>
                        <p style={{ color: 'var(--color-text-secondary)' }}>Reason: {v.reason}</p>
                        {v.meetingSource && (
                          <div className="flex items-center gap-1.5 p-1.5 rounded bg-[var(--color-bg-secondary)] border text-[9px] mt-0.5" style={{ borderColor: 'var(--color-border)' }}>
                            <Video size={10} className="text-[#F59E0B]" />
                            <span>Linked source: <strong>{v.meetingSource}</strong></span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── TRACEABILITY TAB ── */}
              {activeTab === 'traceability' && (
                <TraceabilityMatrix requirement={req} />
              )}

              {/* ── DEPENDENCIES TAB ── */}
              {activeTab === 'dependencies' && (
                <KnowledgeGraph requirement={req} />
              )}

              {/* ── APPROVALS TAB ── */}
              {activeTab === 'approvals' && (
                <ApprovalTimeline steps={req.approvals} onSubmitSignOff={handleSignOffApproval} />
              )}

              {/* ── COMMENTS TAB ── */}
              {activeTab === 'comments' && (
                <div className="flex flex-col gap-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    Discussions Thread
                  </h3>

                  <div className="flex flex-col gap-3">
                    {req.comments.length === 0 ? (
                      <div className="p-8 border border-dashed rounded-[var(--radius-lg)] text-center text-xs text-[var(--color-text-muted)]" style={{ borderColor: 'var(--color-border)' }}>
                        No comments posted yet.
                      </div>
                    ) : (
                      req.comments.map((c) => (
                        <div key={c.id} className="p-4 rounded border bg-[var(--color-bg-secondary)]/30 flex flex-col gap-1.5" style={{ borderColor: 'var(--color-border)' }}>
                          <div className="flex items-center justify-between gap-3 text-xs">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-[var(--color-text-primary)]">{c.author}</span>
                              <span className="text-[10px] text-[var(--color-text-muted)]">({c.role})</span>
                            </div>
                            <span className="text-[9px] text-[var(--color-text-muted)]">
                              {new Date(c.createdAt).toLocaleString()}
                            </span>
                          </div>
                          <p className="text-xs text-[var(--color-text-secondary)]">{c.text}</p>
                        </div>
                      ))
                    )}
                  </div>

                  <form onSubmit={handlePostComment} className="flex flex-col gap-3 border-t pt-4" style={{ borderColor: 'var(--color-border)' }}>
                    <textarea
                      id="req-comment-textarea"
                      placeholder="Comment on this requirement specification..."
                      rows={3}
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      className="w-full p-3 text-xs rounded border outline-none bg-[var(--color-bg-secondary)]"
                      style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
                      required
                    />
                    <div className="flex justify-end">
                      <Button type="submit" variant="primary" size="sm" loading={addingComment}>
                        Submit Comment
                      </Button>
                    </div>
                  </form>
                </div>
              )}

              {/* ── AI SUGGESTIONS COPILOT TAB ── */}
              {activeTab === 'ai-insights' && (
                <AiSuggestionPanel
                  requirement={req}
                  onApplyRefinements={async (nextTitle, nextDesc) => {
                    const updated = await updateRequirement(
                      req.id,
                      { title: nextTitle, description: nextDesc },
                      'Applied AI refinements'
                    );
                    setReq(updated);
                  }}
                />
              )}

            </div>

            {/* Right sidebar AI Insights */}
            <div className="flex flex-col gap-6">
              
              {/* Generated From info */}
              <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4 text-xs" style={{ borderColor: 'var(--color-border)' }}>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-accent-teal)] flex items-center gap-1">
                  <Sparkles size={12} />
                  AI Origin Trace
                </h4>

                <div className="flex flex-col gap-3">
                  <div>
                    <span className="text-[10px] text-[var(--color-text-muted)] block">Source Type</span>
                    <strong className="text-[var(--color-text-primary)] mt-0.5 block">{req.aiInsights.generatedFrom.type}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-[var(--color-text-muted)] block">Source Node</span>
                    <strong className="text-[var(--color-text-primary)] mt-0.5 block">{req.aiInsights.generatedFrom.sourceTitle}</strong>
                  </div>
                  {req.aiInsights.generatedFrom.snippet && (
                    <div className="p-2 rounded bg-[var(--color-bg-secondary)] text-[10px] font-mono leading-relaxed mt-1" style={{ color: 'var(--color-text-muted)' }}>
                      &ldquo;{req.aiInsights.generatedFrom.snippet}&rdquo;
                    </div>
                  )}
                </div>
              </div>

              {/* Potential Risks */}
              <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-3 text-xs" style={{ borderColor: 'var(--color-border)' }}>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-error)] flex items-center gap-1">
                  <AlertTriangle size={12} />
                  Potential Risks Detected
                </h4>
                <ul className="list-disc pl-4 text-[10px] leading-relaxed text-[var(--color-text-secondary)] flex flex-col gap-1.5">
                  {req.aiInsights.potentialRisks.map((r, idx) => (
                    <li key={idx}>{r}</li>
                  ))}
                </ul>
              </div>

              {/* Similar Requirements (Duplicate detection) */}
              <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-3 text-xs" style={{ borderColor: 'var(--color-border)' }}>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-[#F59E0B] flex items-center gap-1">
                  <HelpCircle size={12} />
                  Similar Specs (Duplicate check)
                </h4>
                {req.aiInsights.similarRequirements.length === 0 ? (
                  <p className="text-[10px] text-[var(--color-text-muted)]">No duplicate conflicts detected.</p>
                ) : (
                  <div className="flex flex-col gap-2">
                    {req.aiInsights.similarRequirements.map((s, idx) => (
                      <div key={idx} className="flex justify-between items-center gap-2 p-1.5 border rounded bg-[var(--color-bg-secondary)]/50" style={{ borderColor: 'var(--color-border)' }}>
                        <span className="font-semibold truncate">{s.title}</span>
                        <span className="font-bold text-[var(--color-accent-teal)] shrink-0">{Math.round(s.similarity * 100)}%</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

          </div>

        </main>
      </div>
    </div>
  );
}
