// ── AI Explainability Page ────────────────────────────────────────────────────
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import CopilotNav from '../../components/copilot/CopilotNav';
import { BrainCircuit, Settings2 } from 'lucide-react';

export default function AIExplainabilityPage() {
  const { org: MOCK_ORG } = useAppData();

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        <CopilotNav />
        
        <div className="flex-1 overflow-y-auto p-6 max-w-[1200px] mx-auto w-full custom-scrollbar">
          <div className="mb-8">
            <h1 className="text-2xl font-black flex items-center gap-2">
              <BrainCircuit size={24} className="text-[#22c55e]" /> AI Explainability & Settings
            </h1>
            <p className="text-sm text-gray-400 mt-2">Review how the AI weights evidence and configures its reasoning models.</p>
          </div>

          <div className="p-6 rounded-xl border border-white/10 bg-[#111] space-y-6">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4">
              <Settings2 size={18} className="text-gray-400" />
              <h3 className="font-bold">Confidence Thresholds</h3>
            </div>
            <div className="space-y-4 max-w-lg">
              <div>
                <label className="text-xs font-bold text-gray-400 mb-1 block">Minimum Evidence Confidence</label>
                <input type="range" min="0" max="100" defaultValue="85" className="w-full accent-[#22c55e]" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 mb-1 block">Strict Citation Mode</label>
                <div className="text-xs text-gray-500 mb-2">When enabled, AI will only answer if explicitly backed by PIE data (No general knowledge).</div>
                <button className="px-3 py-1.5 rounded bg-[#22c55e20] text-[#22c55e] border border-[#22c55e50] text-xs font-bold">Enabled</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
