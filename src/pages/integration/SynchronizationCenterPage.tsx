import { useEffect, useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import IntegrationNav from '../../components/integration/IntegrationNav';
import SyncTimeline from '../../components/integration/SyncTimeline';
import { getSyncJobs } from '../../api/integration';
import type { SyncJob } from '../../types/integration';
import { Activity } from 'lucide-react';

export default function SynchronizationCenterPage() {
  const { org: MOCK_ORG } = useAppData();

  const [jobs, setJobs] = useState<SyncJob[]>([]);

  useEffect(() => {
    getSyncJobs().then(setJobs);
  }, []);

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <IntegrationNav />
          
          <div className="p-6 max-w-[1200px] mx-auto w-full">
            <div className="mb-8">
              <h1 className="text-2xl font-black flex items-center gap-2">
                <Activity size={24} className="text-[#3b82f6]" /> Synchronization Center
              </h1>
              <p className="text-sm text-gray-400 mt-2">Live timeline of all inbound and outbound data synchronization events.</p>
            </div>

            <div className="bg-[#111] border border-white/10 rounded-xl p-8">
              <SyncTimeline jobs={jobs} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
