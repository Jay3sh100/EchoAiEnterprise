// ── DecisionDetailsPage ───────────────────────────────────────────────────────
// Route: /projects/:projectId/decisions/:decisionId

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
  HelpCircle,
  AlertTriangle,
  History,
  ShieldCheck,
} from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';

import { useAppData } from '../../hooks/useAppData';
import {
  getDecisionById,
  addDecisionComment,
  submitDecisionApproval,
  updateDecision,
} from '../../api/decisions';
import type { Decision } from '../../types/decisions';
import {
  DecisionPriorityBadge,
  DecisionStatusBadge,
  DecisionTypeTag,
} from '../../components/decision/StatusBadges';
import ImpactDashboard from '../../components/decision/ImpactDashboard';
import DecisionTimeline from '../../components/decision/DecisionTimeline';
import DecisionRelationsGraph from '../../components/decision/DecisionRelationsGraph';
import ApprovalTimeline from '../../components/decision/ApprovalTimeline';
import VersionHistory from '../../components/decision/VersionHistory';
import RecommendationPanel from '../../components/decision/RecommendationPanel';
import { cn } from '../../utils/helpers';

type DetailTab =
  | 'overview'
  | 'impact'
  | 'timeline'
  | 'history'
  | 'dependencies'
  | 'approvals'
  | 'comments'
  | 'ai-insights'
  | 'recommendations';

const TABS: { id: DetailTab; label: string; icon: React.ReactNode }[] = [
  { id: 'overview', label: 'Overview', icon: <FileText size={13} /> },
  { id: 'impact', label: 'Impact Analysis', icon: <AlertTriangle size={13} /> },
  { id: 'timeline', label: 'Timeline Stages', icon: <Clock size={13} /> },
  { id: 'dependencies', label: 'Relations Graph', icon: <Paperclip size={13} /> },
  { id: 'approvals', label: 'Sign Approvals', icon: <CheckCircle2 size={13} /> },
  { id: 'history', label: 'Revisions Compare', icon: <History size={13} /> },
  { id: 'comments', label: 'Discussions', icon: <MessageSquare size={13} /> },
  { id: 'ai-insights', label: 'AI Detection Traces', icon: <Sparkles size={13} /> },
  { id: 'recommendations', label: 'AI Copilot Recs', icon: <ShieldCheck size={13} /> },
];

