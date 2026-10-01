// ── RequirementTable Component ───────────────────────────────────────────────
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MoreVertical,
  Eye,
  GitCompare,
  GitBranch,
  CheckCircle2,
  XCircle,
  Trash2,
} from 'lucide-react';
import type { Requirement } from '../../types/requirements';
import {
  RequirementPriorityBadge,
  RequirementStatusBadge,
  RequirementTypeTag,
  RequirementSourceBadge,
} from './StatusBadges';

interface RequirementTableProps {
  requirements: Requirement[];
  onDelete: (id: string) => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onSort: (field: any) => void;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
}

export default function RequirementTable({
  requirements: reqs,
  onDelete,
  onApprove,
  onReject,
  onSort,
  sortBy,
  sortOrder,
}: RequirementTableProps) {
  const navigate = useNavigate();
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  useEffect(() => {
    const handleClose = () => setActiveMenuId(null);
    window.addEventListener('click', handleClose);
    return () => window.removeEventListener('click', handleClose);
  }, []);

  const handleMenuClick = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setActiveMenuId(activeMenuId === id ? null : id);
  };

  const getSortArrow = (field: string) => {
    if (sortBy !== field) return null;
    return sortOrder === 'asc' ? ' ▴' : ' ▾';
  };

  return (
    <div className="w-full overflow-x-auto rounded-[var(--radius-lg)] border" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] bg-[var(--color-bg-secondary)]/50" style={{ borderColor: 'var(--color-border)' }}>
            <th className="p-3.5 cursor-pointer select-none" onClick={() => onSort('id')}>ID{getSortArrow('id')}</th>
            <th className="p-3.5 cursor-pointer select-none" onClick={() => onSort('title')}>Title{getSortArrow('title')}</th>
            <th className="p-3.5 cursor-pointer select-none" onClick={() => onSort('type')}>Type{getSortArrow('type')}</th>
            <th className="p-3.5 cursor-pointer select-none" onClick={() => onSort('priority')}>Priority{getSortArrow('priority')}</th>
            <th className="p-3.5 cursor-pointer select-none" onClick={() => onSort('status')}>Status{getSortArrow('status')}</th>
            <th className="p-3.5">Owner</th>
            <th className="p-3.5">Sprint</th>
            <th className="p-3.5">Source</th>
            <th className="p-3.5">Ver</th>
            <th className="p-3.5 cursor-pointer select-none" onClick={() => onSort('lastUpdated')}>Updated{getSortArrow('lastUpdated')}</th>
            <th className="p-3.5 text-right">Confidence</th>
            <th className="p-3.5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y text-xs" style={{ borderColor: 'var(--color-border)' }}>
          {reqs.map((req) => (
            <tr
              key={req.id}
              className="hover:bg-[var(--color-bg-card-hover)]/30 transition-colors"
            >
              {/* ID */}
              <td className="p-3.5 font-mono font-bold text-[var(--color-accent-teal)]">
                {req.id}
              </td>

              {/* Title */}
              <td className="p-3.5 max-w-xs font-semibold text-[var(--color-text-primary)]">
                <div
                  className="hover:underline cursor-pointer truncate"
                  onClick={() => navigate(`/projects/${req.projectId}/requirements/${req.id}`)}
                >
                  {req.title}
                </div>
              </td>

              {/* Type */}
              <td className="p-3.5">
                <RequirementTypeTag type={req.type} />
              </td>

              {/* Priority */}
              <td className="p-3.5">
                <RequirementPriorityBadge priority={req.priority} />
              </td>

              {/* Status */}
              <td className="p-3.5">
                <RequirementStatusBadge status={req.status} />
              </td>

              {/* Owner */}
              <td className="p-3.5 font-medium text-[var(--color-text-secondary)]">
                {req.owner}
              </td>

              {/* Sprint */}
              <td className="p-3.5 font-medium text-[var(--color-text-muted)]">
                {req.sprint}
              </td>

              {/* Source */}
              <td className="p-3.5">
                <RequirementSourceBadge source={req.source} />
              </td>

              {/* Version */}
              <td className="p-3.5 font-mono text-[10px] text-[var(--color-text-muted)]">
                {req.version}
              </td>

              {/* Last Updated */}
              <td className="p-3.5 text-[10px] text-[var(--color-text-muted)] whitespace-nowrap">
                {new Date(req.lastUpdated).toLocaleDateString()}
              </td>

              {/* AI Confidence */}
              <td className="p-3.5 text-right font-bold text-[var(--color-accent-teal)]">
                {req.aiConfidence ? `${Math.round(req.aiConfidence * 100)}%` : 'N/A'}
              </td>

              {/* Actions */}
              <td className="p-3.5 text-right relative">
                <button
                  type="button"
                  onClick={(e) => handleMenuClick(e, req.id)}
                  className="p-1 rounded hover:bg-[var(--color-bg-secondary)] cursor-pointer text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
                >
                  <MoreVertical size={14} />
                </button>

                {activeMenuId === req.id && (
                  <div
                    className="absolute right-3.5 top-10 z-40 w-38 rounded border py-1 bg-[var(--color-bg-card)] shadow-2xl text-left"
                    style={{ borderColor: 'var(--color-border)' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => navigate(`/projects/${req.projectId}/requirements/${req.id}`)}
                      className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold hover:bg-[var(--color-bg-secondary)]"
                      style={{ color: 'var(--color-text-primary)' }}
                    >
                      <Eye size={12} />
                      View Details
                    </button>

                    <button
                      type="button"
                      onClick={() => navigate(`/projects/${req.projectId}/requirements/${req.id}/history`)}
                      className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold hover:bg-[var(--color-bg-secondary)]"
                      style={{ color: 'var(--color-text-primary)' }}
                    >
                      <GitCompare size={12} />
                      Compare versions
                    </button>

                    <button
                      type="button"
                      onClick={() => navigate(`/projects/${req.projectId}/requirements/${req.id}/traceability`)}
                      className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold hover:bg-[var(--color-bg-secondary)]"
                      style={{ color: 'var(--color-text-primary)' }}
                    >
                      <GitBranch size={12} />
                      Traceability Matrix
                    </button>

                    {req.status === 'Review' && (
                      <>
                        <div className="h-px bg-[var(--color-border)] my-1" />
                        <button
                          type="button"
                          onClick={() => { onApprove(req.id); setActiveMenuId(null); }}
                          className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold hover:bg-[var(--color-success)]/10 text-[var(--color-success)]"
                        >
                          <CheckCircle2 size={12} />
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => { onReject(req.id); setActiveMenuId(null); }}
                          className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold hover:bg-[var(--color-error)]/10 text-[var(--color-error)]"
                        >
                          <XCircle size={12} />
                          Reject
                        </button>
                      </>
                    )}

                    <div className="h-px bg-[var(--color-border)] my-1" />

                    <button
                      type="button"
                      onClick={() => { onDelete(req.id); setActiveMenuId(null); }}
                      className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold hover:bg-[var(--color-error)]/10 text-[var(--color-error)]"
                    >
                      <Trash2 size={12} />
                      Delete
                    </button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
