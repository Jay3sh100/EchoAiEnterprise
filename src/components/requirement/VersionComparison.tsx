// ── VersionComparison Component ──────────────────────────────────────────────
import { useState } from 'react';
import type { RequirementVersion } from '../../types/requirements';

interface VersionComparisonProps {
  versions: RequirementVersion[];
}

export default function VersionComparison({ versions }: VersionComparisonProps) {
  const sorted = [...versions].sort((a, b) => b.versionNumber.localeCompare(a.versionNumber));
  
  const [v1, setV1] = useState<string>(sorted[0]?.versionNumber || '');
  const [v2, setV2] = useState<string>(sorted[1]?.versionNumber || sorted[0]?.versionNumber || '');

  const versionMap = new Map(versions.map((v) => [v.versionNumber, v.content]));

  return (
    <div className="flex flex-col gap-4 p-4 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
      <div className="flex items-center justify-between gap-3 border-b pb-3" style={{ borderColor: 'var(--color-border)' }}>
        <span className="text-xs font-bold text-[var(--color-text-primary)]">Version Comparison Workspace</span>
        
        <div className="flex items-center gap-2">
          <select
            id="compare-req-v1-select"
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
            id="compare-req-v2-select"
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

      {/* Split comparison contents grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-80 overflow-y-auto pr-1">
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
  );
}
