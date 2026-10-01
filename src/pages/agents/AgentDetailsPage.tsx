import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import AgentNav from '../../components/agents/AgentNav';
import TaskQueue from '../../components/agents/TaskQueue';
import { getAgentById, getAgentTasks } from '../../api/agents';
import type { Agent, AgentTask } from '../../types/agents';
import { ArrowLeft, Play, Pause, Settings } from 'lucide-react';

export default function AgentDetailsPage() {
  const { org: MOCK_ORG } = useAppData();

  const { agentId = '' } = useParams();
  const navigate = useNavigate();
  const [agent, setAgent] = useState<Agent | null>(null);
  const [tasks, setTasks] = useState<AgentTask[]>([]);

  useEffect(() => {
    getAgentById(agentId).then(a => {
      if (a) setAgent(a);
    });
    getAgentTasks(agentId).then(setTasks);
  }, [agentId]);

  if (!agent) return null;

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <AgentNav />
          
          <div className="p-6 max-w-[1400px] mx-auto w-full">
            <button 
              onClick={() => navigate('/agents')}
              className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-white transition-colors mb-6"
            >
              <ArrowLeft size={14} /> Back to Hub
            </button>

            <div className="flex flex-col lg:flex-row gap-6">
              {/* Left Column: Details */}
              <div className="lg:w-1/3 flex flex-col gap-6">
                <div className="bg-[#111] border border-white/10 rounded-xl p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-6 opacity-10" style={{ color: agent.color }}>
                    <Settings size={120} />
                  </div>
                  <h1 className="text-2xl font-black mb-1">{agent.name}</h1>
                  <p className="text-sm text-gray-400 mb-6">{agent.role}</p>
                  
                  <div className="flex gap-2 mb-6">
                    <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-white/5 hover:bg-white/10 text-xs font-bold rounded text-white transition-colors">
                      {agent.status === 'Paused' ? <><Play size={14} /> Resume</> : <><Pause size={14} /> Pause</>}
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-[#3b82f6] hover:bg-[#2563eb] text-xs font-bold rounded text-white transition-colors">
                      Assign Task
                    </button>
                  </div>

                  <h3 className="font-bold text-sm mb-3">Capabilities & Responsibilities</h3>
                  <ul className="flex flex-col gap-2">
                    {agent.responsibilities.map(r => (
                      <li key={r} className="text-xs text-gray-300 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: agent.color }} />
                        {r}
                      </li>
                    ))}
                  </ul>

                  <h3 className="font-bold text-sm mt-6 mb-3">Suggested Actions</h3>
                  <div className="flex flex-wrap gap-2">
                    {agent.suggestedActions.map(a => (
                      <button key={a} className="text-[10px] font-bold px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
                        {a}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Task Queue */}
              <div className="lg:w-2/3 flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold">Active Task Queue</h2>
                  <div className="text-xs font-bold text-gray-500 bg-[#111] px-3 py-1 rounded-full border border-white/10">
                    {tasks.length} Tasks
                  </div>
                </div>
                <TaskQueue tasks={tasks} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
