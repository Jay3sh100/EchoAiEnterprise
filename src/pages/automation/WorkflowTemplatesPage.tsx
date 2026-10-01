import { useEffect, useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import AutomationNav from '../../components/automation/AutomationNav';
import MarketplaceCard from '../../components/automation/MarketplaceCard';
import { getWorkflowTemplates } from '../../api/automation';
import type { WorkflowTemplate } from '../../types/automation';
import { FileCode2 } from 'lucide-react';

export default function WorkflowTemplatesPage() {
  const { org: MOCK_ORG } = useAppData();

  const [templates, setTemplates] = useState<WorkflowTemplate[]>([]);

  useEffect(() => {
    getWorkflowTemplates().then(setTemplates);
  }, []);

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
                <FileCode2 size={24} className="text-[#3b82f6]" /> Workflow Templates
              </h1>
              <p className="text-sm text-gray-400 mt-2">Start quickly with pre-built automation templates across different categories.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {templates.map(t => (
                <MarketplaceCard key={t.id} template={t} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
