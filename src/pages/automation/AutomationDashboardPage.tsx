import { useEffect, useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import AutomationNav from '../../components/automation/AutomationNav';
import WorkflowCard from '../../components/automation/WorkflowCard';
import { getWorkflows } from '../../api/automation';
import type { Workflow } from '../../types/automation';
import { Workflow as WorkflowIcon, Zap, PlayCircle, Plus } from 'lucide-react';

export default function AutomationDashboardPage() {
  const { org: MOCK_ORG } = useAppData();

  const [workflows, setWorkflows] = useState<Workflow[]>([]);

  useEffect(() => {
    getWorkflows().then(setWorkflows);
  }, []);

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <AutomationNav />
          
          <div className="p-6 max-w-[1400px] mx-auto w-full">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              <div>
                <h1 className="text-2xl font-black flex items-center gap-2">
                  <WorkflowIcon size={28} className="text-[#3b82f6]" /> Workflow Automation
                </h1>
                <p className="text-sm text-gray-400 mt-2">Automate project operations with PIE-powered visual workflows.</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-[#111] border border-white/10 rounded-lg p-3 px-5 flex flex-col items-center">
                  <div className="flex items-center gap-2 text-xs text-gray-400 font-bold mb-1">
                    <Zap size={12} className="text-yellow-500" /> ACTIVE WORKFLOWS
                  </div>
                  <span className="text-xl font-black">{workflows.filter(w => w.status === 'Running').length}</span>
                </div>
                <div className="bg-[#111] border border-white/10 rounded-lg p-3 px-5 flex flex-col items-center">
                  <div className="flex items-center gap-2 text-xs text-gray-400 font-bold mb-1">
                    <PlayCircle size={12} className="text-[#3b82f6]" /> EXECUTIONS TODAY
                  </div>
                  <span className="text-xl font-black">2,410</span>
                </div>
                <button className="h-[68px] flex items-center gap-2 bg-[#3b82f6] hover:bg-[#2563eb] text-white px-6 rounded-lg text-sm font-bold transition-colors">
                  <Plus size={16} /> Create Workflow
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {workflows.map(wf => (
                <WorkflowCard key={wf.id} workflow={wf} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
