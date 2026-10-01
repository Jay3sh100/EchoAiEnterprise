import { useEffect, useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import IntegrationNav from '../../components/integration/IntegrationNav';
import LogViewer from '../../components/integration/LogViewer';
import { getIntegrationLogs } from '../../api/integration';
import type { IntegrationLog } from '../../types/integration';
import { TerminalSquare } from 'lucide-react';

export default function IntegrationLogsPage() {
  const { org: MOCK_ORG } = useAppData();

  const [logs, setLogs] = useState<IntegrationLog[]>([]);

  useEffect(() => {
    getIntegrationLogs().then(setLogs);
  }, []);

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
                <TerminalSquare size={24} className="text-yellow-500" /> Integration Logs
              </h1>
              <p className="text-sm text-gray-400 mt-2">Searchable audit trail of all API requests and responses.</p>
            </div>

            <LogViewer logs={logs} />
          </div>
        </div>
      </div>
    </div>
  );
}
