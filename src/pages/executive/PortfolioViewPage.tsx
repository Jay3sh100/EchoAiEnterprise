// ── Portfolio View Page ───────────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { Filter, Search } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import ExecutiveTopNav from '../../components/executive/ExecutiveTopNav';
import PortfolioProjectCard from '../../components/executive/PortfolioProjectCard';
import { getPortfolioProjects } from '../../api/executive';
import type { PortfolioProject } from '../../types/executive';
import HelpIcon from '../../components/help/HelpIcon';

export default function PortfolioViewPage() {
  const { org: MOCK_ORG } = useAppData();

  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  useEffect(() => {
    getPortfolioProjects().then((p) => {
      setProjects(p);
      setLoading(false);
    });
  }, []);

  const filtered = projects.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        <ExecutiveTopNav />
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6 max-w-[1600px] mx-auto w-full custom-scrollbar">
          
          {/* Header */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black flex items-center">
                Active Portfolio
                <HelpIcon topicId="active-portfolio" />
              </h1>
              <p className="text-xs mt-1 text-gray-400">Monitor all ongoing projects and deliverables.</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  type="text"
                  placeholder="Search projects..."
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 bg-[#111] border border-white/10 rounded-lg text-xs outline-none focus:border-[#3b82f6]"
                />
              </div>
              <button className="p-2 border border-white/10 rounded-lg bg-[#111] text-gray-400 hover:text-white">
                <Filter size={16} />
              </button>
            </div>
          </div>

          {loading ? (
            <div className="text-gray-500 text-xs">Loading portfolio...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map(p => (
                <PortfolioProjectCard key={p.id} project={p} />
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
