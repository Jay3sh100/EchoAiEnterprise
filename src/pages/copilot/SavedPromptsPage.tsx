// ── Saved Prompts Page ────────────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import CopilotNav from '../../components/copilot/CopilotNav';
import { Library, Plus } from 'lucide-react';
import { getSavedPrompts } from '../../api/copilot';
import type { PromptTemplate } from '../../types/copilot';

export default function SavedPromptsPage() {
  const { org: MOCK_ORG } = useAppData();

  const [prompts, setPrompts] = useState<PromptTemplate[]>([]);

  useEffect(() => {
    getSavedPrompts().then(setPrompts);
  }, []);

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        <CopilotNav />
        
        <div className="flex-1 overflow-y-auto p-6 max-w-[1200px] mx-auto w-full custom-scrollbar">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-black flex items-center gap-2">
                <Library size={24} className="text-[#8b5cf6]" /> Prompt Library
              </h1>
              <p className="text-sm text-gray-400 mt-2">Manage and share reusable AI prompts across the organization.</p>
            </div>
            <button className="flex items-center gap-2 bg-[#8b5cf6] hover:bg-[#7c3aed] text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors">
              <Plus size={16} /> New Prompt
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {prompts.map(p => (
              <div key={p.id} className="p-5 rounded-xl border border-white/10 bg-[#111] flex flex-col h-40">
                <div className="text-[10px] font-bold uppercase text-gray-500 mb-2">{p.category}</div>
                <h3 className="text-sm font-bold text-white mb-2">{p.title}</h3>
                <p className="text-xs text-gray-400 line-clamp-3">{p.prompt}</p>
                <div className="mt-auto pt-4 flex gap-2">
                  <button className="text-[10px] font-bold text-[#8b5cf6]">Edit</button>
                  <button className="text-[10px] font-bold text-gray-500">Run Copilot</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
