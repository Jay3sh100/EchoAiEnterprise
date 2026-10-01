// ── Copilot Memory Page ───────────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import CopilotNav from '../../components/copilot/CopilotNav';
import { HardDrive, Bookmark } from 'lucide-react';
import { getCopilotMemory } from '../../api/copilot';
import type { CopilotMemory } from '../../types/copilot';

export default function CopilotMemoryPage() {
  const { org: MOCK_ORG } = useAppData();

  const [memory, setMemory] = useState<CopilotMemory | null>(null);

  useEffect(() => {
    getCopilotMemory().then(setMemory);
  }, []);

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        <CopilotNav />
        
        <div className="flex-1 overflow-y-auto p-6 max-w-[1200px] mx-auto w-full custom-scrollbar">
          <div className="mb-8">
            <h1 className="text-2xl font-black flex items-center gap-2">
              <HardDrive size={24} className="text-[#eab308]" /> Copilot Memory
            </h1>
            <p className="text-sm text-gray-400 mt-2">Manage the AI's contextual memory, saved preferences, and pinned items.</p>
          </div>

          {memory && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl border border-white/10 bg-[#111]">
                <h3 className="font-bold flex items-center gap-2 mb-4 text-sm"><Bookmark size={16} /> Recent Knowledge</h3>
                <ul className="space-y-2">
                  {memory.recentKnowledge.map((k, i) => (
                    <li key={i} className="text-xs p-2 rounded bg-white/5">{k}</li>
                  ))}
                </ul>
              </div>
              <div className="p-6 rounded-xl border border-white/10 bg-[#111]">
                <h3 className="font-bold flex items-center gap-2 mb-4 text-sm"><Bookmark size={16} /> Preferred Formats</h3>
                <ul className="space-y-2">
                  {memory.preferredFormats.map((k, i) => (
                    <li key={i} className="text-xs p-2 rounded bg-white/5">{k}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
