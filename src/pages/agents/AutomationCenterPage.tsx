import { useEffect, useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import AgentNav from '../../components/agents/AgentNav';
import AutomationBuilder from '../../components/agents/AutomationBuilder';
import { getAutomationRules } from '../../api/agents';
import type { AutomationRule } from '../../types/agents';
import { Zap, Plus } from 'lucide-react';

export default function AutomationCenterPage() {
  const { org: MOCK_ORG } = useAppData();

  const [rules, setRules] = useState<AutomationRule[]>([]);

  useEffect(() => {
    getAutomationRules().then(setRules);
  }, []);

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <AgentNav />
          
          <div className="p-6 max-w-[1200px] mx-auto w-full">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-2xl font-black flex items-center gap-2">
                  <Zap size={24} className="text-yellow-500" /> Automation Center
                </h1>
                <p className="text-sm text-gray-400 mt-2">Configure automated agent tasks and background jobs.</p>
              </div>
              <button className="flex items-center gap-2 bg-[#3b82f6] hover:bg-[#2563eb] text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                <Plus size={16} /> New Automation
              </button>
            </div>

            {rules.length > 0 && <AutomationBuilder rules={rules} />}
          </div>
        </div>
      </div>
    </div>
  );
}
