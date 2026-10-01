import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import AutomationNav from '../../components/automation/AutomationNav';
import AnalyticsDashboard from '../../components/automation/AnalyticsDashboard';
import { BarChart3 } from 'lucide-react';

export default function WorkflowAnalyticsPage() {
  const { org: MOCK_ORG } = useAppData();

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <AutomationNav />
          
          <div className="p-6 max-w-[1400px] mx-auto w-full">
            <div className="mb-8">
              <h1 className="text-2xl font-black flex items-center gap-2">
                <BarChart3 size={24} className="text-[#3b82f6]" /> Workflow Analytics
              </h1>
              <p className="text-sm text-gray-400 mt-2">Insights into automation performance, reliability, and time saved.</p>
            </div>

            <AnalyticsDashboard />
          </div>
        </div>
      </div>
    </div>
  );
}
