import type { MarketplaceApp } from '../../types/integration';
import { Download, Star, CheckCircle2 } from 'lucide-react';

interface MarketplaceCardProps {
  app: MarketplaceApp;
}

export default function MarketplaceCard({ app }: MarketplaceCardProps) {
  return (
    <div className="bg-[#111] border border-white/10 rounded-xl p-5 hover:border-[#3b82f6]/50 transition-colors flex flex-col relative group">
      {app.isInstalled && (
        <div className="absolute top-4 right-4 text-green-400 flex items-center gap-1 text-[10px] font-bold uppercase">
          <CheckCircle2 size={12} /> Installed
        </div>
      )}
      
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 text-2xl font-bold text-gray-400 group-hover:scale-110 transition-transform">
          {app.name.charAt(0)}
        </div>
        <div className="flex-1 mt-1">
          <h3 className="font-bold text-white text-sm">{app.name}</h3>
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">{app.category}</span>
        </div>
      </div>
      
      <p className="text-xs text-gray-400 line-clamp-2 flex-1 mb-6">{app.description}</p>
      
      <div className="flex items-center justify-between pt-4 border-t border-white/10">
        <div className="flex items-center gap-3 text-[10px] text-gray-400 font-bold">
          <span className="flex items-center gap-1"><Download size={12} /> {app.installs > 1000 ? `${(app.installs/1000).toFixed(1)}k` : app.installs}</span>
          <span className="flex items-center gap-1 text-yellow-500"><Star size={12} /> {app.rating}</span>
        </div>
        {!app.isInstalled && (
          <button className="text-xs font-bold text-[#3b82f6] hover:text-[#60a5fa] transition-colors">
            Install
          </button>
        )}
      </div>
    </div>
  );
}
