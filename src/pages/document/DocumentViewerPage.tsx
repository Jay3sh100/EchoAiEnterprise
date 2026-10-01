// ── DocumentViewerPage ────────────────────────────────────────────────────────
// Route: /projects/:projectId/documents/:documentId

import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  FileText,
  Clock,
  MessageSquare,
  CheckCircle2,
  Paperclip,
  ChevronLeft,
  Download,
  Share2,
  Edit2,
  HelpCircle,
} from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';

import { useAppData } from '../../hooks/useAppData';
import {
  getDocumentById,
  restoreVersion,
  addComment,
  submitApprovalDecision,
} from '../../api/documents';
import type { Document } from '../../types/documents';
import { DocumentStatusBadge, DocumentTypeTag } from '../../components/document/StatusBadges';
import ExportModal from '../../components/document/ExportModal';
import OutlinePanel from '../../components/document/OutlinePanel';
import VersionHistory from '../../components/document/VersionHistory';
import ApprovalWorkflow from '../../components/document/ApprovalWorkflow';
import { cn } from '../../utils/helpers';

type ViewerTab = 'preview' | 'history' | 'comments' | 'approvals' | 'linked-data';

const TABS: { id: ViewerTab; label: string; icon: React.ReactNode }[] = [
  { id: 'preview', label: 'Preview Content', icon: <FileText size={13} /> },
  { id: 'history', label: 'Version History', icon: <Clock size={13} /> },
  { id: 'comments', label: 'Discussion Comments', icon: <MessageSquare size={13} /> },
  { id: 'approvals', label: 'Review Approvals', icon: <CheckCircle2 size={13} /> },
  { id: 'linked-data', label: 'Linked Context Data', icon: <Paperclip size={13} /> },
];

