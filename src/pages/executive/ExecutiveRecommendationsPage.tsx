// ── Executive Recommendations Page ──────────────────────────────────────────
import { useEffect, useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import ExecutiveTopNav from '../../components/executive/ExecutiveTopNav';
import RecommendationCard from '../../components/executive/RecommendationCard';
import { getExecutiveRecommendations } from '../../api/executive';
import type { ExecutiveRecommendation } from '../../types/executive';

export default function ExecutiveRecommendationsPage() {
  const { org: MOCK_ORG } = useAppData();

  const [recommendations, setRecommendations] = useState<ExecutiveRecommendation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getExecutiveRecommendations().then((r) => {
      setRecommendations(r);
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
            <h1 className="text-2xl font-black">Executive Recommendations</h1>
            <p className="text-xs mt-1 text-gray-400">AI-prioritized strategic actions to optimize portfolio health.</p>
          </div>

          {loading ? (
            <div className="text-xs text-gray-500">Loading recommendations...</div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {recommendations.map(r => (
                <RecommendationCard key={r.id} recommendation={r} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
