import { useEffect, useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import AgentNav from '../../components/agents/AgentNav';
import AgentCard from '../../components/agents/AgentCard';
import { getAgents } from '../../api/agents';
import type { Agent } from '../../types/agents';
import { Bot, Zap, CheckCircle2 } from 'lucide-react';
import { AiFeatureWrapper } from '../../components/ui/AiFeatureWrapper';

export default function AgentHubPage() {
  const { org: MOCK_ORG } = useAppData();

  const [agents, setAgents] = useState<Agent[]>([]);

  useEffect(() => {
    getAgents().then(setAgents);
  }, []);

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col">
          <AgentNav />
          <AiFeatureWrapper features={['Automated Task Execution', 'Specialized AI Agents', 'Workflow Orchestration']}>
            <div className="p-6 max-w-[1400px] mx-auto w-full flex-1">
              {/* Header Section */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                <div>
                  <h1 className="text-2xl font-black flex items-center gap-2">
                    <Bot size={28} className="text-[#3b82f6]" /> AI Workforce
                  </h1>
                  <p className="text-sm text-gray-400 mt-2">Manage your organization's specialized AI agents.</p>
                </div>

                <div className="flex gap-4">
                  <div className="bg-[#111] border border-white/10 rounded-lg p-3 px-5 flex flex-col items-center justify-center">
                    <div className="flex items-center gap-2 text-xs text-gray-400 font-bold mb-1">
                      <CheckCircle2 size={12} className="text-green-500" /> ONLINE AGENTS
                    </div>
                    <span className="text-xl font-black">{agents.filter(a => a.status !== 'Idle').length} / {agents.length}</span>
                  </div>
                  <div className="bg-[#111] border border-white/10 rounded-lg p-3 px-5 flex flex-col items-center justify-center">
                    <div className="flex items-center gap-2 text-xs text-gray-400 font-bold mb-1">
                      <Zap size={12} className="text-yellow-500" /> TASKS TODAY
                    </div>
                    <span className="text-xl font-black">24,102</span>
                  </div>
                  <div className="bg-[#111] border border-white/10 rounded-lg p-3 px-5 flex flex-col items-center justify-center">
                    <div className="flex items-center gap-2 text-xs text-gray-400 font-bold mb-1">
                      <Bot size={12} className="text-[#3b82f6]" /> AUTOMATION SAVINGS
                    </div>
                    <span className="text-xl font-black text-green-400">1,204 hrs</span>
                  </div>
                </div>
              </div>

              {/* Agents Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                {agents.map(agent => (
                  <AgentCard key={agent.id} agent={agent} />
                ))}
              </div>
            </div>
          </AiFeatureWrapper>
        </div>
      </div>
    </div>
  );
}
