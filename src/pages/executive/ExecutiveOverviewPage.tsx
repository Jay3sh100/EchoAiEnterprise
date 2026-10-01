// ── Executive Overview Page ───────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { Globe, Download, RefreshCw } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import ExecutiveTopNav from '../../components/executive/ExecutiveTopNav';
import ExecutiveKPICards from '../../components/executive/ExecutiveKPICards';
import AlertPanel from '../../components/executive/AlertPanel';
import PortfolioProjectCard from '../../components/executive/PortfolioProjectCard';
import { getExecutiveKPIs, getAIAlerts, getPortfolioProjects } from '../../api/executive';
import type { ExecutiveKPIs, AIAlert, PortfolioProject } from '../../types/executive';

export default function ExecutiveOverviewPage() {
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
      setProjects(p.slice(0, 4)); // Show top 4 on overview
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
          
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black flex items-center gap-2">
                Good Morning, Executive <Globe size={22} color="#3b82f6" />
              </h1>
              <p className="text-xs mt-1 text-gray-400">
                Organization Health • {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-semibold bg-[#3b82f620] text-[#3b82f6] border border-[#3b82f630]">
                <RefreshCw size={13} /> Refresh Intelligence
              </button>
              <button className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-semibold bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10">
                <Download size={13} /> Export Executive Report
              </button>
            </div>
          </div>

          {loading || !kpis ? (
            <div className="flex items-center justify-center h-64">
              <RefreshCw size={24} className="animate-spin text-gray-500" />
            </div>
          ) : (
            <>
              {/* KPIs */}
              <ExecutiveKPICards kpis={kpis} />

              {/* Split Content */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Left: Top Projects */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold">Priority Projects</h2>
                    <button className="text-[10px] text-[#3b82f6] font-bold hover:underline">View All Projects</button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {projects.map(p => (
                      <PortfolioProjectCard key={p.id} project={p} />
                    ))}
                  </div>
                </div>

                {/* Right: Alerts */}
                <div className="h-full">
                  <AlertPanel alerts={alerts} />
                </div>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}
