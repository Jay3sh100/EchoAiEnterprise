// ── Collaboration Page ────────────────────────────────────────────────────────
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import CopilotNav from '../../components/copilot/CopilotNav';
import { Users, Share2, MessageCircle } from 'lucide-react';

export default function CollaborationPage() {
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
              <Users size={24} className="text-[#06b6d4]" /> AI Collaboration
            </h1>
            <p className="text-sm text-gray-400 mt-2">Convert AI insights into shared team tasks and documents.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-6 rounded-xl border border-white/10 bg-[#111] hover:bg-white/5 transition-colors cursor-pointer text-center">
              <Share2 size={24} className="mx-auto text-[#06b6d4] mb-3" />
              <h3 className="font-bold text-sm mb-1">Share Conversation</h3>
              <p className="text-xs text-gray-500">Send a read-only link to the team.</p>
            </div>
            <div className="p-6 rounded-xl border border-white/10 bg-[#111] hover:bg-white/5 transition-colors cursor-pointer text-center">
              <MessageCircle size={24} className="mx-auto text-[#06b6d4] mb-3" />
              <h3 className="font-bold text-sm mb-1">Mention Team Members</h3>
              <p className="text-xs text-gray-500">Tag a member to review an AI response.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
