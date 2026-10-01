// ── Forecast Center Page ──────────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import ExecutiveTopNav from '../../components/executive/ExecutiveTopNav';
import ForecastCard from '../../components/executive/ForecastCard';
import { getForecasts } from '../../api/executive';
import type { ForecastPrediction } from '../../types/executive';

export default function ForecastCenterPage() {
  const { org: MOCK_ORG } = useAppData();

  const [forecasts, setForecasts] = useState<ForecastPrediction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getForecasts().then((f) => {
      setForecasts(f);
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
            <h1 className="text-2xl font-black">Forecast Center</h1>
            <p className="text-xs mt-1 text-gray-400">Predictive intelligence for portfolio risks, bottlenecks, and delays.</p>
          </div>

          {loading ? (
            <div className="text-xs text-gray-500">Calculating forecasts...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {forecasts.map(f => (
                <ForecastCard key={f.id} forecast={f} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
