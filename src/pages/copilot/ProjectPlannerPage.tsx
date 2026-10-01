// ── Project Planner Page ──────────────────────────────────────────────────────
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import CopilotNav from '../../components/copilot/CopilotNav';
import { Calendar, FileText, Download } from 'lucide-react';

export default function ProjectPlannerPage() {
  const { org: MOCK_ORG } = useAppData();

  const artifacts = [
    'Generate Sprint Plan',
    'Create User Stories',
    'Generate Test Cases',
    'Prepare Client Demo Agenda',
    'Generate Weekly Report',
    'Create UAT Checklist',
    'Generate Release Notes'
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
              <Calendar size={24} className="text-[#a855f7]" /> AI Project Planner
            </h1>
            <p className="text-sm text-gray-400 mt-2">
              Generate foundational project artifacts instantly using live project intelligence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {artifacts.map((a, i) => (
              <div key={i} className="p-5 rounded-xl border border-white/10 bg-[#111] hover:border-white/30 cursor-pointer transition-colors flex flex-col justify-between h-32 group">
                <div className="flex items-center gap-2">
                  <FileText size={16} className="text-gray-400" />
                  <h3 className="text-sm font-bold text-white">{a}</h3>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold group-hover:text-white transition-colors self-end">
                  <Download size={14} /> Generate
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
