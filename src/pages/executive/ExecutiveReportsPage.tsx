// ── Executive Reports Page ────────────────────────────────────────────────────
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import ExecutiveTopNav from '../../components/executive/ExecutiveTopNav';
import ExecutiveReportGenerator from '../../components/executive/ExecutiveReportGenerator';

export default function ExecutiveReportsPage() {
  const { org: MOCK_ORG } = useAppData();

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        <ExecutiveTopNav />
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6 max-w-[1600px] mx-auto w-full custom-scrollbar">
          <div>
            <h1 className="text-2xl font-black">Executive Reports</h1>
            <p className="text-xs mt-1 text-gray-400">Generate, download, and share portfolio health reports.</p>
          </div>

          <div className="max-w-4xl">
            <ExecutiveReportGenerator />
          </div>
        </div>
      </div>
    </div>
  );
}
