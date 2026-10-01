// ── DocumentEditorPage ────────────────────────────────────────────────────────
// Route: /projects/:projectId/documents/new
// Route: /projects/:projectId/documents/:documentId/edit

import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ChevronLeft,
  Settings,
  Clock,
  Sparkles,
  Paperclip,
} from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import RichEditor from '../../components/document/RichEditor';
import OutlinePanel from '../../components/document/OutlinePanel';

import { useAppData } from '../../hooks/useAppData';
import { getDocumentById, createDocument, updateDocument, getTemplates } from '../../api/documents';
import { getProjectById } from '../../api/projects';
import type { Document, DocumentType, Template } from '../../types/documents';
import type { Project } from '../../types/projects';

const DOCUMENT_TYPES: DocumentType[] = [
  'BRD',
  'FRD',
  'PRD',
  'SRS',
  'Meeting Minutes',
  'Scope Document',
  'Business Proposal',
  'Project Charter',
  'API Documentation',
  'Technical Design',
  'User Stories',
  'Acceptance Criteria',
  'Sprint Plan',
  'Release Notes',
  'Test Cases',
  'UAT',
  'Custom Document',
];

export default function DocumentEditorPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId, documentId } = useParams<{ projectId: string; documentId: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const isEditMode = !!documentId;

  const [project, setProject] = useState<Project | null>(null);
  const [doc, setDoc] = useState<Document | null>(null);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Form Fields
  const [title, setTitle] = useState('');
  const [docType, setDocType] = useState<DocumentType>('PRD');
  const [content, setContent] = useState('');
  const [changeReason, setChangeReason] = useState('Manual content adjustments');

  // Load project details & document if editing
  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      if (projectId) {
        const p = await getProjectById(projectId);
        setProject(p);
      }

      const tpls = await getTemplates();
      setTemplates(tpls);

      if (isEditMode && documentId) {
        const d = await getDocumentById(documentId);
        if (d) {
          setDoc(d);
          setTitle(d.title);
          setDocType(d.documentType);
          setContent(d.content);
        }
      } else {
        // New document initialization
        setTitle('');
        setDocType('PRD');
        
        const urlTplId = searchParams.get('templateId');
        if (urlTplId) {
          const t = tpls.find((item) => item.id === urlTplId);
          if (t) {
            setContent(t.content);
            setDocType(t.documentType);
          } else if (tpls.length > 0) {
            setContent(tpls[0].content);
          }
        } else if (tpls.length > 0) {
          setContent(tpls[0].content);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [projectId, documentId, isEditMode, searchParams]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Apply template contents
  const handleApplyTemplate = (tplId: string) => {
    const found = templates.find((t) => t.id === tplId);
    if (found) {
      setContent(found.content);
      setDocType(found.documentType);
    }
  };

  // Submit form handler
  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!title.trim() || !projectId) return;

    setSaving(true);
    try {
      if (isEditMode && documentId) {
        await updateDocument(documentId, {
          title: title.trim(),
          documentType: docType,
          content,
        }, changeReason);
        navigate(`/projects/${projectId}/documents/${documentId}`);
      } else {
        const created = await createDocument(projectId, {
          title: title.trim(),
          documentType: docType,
          content,
          createdBy: 'Sarah Connor',
        });
        navigate(`/projects/${projectId}/documents/${created.id}`);
      }
    } catch (err) {
      alert('Failed to save document specifications.');
    } finally {
      setSaving(false);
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

  // Count specs stats
  const wordCount = content.split(/\s+/).filter(Boolean).length;
  const readingTime = Math.max(1, Math.round(wordCount / 200));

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
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b pb-4" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex items-center gap-3">
              <Button
                id="btn-back-to-details"
                variant="ghost"
                size="sm"
                icon={<ChevronLeft size={14} />}
                onClick={() => {
                  if (isEditMode) navigate(`/projects/${projectId}/documents/${documentId}`);
                  else navigate(`/projects/${projectId}/documents`);
                }}
              >
                Cancel
              </Button>
              <div className="h-6 w-px" style={{ background: 'var(--color-border)' }} />
              <div>
                <h2 className="text-xl font-bold tracking-tight">
                  {isEditMode ? 'Edit Document' : 'Generate Document'}
                </h2>
                {project && (
                  <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                    Writing specification for <strong>{project.name}</strong>.
                  </p>
                )}
              </div>
            </div>

            <Button
              id="btn-submit-document"
              variant="primary"
              size="md"
              loading={saving}
              onClick={() => handleSave()}
            >
              {isEditMode ? 'Commit Save' : 'Generate File'}
            </Button>
          </div>

          {/* Form and Editor grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
            
            {/* Editor Workspace Panel */}
            <div className="lg:col-span-3 flex flex-col gap-5">
              {/* Document metadata settings card */}
              <div
                className="p-5 rounded-[var(--radius-lg)] border flex flex-col gap-4"
                style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <Input
                      id="doc-title-input"
                      label="Document Title"
                      required
                      placeholder="E.g., Core Eviction Architecture PRD"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </div>

                  <Select
                    id="doc-type-select"
                    label="Document Type"
                    options={DOCUMENT_TYPES.map((t) => ({ value: t, label: t }))}
                    value={docType}
                    onChange={(e) => setDocType(e.target.value as DocumentType)}
                  />
                </div>

                {/* Template selection dropdown on creation mode */}
                {!isEditMode && templates.length > 0 && (
                  <div className="w-full">
                    <Select
                      id="apply-template-select"
                      label="Load Skeleton Outline from Template Library"
                      options={templates.map((t) => ({ value: t.id, label: `${t.name} (${t.category})` }))}
                      placeholder="Choose a template outline to pre-fill content..."
                      onChange={(e) => handleApplyTemplate(e.target.value)}
                    />
                  </div>
                )}

                {/* Edit Change logs justification */}
                {isEditMode && (
                  <Input
                    id="change-reason-input"
                    label="Commit Log Reason"
                    placeholder="E.g., Added detailed Redis memory eviction TTL settings"
                    value={changeReason}
                    onChange={(e) => setChangeReason(e.target.value)}
                  />
                )}
              </div>

              {/* Rich text editor module */}
              <RichEditor
                initialContent={content}
                onContentChange={(val) => setContent(val)}
                onSave={(val) => {
                  // Background Auto-save triggers can update content state, but we don't redirect
                  setContent(val);
                }}
              />
            </div>

            {/* Sidebar Specifications outline & stats */}
            <div className="flex flex-col gap-6">
              {/* Outline Panel */}
              <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
                <OutlinePanel content={content} onItemClick={(hText) => alert(`Scrolled to header: ${hText}`)} />
              </div>

              {/* Document Statistics Card */}
              <div
                className="p-5 rounded-[var(--radius-lg)] border flex flex-col gap-4 text-xs bg-[var(--color-bg-card)]"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <h4 className="text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 text-[var(--color-accent-teal)]">
                  <Settings size={13} />
                  Document Analytics
                </h4>

                <div className="flex flex-col gap-3">
                  <div>
                    <span style={{ color: 'var(--color-text-muted)' }}>Word Count</span>
                    <p className="font-semibold text-[var(--color-text-primary)] mt-0.5">{wordCount} Words</p>
                  </div>
                  <div>
                    <span style={{ color: 'var(--color-text-muted)' }}>Reading Duration</span>
                    <p className="font-semibold text-[var(--color-text-primary)] mt-0.5 flex items-center gap-1">
                      <Clock size={11} />
                      {readingTime} Minutes
                    </p>
                  </div>
                  <div>
                    <span style={{ color: 'var(--color-text-muted)' }}>Linked Meeting Context</span>
                    <p className="font-semibold text-[var(--color-text-primary)] mt-0.5 flex items-center gap-1">
                      <Paperclip size={11} />
                      {doc?.linkedData?.meetingTitle || 'None Mapped'}
                    </p>
                  </div>
                  {isEditMode && doc && (
                    <>
                      <div>
                        <span style={{ color: 'var(--color-text-muted)' }}>Current Revision</span>
                        <p className="font-semibold text-[var(--color-text-primary)] mt-0.5">{doc.version}</p>
                      </div>
                      <div>
                        <span style={{ color: 'var(--color-text-muted)' }}>AI Content Confidence</span>
                        <p className="font-semibold text-[var(--color-success)] mt-0.5 flex items-center gap-1">
                          <Sparkles size={11} />
                          {doc.aiConfidence ? `${Math.round(doc.aiConfidence * 100)}%` : '95%'}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
