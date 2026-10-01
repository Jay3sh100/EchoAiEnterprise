import { useState } from 'react';
import { Play, Settings, Plus, ArrowRight, Zap, CheckCircle2, MessageSquare, AlertTriangle, FileText } from 'lucide-react';

const NODE_TYPES = [
  { id: '1', type: 'trigger', title: 'Meeting Ends', icon: <Play size={14} className="text-purple-400" />, color: 'border-purple-500/30 bg-purple-500/10' },
  { id: '2', type: 'action', title: 'AI Analysis', icon: <Zap size={14} className="text-yellow-400" />, color: 'border-yellow-500/30 bg-yellow-500/10' },
  { id: '3', type: 'condition', title: 'Has Action Items?', icon: <AlertTriangle size={14} className="text-orange-400" />, color: 'border-orange-500/30 bg-orange-500/10' },
  { id: '4', type: 'action', title: 'Create Jira Issue', icon: <CheckCircle2 size={14} className="text-blue-400" />, color: 'border-blue-500/30 bg-blue-500/10' },
  { id: '5', type: 'action', title: 'Send Slack Message', icon: <MessageSquare size={14} className="text-green-400" />, color: 'border-green-500/30 bg-green-500/10' },
];

export default function WorkflowCanvas() {
  return (
    <div className="flex-1 bg-[#0a0a0a] relative overflow-hidden flex items-center justify-center border border-white/10 rounded-xl"
         style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)', backgroundSize: '24px 24px' }}>
      
      <div className="absolute top-4 right-4 flex gap-2">
        <button className="px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded text-xs font-bold text-gray-300">Zoom In</button>
        <button className="px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded text-xs font-bold text-gray-300">Zoom Out</button>
      </div>

      {/* Mock Visual representation of nodes */}
      <div className="flex items-center gap-8 relative p-12">
        {NODE_TYPES.map((node, i) => (
          <div key={node.id} className="flex items-center">
            {/* Node */}
            <div className={`w-40 p-4 rounded-xl border bg-[#111] shadow-xl flex flex-col gap-3 relative z-10 ${node.color} hover:border-white/50 cursor-pointer transition-colors`}>
              <div className="flex items-center gap-2">
                {node.icon}
                <span className="text-xs font-bold text-white">{node.title}</span>
              </div>
              <div className="text-[9px] text-gray-400 font-medium tracking-wide uppercase">{node.type}</div>
              <button className="absolute -right-3 -top-3 w-6 h-6 rounded-full bg-black border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors">
                <Settings size={10} className="text-gray-400" />
              </button>
            </div>
            
            {/* Connector */}
            {i < NODE_TYPES.length - 1 && (
              <div className="w-8 h-px bg-white/20 relative z-0 flex items-center justify-center">
                <ArrowRight size={12} className="text-gray-500 absolute text-white/30" />
              </div>
            )}
          </div>
        ))}

        {/* Add Node Button */}
        <div className="w-8 h-px bg-white/20 relative z-0 flex items-center justify-center">
          <ArrowRight size={12} className="text-gray-500 absolute text-white/30" />
        </div>
        <button className="w-12 h-12 rounded-full border border-dashed border-white/20 flex items-center justify-center hover:border-white/50 hover:bg-white/5 transition-colors cursor-pointer text-gray-500 hover:text-white">
          <Plus size={20} />
        </button>
      </div>
    </div>
  );
}
