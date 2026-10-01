import { useNavigate } from 'react-router-dom';
import {
  FileText, FolderKanban, ShieldCheck, Briefcase, RefreshCw, Code, ShieldAlert, Rocket
} from 'lucide-react';
import type { Agent } from '../../types/agents';

const ICON_MAP: Record<string, React.ReactNode> = {
  FileText: <FileText size={18} />,
  FolderKanban: <FolderKanban size={18} />,
  ShieldCheck: <ShieldCheck size={18} />,
  Briefcase: <Briefcase size={18} />,
  RefreshCw: <RefreshCw size={18} />,
  Code: <Code size={18} />,
  ShieldAlert: <ShieldAlert size={18} />,
  Rocket: <Rocket size={18} />,
};

interface AgentCardProps {
  agent: Agent;
}

export default function AgentCard({ agent }: AgentCardProps) {
  const navigate = useNavigate();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'Idle': return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
      case 'Paused': return 'text-orange-400 bg-orange-400/10 border-orange-400/20';
      case 'Analyzing': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    }
  };

  return (
    <div className="bg-[#111] border border-white/10 rounded-xl p-5 flex flex-col hover:border-white/20 transition-colors cursor-pointer" onClick={() => navigate(`/agents/${agent.id}`)}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center border" style={{ backgroundColor: `${agent.color}15`, borderColor: `${agent.color}30`, color: agent.color }}>
            {ICON_MAP[agent.icon]}
          </div>
          <div>
            <h3 className="font-bold text-white text-sm">{agent.name}</h3>
            <p className="text-xs text-gray-400">{agent.role}</p>
          </div>
        </div>
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${getStatusColor(agent.status)}`}>
          {agent.status}
        </span>
      </div>

      <div className="flex-1 mb-4">
        <p className="text-xs text-gray-400 mb-1">Current Task:</p>
        <p className="text-sm font-medium text-white line-clamp-2 min-h-[40px]">
          {agent.currentTask || 'Waiting for assignment...'}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4 pt-4 border-t border-white/10">
        <div>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Confidence</p>
          <p className="text-sm font-bold text-white">{agent.confidence}%</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Completed</p>
          <p className="text-sm font-bold text-white">{agent.completedTasks}</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Score</p>
          <p className="text-sm font-bold text-white">{agent.performanceScore}/100</p>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-auto">
        <button className="flex-1 py-1.5 bg-white/5 hover:bg-white/10 text-xs font-bold rounded text-white transition-colors">Assign Task</button>
        <button className="flex-1 py-1.5 bg-white/5 hover:bg-white/10 text-xs font-bold rounded text-white transition-colors">Configure</button>
      </div>
    </div>
  );
}
