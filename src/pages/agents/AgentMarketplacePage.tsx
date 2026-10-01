import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import AgentNav from '../../components/agents/AgentNav';
import { ShoppingBag, Lock, Shield, PenTool, TrendingUp, Cpu, HeartHandshake, Server } from 'lucide-react';

export default function AgentMarketplacePage() {
  const { org: MOCK_ORG } = useAppData();

  const futureAgents = [
    { id: 'm1', name: 'Compliance Agent', icon: <Lock size={20} className="text-blue-400" /> },
    { id: 'm2', name: 'Security Review Agent', icon: <Shield size={20} className="text-red-400" /> },
    { id: 'm3', name: 'UX Research Agent', icon: <PenTool size={20} className="text-purple-400" /> },
    { id: 'm4', name: 'Finance Analyst', icon: <TrendingUp size={20} className="text-green-400" /> },
    { id: 'm5', name: 'Procurement Advisor', icon: <ShoppingBag size={20} className="text-yellow-400" /> },
    { id: 'm6', name: 'Customer Success Agent', icon: <HeartHandshake size={20} className="text-pink-400" /> },
    { id: 'm7', name: 'DevOps Agent', icon: <Server size={20} className="text-cyan-400" /> },
    { id: 'm8', name: 'Custom Organization Agents', icon: <Cpu size={20} className="text-gray-400" /> },
  ];

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <AgentNav />
          
          <div className="p-6 max-w-[1400px] mx-auto w-full">
            <div className="mb-8">
              <h1 className="text-2xl font-black flex items-center gap-2">
                <ShoppingBag size={24} className="text-purple-500" /> Agent Marketplace
              </h1>
              <p className="text-sm text-gray-400 mt-2">Discover and deploy new specialized AI agents to your workforce.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-4">
              {futureAgents.map(agent => (
                <div key={agent.id} className="bg-[#111] border border-white/10 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:border-purple-500/50 transition-colors cursor-pointer group">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {agent.icon}
                  </div>
                  <h3 className="font-bold text-sm text-white mb-2">{agent.name}</h3>
                  <button className="mt-2 px-4 py-1.5 rounded-full bg-white/5 text-[10px] font-bold text-gray-400 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                    Install Agent
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
