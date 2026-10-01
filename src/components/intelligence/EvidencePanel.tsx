// ── Evidence Panel ────────────────────────────────────────────────────────────
import { FileText, MessageSquare, ShieldCheck, CheckCircle2, Link2, ExternalLink } from 'lucide-react';
import type { EvidenceReference } from '../../types/intelligence';

interface EvidencePanelProps {
  evidence: EvidenceReference[];
  title?: string;
}

const TYPE_ICONS: Record<string, React.ReactNode> = {
  Meeting: <MessageSquare size={14} />,
  Document: <FileText size={14} />,
  Decision: <ShieldCheck size={14} />,
  Requirement: <CheckCircle2 size={14} />,
};

export default function EvidencePanel({ evidence, title = 'Supporting Evidence' }: EvidencePanelProps) {
  return (
    <div className="rounded-xl border h-full flex flex-col" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
      <div className="p-4 border-b flex items-center gap-2" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
        <Link2 size={15} style={{ color: 'var(--color-text-muted)' }} />
        <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>{title}</h3>
        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full ml-auto" style={{ background: 'var(--color-bg-card-hover)', color: 'var(--color-text-muted)' }}>
          {evidence.length} Items
        </span>
      </div>

      <div className="p-4 space-y-3 overflow-y-auto flex-1 custom-scrollbar">
        {evidence.map((item) => (
          <div key={item.id} className="p-3 rounded-lg border group hover:bg-white/[0.02] transition-colors" style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.05)' }}>
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded flex items-center gap-1 uppercase" style={{ background: 'var(--color-bg-card)', color: 'var(--color-text-secondary)' }}>
                  {TYPE_ICONS[item.type] || <FileText size={12} />} {item.type}
                </span>
              </div>
              <button type="button" className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-white/10 rounded">
                <ExternalLink size={12} style={{ color: 'var(--color-text-muted)' }} />
              </button>
            </div>
            
            <h4 className="text-xs font-bold mb-1" style={{ color: 'var(--color-text-primary)' }}>{item.title}</h4>
            
            {item.snippet && (
              <div className="mt-2 text-[11px] p-2 rounded border-l-2 bg-black/20" style={{ borderColor: '#8b5cf6', color: 'var(--color-text-secondary)' }}>
                "{item.snippet}"
              </div>
            )}
          </div>
        ))}

        {evidence.length === 0 && (
          <div className="text-center py-8 text-xs" style={{ color: 'var(--color-text-muted)' }}>
            No evidence linked.
          </div>
        )}
      </div>
    </div>
  );
}
