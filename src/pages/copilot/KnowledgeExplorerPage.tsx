// ── Knowledge Explorer Page ───────────────────────────────────────────────────
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import CopilotNav from '../../components/copilot/CopilotNav';
import { Search, Database } from 'lucide-react';

export default function KnowledgeExplorerPage() {
  const { org: MOCK_ORG } = useAppData();

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        <CopilotNav />
        
        <div className="flex-1 overflow-y-auto p-6 max-w-[1200px] mx-auto w-full custom-scrollbar flex flex-col items-center justify-center text-center">
          <Database size={48} className="text-[#3b82f6] mb-6" />
          <h1 className="text-3xl font-black mb-2">Knowledge Explorer</h1>
          <p className="text-sm text-gray-400 mb-8 max-w-lg">
            Search across every meeting, requirement, and decision in the project intelligence graph.
          </p>

          <div className="w-full max-w-2xl relative">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="text" 
              placeholder="e.g., 'Show every meeting discussing payments'" 
              className="w-full bg-[#111] border border-white/20 rounded-2xl pl-12 pr-6 py-4 text-sm text-white outline-none focus:border-[#3b82f6] transition-colors"
            />
          </div>
          
          <div className="flex flex-wrap gap-2 justify-center mt-6">
            {['Explain Requirement R-102', 'Find duplicate requirements', 'List client requests', 'Who approved D-44?'].map((q, i) => (
              <button key={i} className="px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-xs text-gray-300 transition-colors">
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
