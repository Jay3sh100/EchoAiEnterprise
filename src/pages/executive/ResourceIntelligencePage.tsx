// ── Resource Intelligence Page ────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import ExecutiveTopNav from '../../components/executive/ExecutiveTopNav';
import ResourceCapacityChart from '../../components/executive/ResourceCapacityChart';
import { getResourceIntelligence } from '../../api/executive';
import type { ResourceCapacity } from '../../types/executive';

export default function ResourceIntelligencePage() {
  const { org: MOCK_ORG } = useAppData();

  const [resources, setResources] = useState<ResourceCapacity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getResourceIntelligence().then((r) => {
      setResources(r);
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        <ExecutiveTopNav />
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6 max-w-[1600px] mx-auto w-full custom-scrollbar">
          <div>
            <h1 className="text-2xl font-black">Resource Intelligence</h1>
            <p className="text-xs mt-1 text-gray-400">Team capacity, burnout indicators, and cross-project utilization.</p>
          </div>

          {loading ? (
            <div className="text-xs text-gray-500">Loading resources...</div>
          ) : (
            <div className="max-w-4xl space-y-6">
              <ResourceCapacityChart resources={resources} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
