import type { AgentHandoff } from '../../types/agents';
import { FileText, FolderKanban, Code, ShieldCheck, Rocket, ArrowRight } from 'lucide-react';

interface WorkflowGraphProps {
  handoffs: AgentHandoff[];
}

const getAgentDetails = (agentId: string) => {
  switch (agentId) {
    case 'agent_ba': return { name: 'Business Analyst Agent', icon: <FileText size={16} />, color: '#0ea5e9' };
    case 'agent_pm': return { name: 'Project Manager Agent', icon: <FolderKanban size={16} />, color: '#8b5cf6' };
    case 'agent_dev': return { name: 'Developer Assistant', icon: <Code size={16} />, color: '#3b82f6' };
    case 'agent_qa': return { name: 'QA Agent', icon: <ShieldCheck size={16} />, color: '#10b981' };
    case 'agent_release': return { name: 'Release Manager', icon: <Rocket size={16} />, color: '#06b6d4' };
    default: return { name: 'Agent', icon: <FileText size={16} />, color: '#737373' };
  }
};

export default function WorkflowGraph({ handoffs }: WorkflowGraphProps) {
  return (
    <div className="bg-[#111] border border-white/10 rounded-xl p-6">
      <div className="flex flex-col gap-6">
        {handoffs.map((handoff, index) => {
          const from = getAgentDetails(handoff.fromAgentId);
          const to = getAgentDetails(handoff.toAgentId);

          return (
            <div key={handoff.id} className="flex flex-col relative">
              {/* Connector line */}
              {index < handoffs.length - 1 && (
                <div className="absolute left-8 top-16 bottom-[-24px] w-px bg-white/10 z-0" />
              )}
              
              <div className="flex items-start gap-4 z-10 relative">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-xl flex items-center justify-center border-2" style={{ backgroundColor: `${from.color}15`, borderColor: `${from.color}50`, color: from.color }}>
                    {from.icon}
                  </div>
                  <ArrowRight size={16} className="text-gray-500 mt-2 mb-2 hidden md:block opacity-0" />
                </div>
                
                <div className="flex-1 bg-black/40 border border-white/5 rounded-lg p-4 mt-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-white">Handoff: {handoff.reason}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${handoff.status === 'Completed' ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400'}`}>
                      {handoff.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mt-3">
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Data Shared</p>
                      <div className="flex flex-wrap gap-1">
                        {handoff.dataShared.map(d => (
                          <span key={d} className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-gray-300">{d}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Evidence</p>
                      <p className="text-xs text-gray-400">{handoff.evidence}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Final target agent if this is the last step */}
              {index === handoffs.length - 1 && (
                <div className="flex items-start gap-4 z-10 relative mt-6">
                  <div className="w-16 h-16 rounded-xl flex items-center justify-center border-2" style={{ backgroundColor: `${to.color}15`, borderColor: `${to.color}50`, color: to.color }}>
                    {to.icon}
                  </div>
                  <div className="mt-5 text-sm font-bold text-gray-400">
                    Awaiting {to.name} Processing...
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
