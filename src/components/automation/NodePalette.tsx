import { Play, Zap, FileText, CheckCircle2, MessageSquare, AlertTriangle, Clock, RefreshCw } from 'lucide-react';

export default function NodePalette() {
  const categories = [
    {
      name: 'Triggers',
      nodes: [
        { name: 'Meeting Ends', icon: <Play size={14} className="text-purple-400" /> },
        { name: 'Transcript Ready', icon: <FileText size={14} className="text-purple-400" /> },
        { name: 'Schedule', icon: <Clock size={14} className="text-purple-400" /> },
      ]
    },
    {
      name: 'Logic',
      nodes: [
        { name: 'Condition (If/Else)', icon: <AlertTriangle size={14} className="text-orange-400" /> },
        { name: 'Loop', icon: <RefreshCw size={14} className="text-orange-400" /> },
      ]
    },
    {
      name: 'AI Operations',
      nodes: [
        { name: 'AI Analysis', icon: <Zap size={14} className="text-yellow-400" /> },
        { name: 'Extract Entities', icon: <Zap size={14} className="text-yellow-400" /> },
      ]
    },
    {
      name: 'Actions',
      nodes: [
        { name: 'Create Jira Issue', icon: <CheckCircle2 size={14} className="text-blue-400" /> },
        { name: 'Send Slack Message', icon: <MessageSquare size={14} className="text-green-400" /> },
        { name: 'Update Sprint', icon: <CheckCircle2 size={14} className="text-blue-400" /> },
      ]
    }
  ];

  return (
    <div className="w-64 bg-[#111] border border-white/10 rounded-xl flex flex-col h-full overflow-hidden">
      <div className="p-4 border-b border-white/10 font-bold text-sm">Node Palette</div>
      <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
        {categories.map(cat => (
          <div key={cat.name}>
            <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-3">{cat.name}</h4>
            <div className="space-y-2">
              {cat.nodes.map(node => (
                <div key={node.name} className="flex items-center gap-2 p-2 rounded-lg border border-white/5 bg-white/[0.02] hover:bg-white/5 hover:border-white/20 cursor-grab transition-colors">
                  {node.icon}
                  <span className="text-xs font-medium text-gray-300">{node.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
