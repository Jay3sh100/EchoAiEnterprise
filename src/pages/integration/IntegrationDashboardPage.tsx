import { useEffect, useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import IntegrationNav from '../../components/integration/IntegrationNav';
import IntegrationCard from '../../components/integration/IntegrationCard';
import { getIntegrations } from '../../api/integration';
import type { Integration } from '../../types/integration';
import { Network, Plus, ServerCrash, Activity } from 'lucide-react';

export default function IntegrationDashboardPage() {
  const { org: MOCK_ORG } = useAppData();

  const [integrations, setIntegrations] = useState<Integration[]>([]);

  useEffect(() => {
    getIntegrations().then(setIntegrations);
  }, []);

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <IntegrationNav />
          
          <div className="p-6 max-w-[1400px] mx-auto w-full">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              <div>
                <h1 className="text-2xl font-black flex items-center gap-2">
                  <Network size={28} className="text-[#3b82f6]" /> Integration Hub
                </h1>
                <p className="text-sm text-gray-400 mt-2">Connect external enterprise tools and sync structured intelligence into PIE.</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-[#111] border border-white/10 rounded-lg p-3 px-5 flex flex-col items-center">
                  <div className="flex items-center gap-2 text-xs text-gray-400 font-bold mb-1">
                    <Network size={12} className="text-green-500" /> INSTALLED
                  </div>
                  <span className="text-xl font-black">{integrations.length}</span>
                </div>
                <div className="bg-[#111] border border-red-500/30 bg-red-500/10 rounded-lg p-3 px-5 flex flex-col items-center">
                  <div className="flex items-center gap-2 text-xs text-red-400 font-bold mb-1">
                    <ServerCrash size={12} className="text-red-400" /> FAILED
                  </div>
                  <span className="text-xl font-black text-red-400">{integrations.filter(i => i.status === 'Failed').length}</span>
                </div>
                <div className="bg-[#111] border border-white/10 rounded-lg p-3 px-5 flex flex-col items-center hidden md:flex">
                  <div className="flex items-center gap-2 text-xs text-gray-400 font-bold mb-1">
                    <Activity size={12} className="text-[#3b82f6]" /> SYNC EVENTS TODAY
                  </div>
                  <span className="text-xl font-black">12.4k</span>
                </div>
                
                <button className="h-[68px] flex items-center gap-2 bg-[#3b82f6] hover:bg-[#2563eb] text-white px-6 rounded-lg text-sm font-bold transition-colors">
                  <Plus size={16} /> Add Integration
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
              {integrations.map(integration => (
                <IntegrationCard key={integration.id} integration={integration} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
