import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import IntegrationNav from '../../components/integration/IntegrationNav';
import HealthWidgets from '../../components/integration/HealthWidgets';
import { ShieldCheck } from 'lucide-react';

export default function HealthMonitorPage() {
  const { org: MOCK_ORG } = useAppData();

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <IntegrationNav />
          
          <div className="p-6 max-w-[1400px] mx-auto w-full">
            <div className="mb-8">
              <h1 className="text-2xl font-black flex items-center gap-2">
                <ShieldCheck size={24} className="text-cyan-500" /> Health Monitor
              </h1>
              <p className="text-sm text-gray-400 mt-2">Monitor API availability, sync latency, and webhook success rates.</p>
            </div>

            <HealthWidgets />

            {/* Mock Chart Area */}
            <div className="mt-6 bg-[#111] border border-white/10 rounded-xl p-6 h-[400px] flex flex-col items-center justify-center text-gray-500">
              <p className="font-bold text-sm">System Health Trends (Last 7 Days)</p>
              <p className="text-xs mt-2">Chart placeholder (Recharts/Chart.js would render here)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
