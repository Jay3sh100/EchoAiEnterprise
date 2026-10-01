import { useEffect, useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import IntegrationNav from '../../components/integration/IntegrationNav';
import MarketplaceCard from '../../components/integration/MarketplaceCard';
import { getMarketplaceApps } from '../../api/integration';
import type { MarketplaceApp } from '../../types/integration';
import { ShoppingBag, Search } from 'lucide-react';

export default function IntegrationMarketplacePage() {
  const { org: MOCK_ORG } = useAppData();

  const [apps, setApps] = useState<MarketplaceApp[]>([]);

  useEffect(() => {
    getMarketplaceApps().then(setApps);
  }, []);

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <IntegrationNav />
          
          <div className="p-6 max-w-[1400px] mx-auto w-full">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              <div>
                <h1 className="text-2xl font-black flex items-center gap-2">
                  <ShoppingBag size={24} className="text-pink-500" /> Integration Catalog
                </h1>
                <p className="text-sm text-gray-400 mt-2">Discover and install integrations for your enterprise tools.</p>
              </div>
              <div className="relative max-w-xs w-full">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search integrations..." 
                  className="w-full bg-[#111] border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-[#3b82f6] transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {apps.map(app => (
                <MarketplaceCard key={app.id} app={app} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
