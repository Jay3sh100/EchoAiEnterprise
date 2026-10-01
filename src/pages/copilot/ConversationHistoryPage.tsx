// ── Conversation History Page ─────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import CopilotNav from '../../components/copilot/CopilotNav';
import { History, Search, Download, Trash } from 'lucide-react';
import { getConversationHistory } from '../../api/copilot';
import type { Conversation } from '../../types/copilot';

export default function ConversationHistoryPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId = 'prj_001' } = useParams();
  const [history, setHistory] = useState<Conversation[]>([]);

  useEffect(() => {
    getConversationHistory(projectId).then(setHistory);
  }, [projectId]);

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
                <History size={24} className="text-[#3b82f6]" /> Conversation History
              </h1>
              <p className="text-sm text-gray-400 mt-2">Manage, export, or delete past AI interactions.</p>
            </div>
            <div className="relative w-64">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input type="text" placeholder="Search transcripts..." className="w-full bg-[#111] border border-white/10 rounded-lg pl-9 pr-3 py-2 text-xs outline-none focus:border-[#3b82f6]" />
            </div>
          </div>

          <div className="bg-[#111] border border-white/10 rounded-xl overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-black/40 border-b border-white/10">
                <tr>
                  <th className="p-4 font-bold text-gray-400 uppercase text-[10px] tracking-widest">Conversation</th>
                  <th className="p-4 font-bold text-gray-400 uppercase text-[10px] tracking-widest">Last Updated</th>
                  <th className="p-4 font-bold text-gray-400 uppercase text-[10px] tracking-widest">Messages</th>
                  <th className="p-4 font-bold text-gray-400 uppercase text-[10px] tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {history.map(h => (
                  <tr key={h.id} className="hover:bg-white/[0.02]">
                    <td className="p-4 font-semibold">{h.title} {h.isPinned && <span className="ml-2 text-[9px] bg-white/10 px-1.5 py-0.5 rounded">PINNED</span>}</td>
                    <td className="p-4 text-gray-400 text-xs">{h.updatedAt}</td>
                    <td className="p-4 text-gray-400 text-xs">{h.messageCount} msgs</td>
                    <td className="p-4 flex items-center justify-end gap-2">
                      <button className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-300"><Download size={14} /></button>
                      <button className="p-1.5 rounded bg-white/5 hover:bg-red-500/20 text-red-400"><Trash size={14} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
