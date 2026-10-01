// ── Evidence Panel ────────────────────────────────────────────────────────────
import { FileText, X } from 'lucide-react';
import type { Citation } from '../../types/copilot';

interface EvidencePanelProps {
  evidence: Citation[];
  onClose: () => void;
}

export default function EvidencePanel({ evidence, onClose }: EvidencePanelProps) {
  return (
    <div className="flex flex-col h-full bg-[#111] border-l border-white/10 w-80">
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText size={16} className="text-gray-400" />
          <h3 className="text-sm font-bold text-white">Source Evidence</h3>
        </div>
        <button onClick={onClose} className="p-1 rounded text-gray-500 hover:text-white hover:bg-white/10 transition-colors">
          <X size={16} />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {evidence.map(ev => (
          <div key={ev.id} className="p-3 rounded-lg bg-black/40 border border-white/5 relative">
            <div className="absolute top-3 right-3 text-[9px] font-bold text-[#3b82f6] bg-[#3b82f620] px-1.5 py-0.5 rounded">
              {ev.id.replace('ev', '')}
            </div>
            <div className="text-[9px] font-bold uppercase text-gray-500 mb-1">{ev.type}</div>
            <div className="text-xs font-bold text-white mb-2 pr-6">{ev.title}</div>
            <div className="text-[10px] text-gray-400 leading-relaxed italic border-l-2 border-white/10 pl-2">
              "{ev.snippet}"
            </div>
          </div>
        ))}
        {evidence.length === 0 && (
          <div className="text-center text-xs text-gray-500 mt-10">No specific evidence selected.</div>
        )}
      </div>
    </div>
  );
}
