// ── Command Palette Page ──────────────────────────────────────────────────────
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import CopilotNav from '../../components/copilot/CopilotNav';
import CommandPalette from '../../components/copilot/CommandPalette';

export default function CommandPalettePage() {
  const { org: MOCK_ORG } = useAppData();

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        <CopilotNav />
        
        <div className="flex-1 overflow-y-auto p-6 max-w-[1200px] mx-auto w-full custom-scrollbar">
          <div className="mb-8">
            <h1 className="text-2xl font-black">AI Command Palette</h1>
            <p className="text-sm text-gray-400 mt-2">Directory of all supported slash commands for quick navigation.</p>
          </div>

          <div className="max-w-3xl">
            <CommandPalette />
          </div>
        </div>
      </div>
    </div>
  );
}
