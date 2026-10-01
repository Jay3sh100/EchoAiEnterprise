// ── DocumentsListPage ────────────────────────────────────────────────────────
// Route: /projects/:projectId/documents

import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  FileText,
  Search,
  Plus,
  ChevronLeft,
  BookOpen,
} from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import DocumentCard from '../../components/document/DocumentCard';
import ExportModal from '../../components/document/ExportModal';
import { AiFeatureWrapper } from '../../components/ui/AiFeatureWrapper';

import { useAppData } from '../../hooks/useAppData';
import { getDocuments, deleteDocument, duplicateDocument } from '../../api/documents';
import { getProjectById } from '../../api/projects';
import type { Document, DocumentType } from '../../types/documents';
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

export default function DocumentsListPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const [project, setProject] = useState<Project | null>(null);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [docType, setDocType] = useState('');
  const [sortBy, setSortBy] = useState('lastModified');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Export Modal State
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [exportDoc, setExportDoc] = useState<Document | null>(null);

  // Load project details
  const fetchProjectDetails = useCallback(async () => {
    if (!projectId) return;
    try {
      const p = await getProjectById(projectId);
      setProject(p);
    } catch (e) {
      console.error(e);
    }
  }, [projectId]);

  // Load documents
  const fetchDocuments = useCallback(async () => {
    if (!projectId) return;
    setLoading(true);
    try {
      const res = await getDocuments(projectId, {
        search,
        status: status || undefined,
        documentType: docType || undefined,
        sortBy: sortBy as any,
        sortOrder,
      });
      setDocuments(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [projectId, search, status, docType, sortBy, sortOrder]);

  useEffect(() => {
    fetchProjectDetails();
    fetchDocuments();
  }, [fetchProjectDetails, fetchDocuments]);

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this document?')) {
      await deleteDocument(id);
      fetchDocuments();
    }
  };

  const handleDuplicate = async (id: string) => {
    await duplicateDocument(id);
    fetchDocuments();
  };

  const handleExportTrigger = (doc: Document) => {
    setExportDoc(doc);
    setExportModalOpen(true);
  };

  // Compute stat card parameters
  const totalCount = documents.length;
  const draftCount = documents.filter((d) => d.status === 'Draft').length;
  const reviewCount = documents.filter((d) => d.status === 'Under Review').length;
  const approvedCount = documents.filter((d) => d.status === 'Approved').length;
  const publishedCount = documents.filter((d) => d.status === 'Published').length;
  const archivedCount = documents.filter((d) => d.status === 'Archived').length;

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}
    >
      <Sidebar org={MOCK_ORG} />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />

        <main className="flex-1 p-6 flex flex-col gap-6 max-w-7xl w-full mx-auto animate-fadeIn">
          {/* Header Title & Navigation */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <Button
                id="btn-back-to-project"
                variant="ghost"
                size="sm"
                icon={<ChevronLeft size={14} />}
                onClick={() => navigate(`/projects/${projectId}`)}
              >
                Project Overview
              </Button>
              <div className="h-6 w-px" style={{ background: 'var(--color-border)' }} />
              <div>
                <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                  <FileText size={20} style={{ color: 'var(--color-accent-teal)' }} />
                  AI Document Studio
                </h2>
                {project && (
                  <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                    Specifications logs for <strong>{project.name}</strong> ({project.code}).
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                id="btn-template-library-trigger"
                variant="secondary"
                size="md"
                icon={<BookOpen size={14} />}
                onClick={() => navigate(`/projects/${projectId}/documents/templates`)}
              >
                Template Library
              </Button>
              <Button
                id="btn-create-document-trigger"
                variant="primary"
                size="md"
                icon={<Plus size={14} />}
                onClick={() => navigate(`/projects/${projectId}/documents/new`)}
              >
                Create Document
              </Button>
            </div>
          </div>

          {/* Stats summary board */}
          <AiFeatureWrapper features={['AI Document Generation', 'Requirement Extraction', 'Automated QA', 'Document Chat']}>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Total Docs</span>
                <p className="text-xl font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>{totalCount}</p>
              </div>

              <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Draft</span>
                <p className="text-xl font-bold tracking-tight text-[var(--color-text-secondary)]">{draftCount}</p>
              </div>

              <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Under Review</span>
                <p className="text-xl font-bold tracking-tight text-[#3B82F6]">{reviewCount}</p>
              </div>

              <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Approved</span>
                <p className="text-xl font-bold tracking-tight text-[var(--color-success)]">{approvedCount}</p>
              </div>

              <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Published</span>
                <p className="text-xl font-bold tracking-tight text-[var(--color-accent-violet)]">{publishedCount}</p>
              </div>

              <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Archived</span>
                <p className="text-xl font-bold tracking-tight text-[var(--color-text-muted)]">{archivedCount}</p>
              </div>
            </div>

            {/* Filtering Controls */}
            <div
              className="p-4 rounded-[var(--radius-md)] border flex flex-col xl:flex-row items-center gap-4"
              style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
            >
              {/* Search */}
              <div className="relative w-full xl:flex-1">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--color-text-muted)' }}
                />
                <input
                  id="doc-search-input"
                  type="text"
                  placeholder="Search documents by title, content, author..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-sm rounded-[var(--radius-sm)] border outline-none bg-[var(--color-bg-secondary)]"
                  style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
                />
              </div>

              {/* Dropdown Filters */}
              <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
                <div className="w-[125px]">
                  <Select
                    id="filter-doc-status"
                    options={[
                      { value: 'Draft', label: 'Draft' },
                      { value: 'Under Review', label: 'Under Review' },
                      { value: 'Approved', label: 'Approved' },
                      { value: 'Published', label: 'Published' },
                      { value: 'Archived', label: 'Archived' },
                    ]}
                    placeholder="Status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  />
                </div>

                <div className="w-[155px]">
                  <Select
                    id="filter-doc-type"
                    options={DOCUMENT_TYPES.map((t) => ({ value: t, label: t }))}
                    placeholder="Doc Type"
                    value={docType}
                    onChange={(e) => setDocType(e.target.value)}
                  />
                </div>

                <div className="w-[130px]">
                  <Select
                    id="filter-doc-sort"
                    options={[
                      { value: 'title', label: 'Title' },
                      { value: 'lastModified', label: 'Last Modified' },
                      { value: 'createdAt', label: 'Date Created' },
                    ]}
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  />
                </div>

                <button
                  type="button"
                  className="px-3 py-2 rounded border text-xs font-semibold cursor-pointer hover:bg-[var(--color-bg-card-hover)]"
                  style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                >
                  Sort: {sortOrder.toUpperCase()}
                </button>
              </div>
            </div>

            {/* Documents Cards Grid */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 3 }).map((_, idx) => (
                  <div key={idx} className="h-56 rounded-[var(--radius-lg)] skeleton opacity-65" />
                ))}
              </div>
            ) : documents.length === 0 ? (
              <div className="text-center p-16 border rounded-[var(--radius-lg)]" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
                <FileText size={40} className="mx-auto mb-3 opacity-30" />
                <p className="font-semibold text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  No business documents found
                </p>
                <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                  Create a specification file or load one from template library to begin.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {documents.map((doc) => (
                  <DocumentCard
                    key={doc.id}
                    document={doc}
                    onDelete={handleDelete}
                    onDuplicate={handleDuplicate}
                    onExport={handleExportTrigger}
                  />
                ))}
              </div>
            )}
          </AiFeatureWrapper>

          {/* Export Modal Overlay */}
          {exportDoc && (
            <ExportModal
              isOpen={exportModalOpen}
              onClose={() => {
                setExportModalOpen(false);
                setExportDoc(null);
              }}
              documentTitle={exportDoc.title}
              documentContent={exportDoc.content}
            />
          )}

        </main>
      </div>
    </div>
  );
}
