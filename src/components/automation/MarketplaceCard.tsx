import type { WorkflowTemplate } from '../../types/automation';
import { Download, Layers } from 'lucide-react';

interface MarketplaceCardProps {
  template: WorkflowTemplate;
}

export default function MarketplaceCard({ template }: MarketplaceCardProps) {
  return (
    <div className="bg-[#111] border border-white/10 rounded-xl p-5 hover:border-[#3b82f6]/50 transition-colors flex flex-col">
      <div className="flex items-start justify-between mb-3">
        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider bg-white/5 text-gray-400">
          {template.category}
        </span>
        <div className="flex items-center gap-1 text-[10px] text-gray-500 font-bold">
          <Download size={10} /> {template.installCount.toLocaleString()}
        </div>
      </div>
      
      <h3 className="font-bold text-sm text-white mb-2">{template.title}</h3>
      <p className="text-xs text-gray-400 line-clamp-2 flex-1 mb-4">{template.description}</p>
      
      <div className="flex items-center justify-between pt-4 border-t border-white/10">
        <div className="flex items-center gap-1 text-[10px] text-gray-400 font-bold">
          <Layers size={12} /> {template.nodesCount} Nodes
        </div>
        <button className="text-xs font-bold text-[#3b82f6] hover:text-[#60a5fa] transition-colors">
          Install Workflow
        </button>
      </div>
    </div>
  );
}
