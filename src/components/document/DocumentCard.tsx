// ── DocumentCard Component ───────────────────────────────────────────────────
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MoreVertical,
  Edit2,
  Trash2,
  Copy,
  Download,
  GitBranch,
  Paperclip,
  Eye,
  FileCheck2,
} from 'lucide-react';
import type { Document } from '../../types/documents';
import { DocumentStatusBadge, DocumentTypeTag } from './StatusBadges';

interface DocumentCardProps {
  document: Document;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  onExport: (doc: Document) => void;
}

export default function DocumentCard({
  document: doc,
  onDelete,
  onDuplicate,
  onExport,
}: DocumentCardProps) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleClose = () => setMenuOpen(false);
    window.addEventListener('click', handleClose);
    return () => window.removeEventListener('click', handleClose);
  }, []);

  return (
    <div
      id={`document-card-${doc.id}`}
      className="relative rounded-[var(--radius-lg)] border p-5 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl group"
      style={{
        background: 'var(--color-bg-card)',
        borderColor: 'var(--color-border)',
      }}
    >
      {/* Glow effect */}
      <div
        className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-[0.02] blur-xl transition-all duration-300 group-hover:opacity-[0.05]"
        style={{ background: 'var(--color-accent-teal)' }}
        aria-hidden="true"
      />

      {/* Header Info */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <h3
              onClick={() => navigate(`/projects/${doc.projectId}/documents/${doc.id}`)}
              className="text-sm font-bold tracking-tight hover:underline cursor-pointer truncate"
              style={{ color: 'var(--color-text-primary)' }}
            >
              {doc.title}
            </h3>
            <DocumentTypeTag type={doc.documentType} />
          </div>
          
          <div className="flex items-center gap-2 mt-1.5 text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
            <span className="flex items-center gap-0.5">
              <GitBranch size={10} />
              Version: <strong style={{ color: 'var(--color-text-secondary)' }}>{doc.version}</strong>
            </span>
            <div className="w-1 h-1 rounded-full bg-[var(--color-border)]" />
            <span>Author: <strong>{doc.createdBy}</strong></span>
          </div>
        </div>

        {/* Action dropdown menu */}
        <div className="relative">
          <button
            type="button"
            className="p-1 rounded transition-colors hover:bg-[var(--color-bg-card-hover)] cursor-pointer"
            style={{ color: 'var(--color-text-muted)' }}
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen(!menuOpen);
            }}
            aria-label="Actions"
          >
            <MoreVertical size={16} />
          </button>

          {menuOpen && (
            <div
              className="absolute right-0 top-7 z-30 w-38 rounded-[var(--radius-sm)] border py-1.5 shadow-xl animate-fadeIn text-left"
              style={{
                background: 'var(--color-bg-card)',
                borderColor: 'var(--color-border)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold transition-colors hover:bg-[var(--color-bg-card-hover)]"
                style={{ color: 'var(--color-text-primary)' }}
                onClick={() => {
                  navigate(`/projects/${doc.projectId}/documents/${doc.id}`);
                  setMenuOpen(false);
                }}
              >
                <Eye size={12} />
                View Document
              </button>

              <button
                type="button"
                className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold transition-colors hover:bg-[var(--color-bg-card-hover)]"
                style={{ color: 'var(--color-text-primary)' }}
                onClick={() => {
                  navigate(`/projects/${doc.projectId}/documents/${doc.id}/edit`);
                  setMenuOpen(false);
                }}
              >
                <Edit2 size={12} />
                Edit Content
              </button>

              <button
                type="button"
                className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold transition-colors hover:bg-[var(--color-bg-card-hover)]"
                style={{ color: 'var(--color-text-primary)' }}
                onClick={() => {
                  onDuplicate(doc.id);
                  setMenuOpen(false);
                }}
              >
                <Copy size={12} />
                Duplicate
              </button>

              <button
                type="button"
                className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold transition-colors hover:bg-[var(--color-bg-card-hover)]"
                style={{ color: 'var(--color-text-primary)' }}
                onClick={() => {
                  onExport(doc);
                  setMenuOpen(false);
                }}
              >
                <Download size={12} />
                Export Spec
              </button>

              <div className="h-px my-1" style={{ background: 'var(--color-border)' }} />

              <button
                type="button"
                className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold transition-colors hover:bg-[var(--color-bg-card-hover)]"
                style={{ color: 'var(--color-error)' }}
                onClick={() => {
                  onDelete(doc.id);
                  setMenuOpen(false);
                }}
              >
                <Trash2 size={12} />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Status indicator banner */}
      <div className="flex items-center justify-between">
        <DocumentStatusBadge status={doc.status} />
        {doc.aiConfidence && (
          <span className="text-[9px] px-1.5 py-0.2 rounded border bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}>
            AI Confidence: <strong>{Math.round(doc.aiConfidence * 100)}%</strong>
          </span>
        )}
      </div>

      {/* Linked Sources panel */}
      {(doc.linkedData?.meetingTitle || doc.linkedData?.meetingId) && (
        <div className="p-2.5 rounded bg-[var(--color-bg-secondary)] border border-[var(--color-border)] flex flex-col gap-1.5 text-[10px]">
          <span style={{ color: 'var(--color-text-muted)' }}>Linked Meeting Intel:</span>
          <span className="font-semibold truncate flex items-center gap-1" style={{ color: 'var(--color-text-primary)' }}>
            <Paperclip size={10} style={{ color: 'var(--color-accent-teal)' }} />
            {doc.linkedData.meetingTitle || 'Meeting Sync Record'}
          </span>
          
          {(doc.linkedData.requirements?.length || 0) > 0 && (
            <div className="flex items-center gap-1 mt-0.5 border-t pt-1" style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}>
              <FileCheck2 size={9} />
              <span>Maps <strong>{doc.linkedData.requirements?.length}</strong> AI Requirements</span>
            </div>
          )}
        </div>
      )}

      {/* Footer statistics */}
      <div className="pt-3 border-t flex items-center justify-between" style={{ borderColor: 'var(--color-border)' }}>
        <span className="text-[9px]" style={{ color: 'var(--color-text-muted)' }}>
          Updated: <strong>{new Date(doc.lastModified).toLocaleDateString()}</strong>
        </span>

        <button
          type="button"
          onClick={() => navigate(`/projects/${doc.projectId}/documents/${doc.id}`)}
          className="text-xs font-bold transition-colors hover:text-[var(--color-accent-teal)] cursor-pointer"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          Reader &rarr;
        </button>
      </div>
    </div>
  );
}
