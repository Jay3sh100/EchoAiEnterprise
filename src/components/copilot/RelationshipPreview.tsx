// ── Relationship Preview ────────────────────────────────────────────────────
import { Network } from 'lucide-react';
import type { RelatedObject } from '../../types/copilot';

interface RelationshipPreviewProps {
  objects: RelatedObject[];
}

export default function RelationshipPreview({ objects }: RelationshipPreviewProps) {
  return (
    <div className="p-4 rounded-xl border border-white/10 bg-[#111]">
      <div className="flex items-center gap-2 mb-3">
        <Network size={16} className="text-[#a855f7]" />
        <h3 className="text-sm font-bold text-white">Graph Context</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {objects.map(obj => (
          <div key={obj.id} className="flex items-center gap-1.5 px-2 py-1 rounded bg-black/40 border border-white/10">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: obj.type === 'Requirement' ? '#8b5cf6' : obj.type === 'Meeting' ? '#3b82f6' : '#22c55e' }} />
            <span className="text-[10px] font-bold text-gray-300">{obj.id}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 text-[9px] text-gray-500 uppercase tracking-widest text-center">
        PIE Graph Connections Rendered
      </div>
    </div>
  );
}
