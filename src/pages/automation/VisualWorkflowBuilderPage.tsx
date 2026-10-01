import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import AutomationNav from '../../components/automation/AutomationNav';
import WorkflowCanvas from '../../components/automation/WorkflowCanvas';
import NodePalette from '../../components/automation/NodePalette';
import { PenTool, Save, Play } from 'lucide-react';

export default function VisualWorkflowBuilderPage() {
  const { org: MOCK_ORG } = useAppData();

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        <AutomationNav />
        
        <div className="flex-1 flex flex-col p-6 max-w-[1600px] mx-auto w-full overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div className="flex flex-wrap items-center gap-2 sm:gap-4">
              <h1 className="text-lg sm:text-xl font-black flex items-center gap-2">
                <PenTool size={20} className="text-[#3b82f6]" /> Visual Builder
              </h1>
              <div className="h-6 w-px bg-white/10 hidden sm:block" />
              <input 
                type="text" 
                defaultValue="Untitled Workflow" 
                className="bg-transparent border-none text-sm font-bold text-gray-300 focus:outline-none focus:text-white"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              <button className="flex-1 md:flex-none items-center justify-center flex gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold transition-colors text-white">
                <Play size={14} className="text-green-400" /> Test Run
              </button>
              <button className="flex-1 md:flex-none items-center justify-center flex gap-2 px-4 py-2 bg-[#3b82f6] hover:bg-[#2563eb] rounded-lg text-xs font-bold transition-colors text-white">
                <Save size={14} /> Save & Publish
              </button>
            </div>
          </div>

          <div className="flex-1 flex flex-col md:flex-row gap-4 min-h-0">
            <NodePalette />
            <WorkflowCanvas />
          </div>
        </div>
      </div>
    </div>
  );
}
