import { useEffect, useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import AgentNav from '../../components/agents/AgentNav';
import ActivityTimeline from '../../components/agents/ActivityTimeline';
import { getAgentActivities } from '../../api/agents';
import type { AgentActivity } from '../../types/agents';
import { Clock } from 'lucide-react';

export default function AgentActivityTimelinePage() {
  const { org: MOCK_ORG } = useAppData();

  const [activities, setActivities] = useState<AgentActivity[]>([]);

  useEffect(() => {
    getAgentActivities().then(setActivities);
  }, []);

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <AgentNav />
          
          <div className="p-6 max-w-[1200px] mx-auto w-full">
            <div className="mb-8">
              <h1 className="text-2xl font-black flex items-center gap-2">
                <Clock size={24} className="text-[#3b82f6]" /> Agent Activity Timeline
              </h1>
              <p className="text-sm text-gray-400 mt-2">Chronological feed of all actions performed by your AI workforce.</p>
            </div>

            <div className="bg-[#111] border border-white/10 rounded-xl p-8">
              <ActivityTimeline activities={activities} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
