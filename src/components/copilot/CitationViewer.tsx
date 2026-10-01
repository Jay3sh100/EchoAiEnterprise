// ── Citation Viewer ───────────────────────────────────────────────────────────
import { Link2 } from 'lucide-react';
import type { Citation } from '../../types/copilot';

interface CitationViewerProps {
  citation: Citation;
}

export default function CitationViewer({ citation }: CitationViewerProps) {
  return (
    <div className="inline-block relative group ml-1">
      <span className="inline-flex items-center justify-center w-4 h-4 text-[9px] font-bold rounded-full bg-[#3b82f630] text-[#3b82f6] border border-[#3b82f650] cursor-help hover:bg-[#3b82f6] hover:text-white transition-colors">
        {citation.id.replace('ev', '')}
      </span>
      
      {/* Tooltip */}
      <div className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 rounded-lg border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all pointer-events-none shadow-2xl" style={{ background: '#1a1a1a', borderColor: '#333' }}>
        <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-2">
          <Link2 size={12} /> {citation.type}
        </div>
        <div className="text-xs font-bold text-white mb-2">{citation.title}</div>
        <div className="text-[10px] text-gray-300 italic border-l-2 border-[#3b82f6] pl-2 bg-white/5 p-1.5 rounded-r">
          "{citation.snippet}"
        </div>
      </div>
    </div>
  );
}
