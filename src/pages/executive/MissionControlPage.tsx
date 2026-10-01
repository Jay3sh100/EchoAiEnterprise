// ── Mission Control Page ──────────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { Network } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import ExecutiveTopNav from '../../components/executive/ExecutiveTopNav';
import MissionControlTicker from '../../components/executive/MissionControlTicker';
import ExecutiveKPICards from '../../components/executive/ExecutiveKPICards';
import AlertPanel from '../../components/executive/AlertPanel';
import OrganizationHeatmapWidget from '../../components/executive/OrganizationHeatmapWidget';
import PortfolioTimelineWidget from '../../components/executive/PortfolioTimelineWidget';
import { getExecutiveKPIs, getAIAlerts, getPortfolioProjects } from '../../api/executive';
import type { ExecutiveKPIs, AIAlert, PortfolioProject } from '../../types/executive';
import { AiFeatureWrapper } from '../../components/ui/AiFeatureWrapper';

export default function MissionControlPage() {
  const { org: MOCK_ORG } = useAppData();

  const [kpis, setKpis] = useState<ExecutiveKPIs | null>(null);
  const [alerts, setAlerts] = useState<AIAlert[]>([]);
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getExecutiveKPIs(),
      getAIAlerts(),
      getPortfolioProjects(),
    ]).then(([k, a, p]) => {
      setKpis(k);
      setAlerts(a);
      setProjects(p);
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen flex bg-[#050505] text-white">
      {/* Hide Sidebar for true full-screen wallboard feel, or keep collapsed. For consistency, keeping it but dark. */}
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        <ExecutiveTopNav />
        <MissionControlTicker />
        
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar flex flex-col">
          <AiFeatureWrapper features={['Executive Summary Generation', 'Strategic Risk Detection', 'AI Portfolio Analysis', 'Delivery Forecasting']}>
            {loading || !kpis ? (
              <div className="flex items-center justify-center flex-1 min-h-[60vh]">
                <Network size={32} className="animate-spin text-gray-700" />
              </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-4 gap-4 flex-1">
                {/* Left Col (Stats + Timeline) */}
                <div className="xl:col-span-3 flex flex-col gap-4">
                  <ExecutiveKPICards kpis={kpis} />
                  
                  <div className="flex-1 border border-white/10 rounded-xl bg-[#0a0a0a] p-4 flex flex-col">
                    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Portfolio Heatmap Matrix</h3>
                    <div className="flex-1 overflow-hidden">
                      <OrganizationHeatmapWidget projects={projects} />
                    </div>
                  </div>

                  <div className="h-64 border border-white/10 rounded-xl bg-[#0a0a0a] p-4 flex flex-col shrink-0">
                    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Delivery Timeline</h3>
                    <div className="flex-1 overflow-hidden">
                      <PortfolioTimelineWidget projects={projects} />
                    </div>
                  </div>
                </div>

                {/* Right Col (Alerts) */}
                <div className="h-full">
                  <AlertPanel alerts={alerts} />
                </div>
              </div>
            )}
          </AiFeatureWrapper>
        </div>
      </div>
    </div>
  );
}
