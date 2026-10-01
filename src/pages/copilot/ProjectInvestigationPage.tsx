// ── Project Investigation Page ────────────────────────────────────────────────
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import CopilotNav from '../../components/copilot/CopilotNav';
import { ShieldAlert, ArrowRight } from 'lucide-react';

export default function ProjectInvestigationPage() {
  const { org: MOCK_ORG } = useAppData();

  const problems = [
    'Why is the release delayed?',
    'Why are developers blocked?',
    'Why are requirements unstable?',
    'Why are approvals pending?'
  ];

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        <CopilotNav />
        
        <div className="flex-1 overflow-y-auto p-6 max-w-[1200px] mx-auto w-full custom-scrollbar">
          <div className="mb-8">
            <h1 className="text-2xl font-black flex items-center gap-2">
              <ShieldAlert size={24} className="text-[#ef4444]" /> Deep Investigation
            </h1>
            <p className="text-sm text-gray-400 mt-2">
              Let the AI determine the root cause of systemic project issues.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {problems.map((p, i) => (
              <div key={i} className="p-6 rounded-xl border border-white/10 bg-[#111] hover:bg-white/5 cursor-pointer transition-colors group">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#3b82f6] transition-colors">{p}</h3>
                <p className="text-xs text-gray-500 mb-4">Investigate root causes, timeline of events, and involved personnel.</p>
                <div className="flex items-center gap-1 text-[10px] font-bold text-[#3b82f6]">
                  Start Investigation <ArrowRight size={12} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
