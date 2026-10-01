import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import IntegrationNav from '../../components/integration/IntegrationNav';
import MappingCanvas from '../../components/integration/MappingCanvas';
import { Workflow } from 'lucide-react';

export default function DataMappingStudioPage() {
  const { org: MOCK_ORG } = useAppData();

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
                <Workflow size={24} className="text-green-500" /> Data Mapping Studio
              </h1>
              <p className="text-sm text-gray-400 mt-2">Visually map external objects to Project Intelligence Engine (PIE) schemas.</p>
            </div>

            <MappingCanvas />
          </div>
        </div>
      </div>
    </div>
  );
}
