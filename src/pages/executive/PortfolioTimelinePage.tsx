// ── Portfolio Timeline Page ───────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import ExecutiveTopNav from '../../components/executive/ExecutiveTopNav';
import PortfolioTimelineWidget from '../../components/executive/PortfolioTimelineWidget';
import { getPortfolioProjects } from '../../api/executive';
import type { PortfolioProject } from '../../types/executive';

export default function PortfolioTimelinePage() {
  const { org: MOCK_ORG } = useAppData();

  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPortfolioProjects().then((p) => {
      setProjects(p);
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
            <h1 className="text-2xl font-black">Portfolio Timeline</h1>
            <p className="text-xs mt-1 text-gray-400">High-level overview of project deliverables and milestones.</p>
          </div>

          {loading ? (
            <div className="text-xs text-gray-500">Loading timeline...</div>
          ) : (
            <div className="bg-[#111] border border-white/10 rounded-xl p-6">
              <PortfolioTimelineWidget projects={projects} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
