// ── TemplateCard Component ───────────────────────────────────────────────────
import { useState } from 'react';
import { Star, FileText, ArrowRight, Eye, EyeOff, Trash2 } from 'lucide-react';
import type { Template } from '../../types/documents';
import Button from '../ui/Button';

interface TemplateCardProps {
  template: Template;
  onUse: (tpl: Template) => void;
  onFavoriteToggle: (id: string) => void;
  onDelete?: (id: string) => void; // Optional delete custom templates
}

export default function TemplateCard({
  template: tpl,
  onUse,
  onFavoriteToggle,
  onDelete,
}: TemplateCardProps) {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <div
      className="p-5 rounded-[var(--radius-lg)] border flex flex-col justify-between gap-4 transition-all duration-200 hover:border-[var(--color-accent-teal)] group"
      style={{
        background: 'var(--color-bg-card)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex flex-col gap-2">
        {/* Header Title / Star Favorite */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-[var(--color-bg-secondary)] flex items-center justify-center border" style={{ borderColor: 'var(--color-border)', color: 'var(--color-accent-teal)' }}>
              <FileText size={13} />
            </div>
            <span
              className="text-[9px] font-bold px-1.5 py-0.2 rounded uppercase bg-[var(--color-bg-secondary)] border text-[var(--color-text-secondary)]"
              style={{ borderColor: 'var(--color-border)' }}
            >
              {tpl.category}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onFavoriteToggle(tpl.id)}
              className="p-1 rounded hover:bg-[var(--color-bg-card-hover)] cursor-pointer"
              style={{ color: tpl.isFavorite ? '#F59E0B' : 'var(--color-text-muted)' }}
              title={tpl.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Star size={14} fill={tpl.isFavorite ? '#F59E0B' : 'none'} />
            </button>

            {onDelete && tpl.category === 'Custom' && (
              <button
                type="button"
                onClick={() => onDelete(tpl.id)}
                className="p-1 rounded hover:bg-[var(--color-error)]/10 text-[var(--color-text-muted)] hover:text-[var(--color-error)] cursor-pointer"
                title="Delete template"
              >
                <Trash2 size={13} />
              </button>
            )}
          </div>
        </div>

        <h4 className="text-xs font-bold leading-snug mt-1" style={{ color: 'var(--color-text-primary)' }}>
          {tpl.name}
        </h4>

        <p className="text-[10px] leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
          {tpl.description}
        </p>

        {/* Collapsible preview workspace content outline */}
        {previewOpen && (
          <div className="mt-3 p-3 rounded bg-[var(--color-bg-secondary)] border border-[var(--color-border)] max-h-48 overflow-y-auto">
            <span className="text-[8px] font-bold uppercase tracking-wider text-[var(--color-accent-teal)] block mb-1">
              Template Outline Preview
            </span>
            <pre className="text-[9px] font-mono leading-relaxed whitespace-pre-wrap" style={{ color: 'var(--color-text-secondary)' }}>
              {tpl.content}
            </pre>
          </div>
        )}
      </div>

      {/* Footer controls */}
      <div className="flex items-center justify-between gap-2 border-t pt-3" style={{ borderColor: 'var(--color-border)' }}>
        <button
          type="button"
          onClick={() => setPreviewOpen(!previewOpen)}
          className="text-[10px] font-bold flex items-center gap-1 hover:underline text-[var(--color-text-muted)] cursor-pointer"
        >
          {previewOpen ? <EyeOff size={11} /> : <Eye size={11} />}
          {previewOpen ? 'Hide Preview' : 'Preview Outline'}
        </button>

        <Button
          variant="secondary"
          size="sm"
          icon={<ArrowRight size={12} />}
          iconPosition="right"
          onClick={() => onUse(tpl)}
        >
          Use Template
        </Button>
      </div>
    </div>
  );
}