export default function DecisionDetailsPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId, decisionId } = useParams<{ projectId: string; decisionId: string }>();
  const navigate = useNavigate();

  const [dec, setDec] = useState<Decision | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');

  // Comment form state
  const [commentText, setCommentText] = useState('');
  const [addingComment, setAddingComment] = useState(false);

  const fetchDecision = useCallback(async () => {
    if (!decisionId) return;
    setLoading(true);
    try {
      const res = await getDecisionById(decisionId);
      setDec(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [decisionId]);

  useEffect(() => {
    fetchDecision();
  }, [fetchDecision]);

  const handlePostComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!decisionId || !commentText.trim()) return;

    setAddingComment(true);
    try {
      await addDecisionComment(decisionId, 'Sarah Connor', 'Product Manager', commentText.trim());
      setCommentText('');
      const res = await getDecisionById(decisionId);
      setDec(res);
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
    if (!decisionId) return;
    try {
      const updated = await submitDecisionApproval(decisionId, stepId, decision, comment);
      setDec(updated);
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

  if (!dec) {
    return (
      <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)' }}>
        <Sidebar org={MOCK_ORG} />
        <div className="flex-1 flex flex-col h-screen overflow-y-auto">
          <DashboardHeader org={MOCK_ORG} />
          <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <h2 className="text-xl font-bold">Decision Asset Not Found</h2>
            <Button variant="primary" className="mt-4" onClick={() => navigate(`/projects/${projectId}/decisions`)}>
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
                id="btn-dec-details-back"
                variant="ghost"
                size="sm"
                icon={<ChevronLeft size={14} />}
                onClick={() => navigate(`/projects/${projectId}/decisions`)}
              >
                Back to Dashboard
              </Button>
              <div className="h-6 w-px" style={{ background: 'var(--color-border)' }} />
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-lg font-bold tracking-tight">{dec.id}: {dec.title}</h1>
                  <DecisionTypeTag type={dec.type} />
                  <DecisionPriorityBadge priority={dec.priority} />
                  <DecisionStatusBadge status={dec.status} />
                </div>
                
                <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                  Version: <strong>{dec.version}</strong> · Owner: <strong>{dec.owner}</strong> · Last updated:{' '}
                  <strong>{new Date(dec.lastUpdated).toLocaleString()}</strong>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                icon={<History size={13} />}
                onClick={() => navigate(`/projects/${projectId}/decisions/${dec.id}/history`)}
              >
                Revision Timeline
              </Button>
              <Button
                variant="primary"
                size="sm"
                icon={<Edit2 size={13} />}
                onClick={() => navigate(`/projects/${projectId}/decisions/${dec.id}/impact`)}
              >
                Impact Center
              </Button>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1 bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Downstream Impact Score</span>
              <p className="text-base font-bold tracking-tight text-[var(--color-error)]">{dec.impactScore}% severity</p>
            </div>

            <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1 bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Cost Delta Impact</span>
              <p className="text-base font-bold tracking-tight">{dec.aiRecommendations.estimatedCostImpact}</p>
            </div>

            <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1 bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">AI Discovery Match</span>
              <p className="text-base font-bold tracking-tight text-[var(--color-accent-teal)]">
                {dec.aiConfidence ? `${Math.round(dec.aiConfidence * 100)}%` : 'N/A'}
              </p>
            </div>

            <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1 bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Linked Nodes count</span>
              <p className="text-base font-bold tracking-tight text-[var(--color-accent-violet)]">
                {Object.values(dec.linkedData).flat().length} nodes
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
                  
                  {/* Summary & description */}
                  <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4" style={{ borderColor: 'var(--color-border)' }}>
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-accent-teal)]">Executive Summary</span>
                      <p className="text-xs leading-relaxed text-[var(--color-text-secondary)] mt-2 font-mono whitespace-pre-wrap">
                        {dec.summary}
                      </p>
                    </div>

                    <div className="border-t pt-4" style={{ borderColor: 'var(--color-border)' }}>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Problem Statement</span>
                      <p className="text-xs leading-relaxed text-[var(--color-text-secondary)] mt-1.5 font-mono">
                        {dec.problemStatement}
                      </p>
                    </div>

                    <div className="border-t pt-4" style={{ borderColor: 'var(--color-border)' }}>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Decision Made</span>
                      <p className="text-xs leading-relaxed text-[var(--color-text-primary)] mt-1.5 font-mono font-bold">
                        {dec.decisionMade}
                      </p>
                    </div>
                  </div>

                  {/* Justification & Alternatives */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-5 border rounded bg-[var(--color-bg-card)] flex flex-col gap-2" style={{ borderColor: 'var(--color-border)' }}>
                      <h4 className="text-xs font-bold uppercase tracking-wider">Justification Reason</h4>
                      <p className="text-xs leading-relaxed text-[var(--color-text-secondary)] mt-1">{dec.reason}</p>
                    </div>

                    <div className="p-5 border rounded bg-[var(--color-bg-card)] flex flex-col gap-2" style={{ borderColor: 'var(--color-border)' }}>
                      <h4 className="text-xs font-bold uppercase tracking-wider">Expected Outcome</h4>
                      <p className="text-xs leading-relaxed text-[var(--color-text-secondary)] mt-1">{dec.expectedOutcome}</p>
                    </div>
                  </div>

                  {/* Alternatives considered */}
                  <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-3" style={{ borderColor: 'var(--color-border)' }}>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-primary)]">
                      Alternatives Considered
                    </h3>
                    <ul className="list-disc pl-5 text-xs text-[var(--color-text-secondary)] flex flex-col gap-1.5">
                      {dec.alternativesConsidered.map((alt, i) => (
                        <li key={i}>{alt}</li>
                      ))}
                    </ul>
                  </div>

                </div>
              )}

              {/* ── IMPACT ANALYSIS TAB ── */}
              {activeTab === 'impact' && (
                <ImpactDashboard decision={dec} />
              )}

              {/* ── TIMELINE TAB ── */}
              {activeTab === 'timeline' && (
                <DecisionTimeline decision={dec} />
              )}

              {/* ── HISTORY TAB ── */}
              {activeTab === 'history' && (
                <VersionHistory versions={dec.versions} />
              )}

              {/* ── DEPENDENCIES TAB ── */}
              {activeTab === 'dependencies' && (
                <DecisionRelationsGraph decision={dec} />
              )}

              {/* ── APPROVALS TAB ── */}
              {activeTab === 'approvals' && (
                <ApprovalTimeline steps={dec.approvals} onSubmitSignOff={handleSignOffApproval} />
              )}

              {/* ── COMMENTS TAB ── */}
              {activeTab === 'comments' && (
                <div className="flex flex-col gap-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    Discussions Thread
                  </h3>

                  <div className="flex flex-col gap-3">
                    {dec.comments.length === 0 ? (
                      <div className="p-8 border border-dashed rounded-[var(--radius-lg)] text-center text-xs text-[var(--color-text-muted)]" style={{ borderColor: 'var(--color-border)' }}>
                        No comments posted yet.
                      </div>
                    ) : (
                      dec.comments.map((c) => (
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
                      id="dec-comment-textarea"
                      placeholder="Post a reply regarding this decision specification..."
                      rows={3}
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      className="w-full p-3 text-xs rounded border outline-none bg-[var(--color-bg-secondary)]"
                      style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
                      required
                    />
                    <div className="flex justify-end">
                      <Button type="submit" variant="primary" size="sm" loading={addingComment}>
                        Submit Reply
                      </Button>
                    </div>
                  </form>
                </div>
              )}

              {/* ── AI DETECTION TRACES TAB ── */}
              {activeTab === 'ai-insights' && (
                <div className="flex flex-col gap-5 bg-[var(--color-bg-card)] p-5 rounded border" style={{ borderColor: 'var(--color-border)' }}>
                  
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-teal)] flex items-center gap-1">
                      <Sparkles size={13} />
                      AI Decision Discovery Analysis
                    </h3>
                    <p className="text-[9px] text-[var(--color-text-muted)] mt-0.5">
                      Traces of discussions that led the AI to flag this choice.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs mt-2">
                    
                    <div className="p-3.5 border rounded" style={{ borderColor: 'var(--color-border)' }}>
                      <span className="text-[9px] uppercase tracking-wider font-bold text-[var(--color-text-muted)]">Source Origin snippet</span>
                      <p className="font-mono mt-1 text-[var(--color-text-secondary)]">&ldquo;{dec.aiInsights.generatedFrom.snippet}&rdquo;</p>
                    </div>

                    <div className="p-3.5 border rounded" style={{ borderColor: 'var(--color-border)' }}>
                      <span className="text-[9px] uppercase tracking-wider font-bold text-[var(--color-text-muted)]">Related Discussions threads</span>
                      <ul className="list-disc pl-4 text-[10px] text-[var(--color-text-secondary)] mt-1 flex flex-col gap-1">
                        {dec.aiInsights.relatedDiscussions.map((d, i) => <li key={i}>{d}</li>)}
                      </ul>
                    </div>

                    <div className="p-3.5 border rounded" style={{ borderColor: 'var(--color-border)' }}>
                      <span className="text-[9px] uppercase tracking-wider font-bold text-[var(--color-text-muted)]">Missing Information Checklist</span>
                      <ul className="list-disc pl-4 text-[10px] text-[var(--color-text-secondary)] mt-1 flex flex-col gap-1">
                        {dec.aiInsights.missingInfo.map((mi, i) => <li key={i}>{mi}</li>)}
                      </ul>
                    </div>

                    <div className="p-3.5 border rounded" style={{ borderColor: 'var(--color-border)' }}>
                      <span className="text-[9px] uppercase tracking-wider font-bold text-[var(--color-text-muted)]">Discovery Alternative Recommendations</span>
                      <ul className="list-disc pl-4 text-[10px] text-[var(--color-text-secondary)] mt-1 flex flex-col gap-1">
                        {dec.aiInsights.alternativeRecommendations.map((ar, i) => <li key={i}>{ar}</li>)}
                      </ul>
                    </div>

                  </div>

                </div>
              )}

              {/* ── AI COPILOT RECS TAB ── */}
              {activeTab === 'recommendations' && (
                <RecommendationPanel
                  decision={dec}
                  onApplyRefinements={async (nextTitle, nextSummary) => {
                    const updated = await updateDecision(
                      dec.id,
                      { title: nextTitle, summary: nextSummary },
                      'Applied AI refinements'
                    );
                    setDec(updated);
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
                    <strong className="text-[var(--color-text-primary)] mt-0.5 block">{dec.aiInsights.generatedFrom.type}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-[var(--color-text-muted)] block">Source Node</span>
                    <strong className="text-[var(--color-text-primary)] mt-0.5 block">{dec.aiInsights.generatedFrom.sourceTitle}</strong>
                  </div>
                </div>
              </div>

              {/* Potential Risks */}
              <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-3 text-xs" style={{ borderColor: 'var(--color-border)' }}>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-error)] flex items-center gap-1">
                  <AlertTriangle size={12} />
                  Potential Risks Detected
                </h4>
                <ul className="list-disc pl-4 text-[10px] leading-relaxed text-[var(--color-text-secondary)] flex flex-col gap-1.5">
                  {dec.aiInsights.potentialRisks.map((r, idx) => (
                    <li key={idx}>{r}</li>
                  ))}
                </ul>
              </div>

              {/* Similar Decisions */}
              <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-3 text-xs" style={{ borderColor: 'var(--color-border)' }}>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-[#F59E0B] flex items-center gap-1">
                  <HelpCircle size={12} />
                  Historical Similar Decisions
                </h4>
                {dec.aiInsights.historicalSimilarDecisions.length === 0 ? (
                  <p className="text-[10px] text-[var(--color-text-muted)]">No duplicate decisions detected.</p>
                ) : (
                  <div className="flex flex-col gap-2">
                    {dec.aiInsights.historicalSimilarDecisions.map((s, idx) => (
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