export default function DocumentViewerPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId, documentId } = useParams<{ projectId: string; documentId: string }>();
  const navigate = useNavigate();

  const [doc, setDoc] = useState<Document | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<ViewerTab>('preview');

  // Comments State
  const [newCommentText, setNewCommentText] = useState('');
  const [addingComment, setAddingComment] = useState(false);

  // Export Modal State
  const [exportOpen, setExportOpen] = useState(false);

  // Load document
  const fetchDoc = useCallback(async () => {
    if (!documentId) return;
    setLoading(true);
    try {
      const res = await getDocumentById(documentId);
      setDoc(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [documentId]);

  useEffect(() => {
    fetchDoc();
  }, [fetchDoc]);

  const handleRestore = async (verNum: string) => {
    if (!documentId) return;
    try {
      const updated = await restoreVersion(documentId, verNum);
      setDoc(updated);
      setActiveTab('preview');
    } catch (e) {
      alert('Failed to restore version.');
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!documentId || !newCommentText.trim()) return;

    setAddingComment(true);
    try {
      await addComment(documentId, 'Sarah Connor', 'Product Manager', newCommentText.trim());
      setNewCommentText('');
      // Reload doc to fetch new comment list
      const res = await getDocumentById(documentId);
      setDoc(res);
    } catch (e) {
      alert('Failed to post comment.');
    } finally {
      setAddingComment(false);
    }
  };

  const handleApprovalSign = async (
    stepId: string,
    decision: 'Approved' | 'Rejected',
    comment: string
  ) => {
    if (!documentId) return;
    try {
      const updated = await submitApprovalDecision(documentId, stepId, decision, comment);
      setDoc(updated);
    } catch (e) {
      alert('Failed to submit approval review.');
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

  if (!doc) {
    return (
      <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)' }}>
        <Sidebar org={MOCK_ORG} />
        <div className="flex-1 flex flex-col h-screen overflow-y-auto">
          <DashboardHeader org={MOCK_ORG} />
          <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <h2 className="text-xl font-bold">Document Not Found</h2>
            <Button variant="primary" className="mt-4" onClick={() => navigate(`/projects/${projectId}/documents`)}>
              Back to Studio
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
          {/* Header Bar */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b pb-4" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex items-center gap-3">
              <Button
                id="btn-back-to-list"
                variant="ghost"
                size="sm"
                icon={<ChevronLeft size={14} />}
                onClick={() => navigate(`/projects/${projectId}/documents`)}
              >
                Back to Documents
              </Button>
              <div className="h-6 w-px" style={{ background: 'var(--color-border)' }} />
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-lg font-bold tracking-tight">{doc.title}</h1>
                  <DocumentTypeTag type={doc.documentType} />
                  <DocumentStatusBadge status={doc.status} />
                </div>
                
                <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                  Version: <strong>{doc.version}</strong> · Created by: <strong>{doc.createdBy}</strong> · Last update:{' '}
                  <strong>{new Date(doc.lastModified).toLocaleDateString()}</strong>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Button
                variant="secondary"
                size="sm"
                icon={<Share2 size={13} />}
                onClick={() => alert(`Share link copied: http://localhost:5174/projects/${projectId}/documents/${doc.id}`)}
              >
                Share
              </Button>
              <Button
                variant="secondary"
                size="sm"
                icon={<Download size={13} />}
                onClick={() => setExportOpen(true)}
              >
                Export
              </Button>
              <Button
                variant="primary"
                size="sm"
                icon={<Edit2 size={13} />}
                onClick={() => navigate(`/projects/${projectId}/documents/${doc.id}/edit`)}
              >
                Edit Content
              </Button>
            </div>
          </div>

          {/* Quick specs metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1 bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Word Count</span>
              <p className="text-base font-bold tracking-tight">{doc.wordCount || 0} Words</p>
            </div>

            <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1 bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Reading Time</span>
              <p className="text-base font-bold tracking-tight">{doc.readingTime || 1} Mins read</p>
            </div>

            <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1 bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">AI Verification</span>
              <p className="text-base font-bold tracking-tight text-[var(--color-accent-teal)]">
                {doc.aiConfidence ? `${Math.round(doc.aiConfidence * 100)}% Match` : 'N/A'}
              </p>
            </div>

            <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1 bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Revision Commit Count</span>
              <p className="text-base font-bold tracking-tight text-[var(--color-accent-violet)]">{doc.versions.length} Commits</p>
            </div>
          </div>

          {/* Tabs bar */}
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

          {/* Tab Workspace Panels */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
            
            {/* Main Tab Panel */}
            <div className="lg:col-span-3 flex flex-col gap-6">
              
              {/* ── PREVIEW TAB ── */}
              {activeTab === 'preview' && (
                <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
                  <div className="prose prose-invert max-w-none text-xs leading-relaxed font-mono whitespace-pre-wrap" style={{ color: 'var(--color-text-secondary)' }}>
                    {doc.content || 'This document contains no content outline.'}
                  </div>
                </div>
              )}

              {/* ── HISTORY TAB ── */}
              {activeTab === 'history' && (
                <VersionHistory
                  versions={doc.versions}
                  onRestore={handleRestore}
                />
              )}

              {/* ── COMMENTS TAB ── */}
              {activeTab === 'comments' && (
                <div className="flex flex-col gap-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
                    Discussion Thread
                  </h3>

                  {/* Comments lists */}
                  <div className="flex flex-col gap-3">
                    {doc.comments.length === 0 ? (
                      <div className="p-8 border border-dashed rounded-[var(--radius-lg)] text-center text-xs" style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}>
                        No comments posted. Start discussion by leaving a note below.
                      </div>
                    ) : (
                      doc.comments.map((com) => (
                        <div
                          key={com.id}
                          className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)]/20"
                          style={{ borderColor: 'var(--color-border)' }}
                        >
                          <div className="flex items-center justify-between gap-3 text-xs">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-[var(--color-text-primary)]">{com.author}</span>
                              <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>({com.role})</span>
                            </div>
                            <span className="text-[9px]" style={{ color: 'var(--color-text-muted)' }}>
                              {new Date(com.createdAt).toLocaleString()}
                            </span>
                          </div>
                          <p className="text-xs mt-2" style={{ color: 'var(--color-text-secondary)' }}>
                            {com.text}
                          </p>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Add comment form */}
                  <form onSubmit={handleAddComment} className="flex flex-col gap-3 border-t pt-4" style={{ borderColor: 'var(--color-border)' }}>
                    <textarea
                      id="comment-text-textarea"
                      placeholder="Ask a question or make a suggestion on this spec file..."
                      rows={3}
                      className="w-full p-3 text-xs rounded border outline-none bg-[var(--color-bg-secondary)]"
                      style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
                      value={newCommentText}
                      onChange={(e) => setNewCommentText(e.target.value)}
                      required
                    />
                    <div className="flex justify-end">
                      <Button type="submit" variant="primary" size="sm" loading={addingComment}>
                        Post Comment
                      </Button>
                    </div>
                  </form>
                </div>
              )}

              {/* ── APPROVALS TAB ── */}
              {activeTab === 'approvals' && (
                <ApprovalWorkflow
                  steps={doc.approvals}
                  onSubmitDecision={handleApprovalSign}
                />
              )}

              {/* ── LINKED DATA TAB ── */}
              {activeTab === 'linked-data' && (
                <div className="flex flex-col gap-6">
                  {doc.linkedData?.meetingId ? (
                    <>
                      {/* Meeting Sync info */}
                      <div className="p-4 rounded border flex flex-col gap-2" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                        <span className="text-[9px] uppercase font-bold text-[var(--color-accent-teal)]">linked meeting sync</span>
                        <h4 className="text-xs font-bold text-[var(--color-text-primary)]">{doc.linkedData.meetingTitle}</h4>
                        <button
                          type="button"
                          onClick={() => navigate(`/projects/${projectId}/meetings/${doc.linkedData?.meetingId}`)}
                          className="text-[10px] text-[var(--color-accent-teal)] flex items-center gap-1 hover:underline text-left cursor-pointer"
                        >
                          View Meeting Cockpit &rarr;
                        </button>
                      </div>

                      {/* Requirements */}
                      {doc.linkedData.requirements && (
                        <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-2" style={{ borderColor: 'var(--color-border)' }}>
                          <h4 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
                            Requirements mapped
                          </h4>
                          <ul className="list-disc pl-5 text-xs flex flex-col gap-1.5" style={{ color: 'var(--color-text-secondary)' }}>
                            {doc.linkedData.requirements.map((r, i) => (
                              <li key={i}>{r}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Decisions */}
                      {doc.linkedData.decisions && (
                        <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-2" style={{ borderColor: 'var(--color-border)' }}>
                          <h4 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
                            Architectural Decisions
                          </h4>
                          <ul className="list-disc pl-5 text-xs flex flex-col gap-1.5" style={{ color: 'var(--color-text-secondary)' }}>
                            {doc.linkedData.decisions.map((d, i) => (
                              <li key={i}>{d}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Action Items */}
                      {doc.linkedData.actionItems && (
                        <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-2" style={{ borderColor: 'var(--color-border)' }}>
                          <h4 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
                            Action Assignments
                          </h4>
                          <ul className="list-disc pl-5 text-xs flex flex-col gap-1.5" style={{ color: 'var(--color-text-secondary)' }}>
                            {doc.linkedData.actionItems.map((a, i) => (
                              <li key={i}>{a}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </>
                  ) : (
                    <div
                      className="p-12 border border-dashed rounded-[var(--radius-lg)] text-center text-[var(--color-text-muted)] flex flex-col gap-1 items-center justify-center py-20"
                      style={{ borderColor: 'var(--color-border)' }}
                    >
                      <HelpCircle size={32} className="opacity-25" />
                      <p className="text-xs">No Linked Context Data</p>
                      <p className="text-[10px]">This document was generated standalone without meeting references.</p>
                    </div>
                  )}
                </div>
              )}

            </div>

            {/* Right Outline Sidebar */}
            <div className="flex flex-col gap-6">
              
              {/* Outline widget */}
              <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
                <OutlinePanel content={doc.content} onItemClick={(heading) => alert(`Navigating to header: ${heading}`)} />
              </div>

              {/* Quick info metadata summary */}
              <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4 text-xs" style={{ borderColor: 'var(--color-border)' }}>
                <h4 className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--color-accent-teal)' }}>
                  Document Specifications
                </h4>

                <div className="flex flex-col gap-3">
                  <div>
                    <span style={{ color: 'var(--color-text-muted)' }}>Security Level</span>
                    <p className="font-semibold text-[var(--color-text-primary)]">Enterprise Confidential</p>
                  </div>
                  <div>
                    <span style={{ color: 'var(--color-text-muted)' }}>Review Status</span>
                    <p className="font-semibold text-[var(--color-text-primary)]">{doc.status}</p>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Export Center Modal */}
          {exportOpen && (
            <ExportModal
              isOpen={exportOpen}
              onClose={() => setExportOpen(false)}
              documentTitle={doc.title}
              documentContent={doc.content}
            />
          )}

        </main>
      </div>
    </div>
  );
}
