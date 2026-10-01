// ── ExportModal Component ────────────────────────────────────────────────────
import { useState } from 'react';
import {
  X,
  FileText,
  FileCode,
  Download,
  Mail,
  Share2,
  Printer,
} from 'lucide-react';
import Button from '../ui/Button';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  documentTitle: string;
  documentContent: string;
}

type ExportFormat = 'PDF' | 'DOCX' | 'Markdown' | 'HTML' | 'JSON';

export default function ExportModal({
  isOpen,
  onClose,
  documentTitle,
  documentContent,
}: ExportModalProps) {
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>('Markdown');
  const [exporting, setExporting] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    setExporting(true);
    setTimeout(() => {
      let fileContent = documentContent;
      let fileExtension = 'md';
      let mimeType = 'text/markdown';

      if (selectedFormat === 'HTML') {
        fileContent = `<html><head><title>${documentTitle}</title></head><body>${documentContent.replace(/\n/g, '<br>')}</body></html>`;
        fileExtension = 'html';
        mimeType = 'text/html';
      } else if (selectedFormat === 'JSON') {
        fileContent = JSON.stringify({ title: documentTitle, content: documentContent }, null, 2);
        fileExtension = 'json';
        mimeType = 'application/json';
      } else if (selectedFormat === 'PDF' || selectedFormat === 'DOCX') {
        // Simulated conversion payload
        fileContent = `[Simulated Binary ${selectedFormat} file of: ${documentTitle}]\n\n${documentContent}`;
        fileExtension = selectedFormat.toLowerCase();
        mimeType = 'application/octet-stream';
      }

      const blob = new Blob([fileContent], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const a = window.document.createElement('a');
      a.href = url;
      a.download = `${documentTitle.toLowerCase().replace(/\s+/g, '_')}_export.${fileExtension}`;
      a.click();
      URL.revokeObjectURL(url);

      setExporting(false);
      onClose();
    }, 1000);
  };

  const handleAction = (action: string) => {
    alert(`${action} triggered for ${selectedFormat} export file: "${documentTitle}"`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
      <div
        className="w-full max-w-md rounded-[var(--radius-lg)] border p-6 flex flex-col gap-6"
        style={{
          background: 'var(--color-bg-card)',
          borderColor: 'var(--color-border)',
          boxShadow: '0 8px 30px rgba(0,0,0,0.4)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--color-border)' }}>
          <div>
            <h3 className="text-sm font-bold text-[var(--color-text-primary)]">Document Export Center</h3>
            <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">Select format output options</p>
          </div>
          <button
            type="button"
            className="p-1 rounded hover:bg-[var(--color-bg-card-hover)] text-[var(--color-text-muted)] cursor-pointer"
            onClick={onClose}
          >
            <X size={15} />
          </button>
        </div>

        {/* Formats Grid */}
        <div className="flex flex-col gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Select Format</span>
          <div className="grid grid-cols-5 gap-2">
            {(['PDF', 'DOCX', 'Markdown', 'HTML', 'JSON'] as ExportFormat[]).map((fmt) => {
              const isSelected = selectedFormat === fmt;
              return (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setSelectedFormat(fmt)}
                  className="p-2.5 rounded border flex flex-col items-center justify-center gap-1.5 transition-all text-[10px] font-bold cursor-pointer"
                  style={{
                    background: isSelected ? 'var(--color-accent-teal)/10'.replace('/10', '1a') : 'transparent',
                    borderColor: isSelected ? 'var(--color-accent-teal)' : 'var(--color-border)',
                    color: isSelected ? 'var(--color-accent-teal)' : 'var(--color-text-secondary)',
                  }}
                >
                  {fmt === 'JSON' || fmt === 'HTML' ? <FileCode size={16} /> : <FileText size={16} />}
                  {fmt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action button triggers */}
        <div className="flex flex-col gap-2.5">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Export Workflows</span>
          
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleAction('Share Link')}
              className="py-2.5 rounded border flex flex-col items-center justify-center gap-1 hover:bg-[var(--color-bg-secondary)]/50 transition-colors text-[10px] font-semibold cursor-pointer"
              style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
            >
              <Share2 size={13} />
              Share Link
            </button>
            <button
              type="button"
              onClick={() => handleAction('Email Delivery')}
              className="py-2.5 rounded border flex flex-col items-center justify-center gap-1 hover:bg-[var(--color-bg-secondary)]/50 transition-colors text-[10px] font-semibold cursor-pointer"
              style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
            >
              <Mail size={13} />
              Send Email
            </button>
            <button
              type="button"
              onClick={() => handleAction('Print Preview')}
              className="py-2.5 rounded border flex flex-col items-center justify-center gap-1 hover:bg-[var(--color-bg-secondary)]/50 transition-colors text-[10px] font-semibold cursor-pointer"
              style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
            >
              <Printer size={13} />
              Print
            </button>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="flex items-center justify-between border-t pt-4 mt-2" style={{ borderColor: 'var(--color-border)' }}>
          <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
            Processing local file...
          </span>

          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={onClose} disabled={exporting}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              loading={exporting}
              icon={<Download size={12} />}
              onClick={handleDownload}
            >
              Download File
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
