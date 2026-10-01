import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import AutomationNav from '../../components/automation/AutomationNav';
import { ShoppingBag, Lock, Shield, PenTool, TrendingUp, HeartHandshake, Server } from 'lucide-react';

export default function WorkflowMarketplacePage() {
  const { org: MOCK_ORG } = useAppData();

  const packs = [
    { id: 'm1', name: 'Agile & Scrum Pack', icon: <Lock size={20} className="text-blue-400" />, desc: 'Sprint planning and retro automations.' },
    { id: 'm2', name: 'Enterprise Compliance', icon: <Shield size={20} className="text-red-400" />, desc: 'Audit logging and approval chains.' },
    { id: 'm3', name: 'Product Management', icon: <PenTool size={20} className="text-purple-400" />, desc: 'Requirement and PRD generation.' },
    { id: 'm4', name: 'Financial Services', icon: <TrendingUp size={20} className="text-green-400" />, desc: 'Strict regulatory workflow templates.' },
    { id: 'm5', name: 'Healthcare & HIPAA', icon: <HeartHandshake size={20} className="text-pink-400" />, desc: 'Data privacy compliant workflows.' },
    { id: 'm6', name: 'DevOps & SRE', icon: <Server size={20} className="text-cyan-400" />, desc: 'Incident response and deployment.' },
  ];

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <AutomationNav />
          
          <div className="p-6 max-w-[1400px] mx-auto w-full">
            <div className="mb-8">
              <h1 className="text-2xl font-black flex items-center gap-2">
                <ShoppingBag size={24} className="text-purple-500" /> Workflow Marketplace
              </h1>
              <p className="text-sm text-gray-400 mt-2">Discover ready-made automation packages for your industry.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {packs.map(pack => (
                <div key={pack.id} className="bg-[#111] border border-white/10 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:border-purple-500/50 transition-colors cursor-pointer group">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {pack.icon}
                  </div>
                  <h3 className="font-bold text-sm text-white mb-2">{pack.name}</h3>
                  <p className="text-xs text-gray-400 mb-4">{pack.desc}</p>
                  <button className="mt-auto px-4 py-1.5 rounded-full bg-white/5 text-[10px] font-bold text-gray-400 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                    View Package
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
