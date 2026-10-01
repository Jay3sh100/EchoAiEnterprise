// ── VersionHistory Component ──────────────────────────────────────────────────
import { useState } from 'react';
import { GitCommit, History, Columns, Eye } from 'lucide-react';
import type { DocumentVersion } from '../../types/documents';
import Button from '../ui/Button';

interface VersionHistoryProps {
  versions: DocumentVersion[];
  onRestore: (versionNumber: string) => void;
}

export default function VersionHistory({
  versions,
  onRestore,
}: VersionHistoryProps) {
  const [compareMode, setCompareMode] = useState(false);
  const [v1, setV1] = useState<string>('');
  const [v2, setV2] = useState<string>('');
  const [previewVersionNum, setPreviewVersionNum] = useState<string>('');

  const sorted = [...versions].sort((a, b) => b.versionNumber.localeCompare(a.versionNumber));

  const versionMap = new Map(versions.map((v) => [v.versionNumber, v.content]));
  const previewContent = previewVersionNum ? versionMap.get(previewVersionNum) : '';

  const handleRestoreClick = (versionNumber: string) => {
    if (confirm(`Are you sure you want to restore the document to version ${versionNumber}? This will create a new commit.`)) {
      onRestore(versionNumber);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Action Header controls */}
      <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--color-border)' }}>
        <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
          Revision Logs
        </h3>

        <div className="flex items-center gap-2">
          <Button
            variant={compareMode ? 'primary' : 'secondary'}
            size="sm"
            icon={<Columns size={12} />}
            onClick={() => {
              setCompareMode(!compareMode);
              setPreviewVersionNum('');
              if (sorted.length >= 2) {
                setV1(sorted[0].versionNumber);
                setV2(sorted[1].versionNumber);
              }
            }}
          >
            {compareMode ? 'Exit Compare' : 'Compare Versions'}
          </Button>
        </div>
      </div>

      {/* Grid workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Timeline Log Panel */}
        <div className="flex flex-col gap-4">
          <div className="relative pl-6 border-l flex flex-col gap-6" style={{ borderColor: 'var(--color-border)' }}>
            {sorted.map((ver, idx) => {
              const isCurrent = idx === 0;
              return (
                <div key={ver.versionNumber} className="relative flex flex-col gap-1.5 text-xs">
                  {/* Timeline dot */}
                  <div
                    className="absolute -left-[31px] top-0.5 w-3.5 h-3.5 rounded-full flex items-center justify-center border bg-[var(--color-bg-card)] text-[var(--color-text-muted)]"
                    style={{
                      borderColor: isCurrent ? 'var(--color-accent-teal)' : 'var(--color-border)',
                      color: isCurrent ? 'var(--color-accent-teal)' : 'var(--color-text-muted)',
                    }}
                  >
                    <GitCommit size={10} />
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[var(--color-text-primary)]">
                      {ver.versionNumber}
                    </span>
                    {isCurrent && (
                      <span className="px-1 py-0.2 rounded bg-[var(--color-accent-teal)]/10 text-[var(--color-accent-teal)] text-[8px] font-bold uppercase tracking-wider">
                        Current
                      </span>
                    )}
                    <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
                      {new Date(ver.createdAt).toLocaleString()}
                    </span>
                  </div>

                  <div className="leading-normal" style={{ color: 'var(--color-text-secondary)' }}>
                    <p className="font-semibold text-[10px] uppercase text-[var(--color-accent-violet)]">
                      Reason: {ver.reason}
                    </p>
                    <span style={{ color: 'var(--color-text-muted)' }}>Author: {ver.createdBy}</span>
                  </div>

                  {/* Options */}
                  <div className="flex gap-3 mt-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setCompareMode(false);
                        setPreviewVersionNum(ver.versionNumber);
                      }}
                      className="text-[10px] font-bold text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] flex items-center gap-1 hover:underline cursor-pointer"
                    >
                      <Eye size={11} />
                      Preview
                    </button>
                    {!isCurrent && (
                      <button
                        type="button"
                        onClick={() => handleRestoreClick(ver.versionNumber)}
                        className="text-[10px] font-bold text-[var(--color-accent-teal)] flex items-center gap-1 hover:underline cursor-pointer"
                      >
                        <History size={11} />
                        Restore
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* View / Comparison Panel */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          
          {/* Comparison Mode UI */}
          {compareMode && sorted.length >= 2 ? (
            <div className="flex flex-col gap-4 p-4 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
              <div className="flex items-center justify-between gap-3 border-b pb-3" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-xs font-bold text-[var(--color-text-primary)]">Version Comparison Workspace</span>
                
                <div className="flex items-center gap-2">
                  <select
                    id="compare-v1-select"
                    value={v1}
                    onChange={(e) => setV1(e.target.value)}
                    className="px-2 py-1 text-xs border rounded bg-[var(--color-bg-secondary)]"
                    style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
                  >
                    {versions.map((v) => (
                      <option key={v.versionNumber} value={v.versionNumber}>
                        {v.versionNumber}
                      </option>
                    ))}
                  </select>

                  <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>Vs</span>

                  <select
                    id="compare-v2-select"
                    value={v2}
                    onChange={(e) => setV2(e.target.value)}
                    className="px-2 py-1 text-xs border rounded bg-[var(--color-bg-secondary)]"
                    style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
                  >
                    {versions.map((v) => (
                      <option key={v.versionNumber} value={v.versionNumber}>
                        {v.versionNumber}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Split texts comparison layout */}
              <div className="grid grid-cols-2 gap-4 h-96 overflow-y-auto pr-1">
                <div className="p-3 border rounded bg-[var(--color-bg-secondary)]/20" style={{ borderColor: 'var(--color-border)' }}>
                  <span className="text-[9px] font-bold text-[var(--color-text-muted)] uppercase tracking-wider block mb-2">
                    {v1} Content
                  </span>
                  <pre className="text-[10px] font-mono whitespace-pre-wrap leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                    {versionMap.get(v1) || 'N/A'}
                  </pre>
                </div>

                <div className="p-3 border rounded bg-[var(--color-bg-secondary)]/20" style={{ borderColor: 'var(--color-border)' }}>
                  <span className="text-[9px] font-bold text-[var(--color-text-muted)] uppercase tracking-wider block mb-2">
                    {v2} Content
                  </span>
                  <pre className="text-[10px] font-mono whitespace-pre-wrap leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                    {versionMap.get(v2) || 'N/A'}
                  </pre>
                </div>
              </div>
            </div>
          ) : previewVersionNum && previewContent ? (
            /* Single version preview panel */
            <div className="p-4 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-3" style={{ borderColor: 'var(--color-border)' }}>
              <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-xs font-bold" style={{ color: 'var(--color-text-primary)' }}>
                  Previewing Revision {previewVersionNum}
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewVersionNum('')}
                  className="text-[9px] font-bold text-[var(--color-text-muted)] hover:underline cursor-pointer"
                >
                  Close Preview
                </button>
              </div>

              <div className="p-3 border rounded bg-[var(--color-bg-secondary)]/30 overflow-y-auto max-h-96" style={{ borderColor: 'var(--color-border)' }}>
                <pre className="text-[10px] font-mono whitespace-pre-wrap leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                  {previewContent}
                </pre>
              </div>
            </div>
          ) : (
            <div
              className="p-12 border border-dashed rounded-[var(--radius-lg)] text-center text-[var(--color-text-muted)] flex flex-col gap-1 items-center justify-center py-24"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <History size={32} className="opacity-25 mb-1" />
              <p className="text-xs">No active comparison or preview.</p>
              <p className="text-[10px]">Select a version from the timeline to preview it or compare revisions.</p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
