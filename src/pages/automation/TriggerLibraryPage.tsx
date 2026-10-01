import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import AutomationNav from '../../components/automation/AutomationNav';
import TriggerCard from '../../components/automation/TriggerCard';
import { Zap } from 'lucide-react';

export default function TriggerLibraryPage() {
  const { org: MOCK_ORG } = useAppData();

  const triggers = [
    { name: 'Meeting Ends', category: 'Meetings' },
    { name: 'Transcript Ready', category: 'Meetings' },
    { name: 'Requirement Changed', category: 'Requirements' },
    { name: 'Decision Approved', category: 'Decisions' },
    { name: 'Risk Detected', category: 'Risks' },
    { name: 'Health Drops Below Threshold', category: 'Project Health' },
    { name: 'Sprint Starts', category: 'Agile' },
    { name: 'Sprint Ends', category: 'Agile' },
    { name: 'Pull Request Opened', category: 'Development' },
    { name: 'Deployment Failed', category: 'DevOps' },
    { name: 'Client Feedback Received', category: 'Communications' },
    { name: 'Document Approved', category: 'Documents' },
  ];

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
                <Zap size={24} className="text-purple-500" /> Trigger Library
              </h1>
              <p className="text-sm text-gray-400 mt-2">System events that can automatically initiate your workflows.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {triggers.map(t => (
                <TriggerCard key={t.name} name={t.name} category={t.category} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
