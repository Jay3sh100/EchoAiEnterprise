import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import AutomationNav from '../../components/automation/AutomationNav';
import ApprovalBuilder from '../../components/automation/ApprovalBuilder';
import { UserCheck } from 'lucide-react';

export default function ApprovalWorkflowsPage() {
  const { org: MOCK_ORG } = useAppData();

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <AutomationNav />
          
          <div className="p-6 max-w-[1200px] mx-auto w-full">
            <div className="mb-8">
              <h1 className="text-2xl font-black flex items-center gap-2">
                <UserCheck size={24} className="text-green-500" /> Approval Workflows
              </h1>
              <p className="text-sm text-gray-400 mt-2">Design multi-step human-in-the-loop approval chains.</p>
            </div>

            <ApprovalBuilder />
          </div>
        </div>
      </div>
    </div>
  );
}
