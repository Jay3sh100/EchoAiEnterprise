import { useEffect, useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import AgentNav from '../../components/agents/AgentNav';
import WorkflowGraph from '../../components/agents/WorkflowGraph';
import { getAgentCollaborationGraph } from '../../api/agents';
import type { AgentHandoff } from '../../types/agents';
import { GitPullRequest } from 'lucide-react';

export default function AgentCollaborationPage() {
  const { org: MOCK_ORG } = useAppData();

  const [handoffs, setHandoffs] = useState<AgentHandoff[]>([]);

  useEffect(() => {
    getAgentCollaborationGraph().then(setHandoffs);
  }, []);

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <AgentNav />
          
          <div className="p-6 max-w-[1200px] mx-auto w-full">
            <div className="mb-8">
              <h1 className="text-2xl font-black flex items-center gap-2">
                <GitPullRequest size={24} className="text-[#3b82f6]" /> Agent Collaboration
              </h1>
              <p className="text-sm text-gray-400 mt-2">Visual representation of data handoffs and pipeline execution between specialized agents.</p>
            </div>

            <WorkflowGraph handoffs={handoffs} />
          </div>
        </div>
      </div>
    </div>
  );
}
