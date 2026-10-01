import { Play, Pause, Copy, Trash2, MoreVertical, Activity } from 'lucide-react';
import type { Workflow } from '../../types/automation';

interface WorkflowCardProps {
  workflow: Workflow;
}

export default function WorkflowCard({ workflow }: WorkflowCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Running': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'Paused': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'Failed': return 'text-red-400 bg-red-400/10 border-red-400/20';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    }
  };

  return (
    <div className="bg-[#111] border border-white/10 rounded-xl p-5 hover:border-white/20 transition-colors group relative">
      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400"><Play size={14} /></button>
        <button className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400"><Pause size={14} /></button>
        <button className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400"><Copy size={14} /></button>
        <button className="p-1.5 rounded bg-white/5 hover:bg-red-500/20 text-red-400"><Trash2 size={14} /></button>
      </div>

      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-bold text-white text-sm mb-1">{workflow.name}</h3>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${getStatusColor(workflow.status)}`}>
            {workflow.status}
          </span>
        </div>
      </div>

      <p className="text-xs text-gray-400 mb-6 line-clamp-2 min-h-[32px]">
        {workflow.description}
      </p>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Trigger</p>
          <div className="flex items-center gap-1.5 text-xs text-gray-300">
            <Activity size={12} className="text-[#3b82f6]" />
            <span className="truncate">{workflow.trigger}</span>
          </div>
        </div>
        <div>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Success Rate</p>
          <p className="text-xs text-green-400 font-bold">{workflow.successRate}%</p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-white/10 text-[10px] text-gray-500 font-bold">
        <span>Executions: {workflow.executionCount}</span>
        <span>Owner: {workflow.owner}</span>
      </div>
    </div>
  );
}
