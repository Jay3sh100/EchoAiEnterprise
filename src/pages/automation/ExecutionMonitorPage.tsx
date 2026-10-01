import { useEffect, useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import AutomationNav from '../../components/automation/AutomationNav';
import ExecutionTimeline from '../../components/automation/ExecutionTimeline';
import { getWorkflowExecutions } from '../../api/automation';
import type { WorkflowExecution } from '../../types/automation';
import { Activity } from 'lucide-react';

export default function ExecutionMonitorPage() {
  const { org: MOCK_ORG } = useAppData();

  const [executions, setExecutions] = useState<WorkflowExecution[]>([]);

  useEffect(() => {
    getWorkflowExecutions().then(setExecutions);
  }, []);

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
                <Activity size={24} className="text-[#3b82f6]" /> Execution Monitor
              </h1>
              <p className="text-sm text-gray-400 mt-2">Real-time monitoring and historical logs for all workflow executions.</p>
            </div>

            <ExecutionTimeline executions={executions} />
          </div>
        </div>
      </div>
    </div>
  );
}
