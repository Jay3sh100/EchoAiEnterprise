import { RefreshCw, Settings, Trash2, Link, Unlink, ServerCrash } from 'lucide-react';
import type { Integration } from '../../types/integration';

interface IntegrationCardProps {
  integration: Integration;
}

export default function IntegrationCard({ integration }: IntegrationCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Connected': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'Failed': return 'text-red-400 bg-red-400/10 border-red-400/20';
      case 'Pending': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'Disconnected': return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    }
  };

  return (
    <div className="bg-[#111] border border-white/10 rounded-xl p-5 hover:border-white/20 transition-colors group relative flex flex-col">
      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400" title="Sync Now"><RefreshCw size={14} /></button>
        <button className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400" title="Configure"><Settings size={14} /></button>
        <button className="p-1.5 rounded bg-white/5 hover:bg-red-500/20 text-red-400" title="Disconnect"><Unlink size={14} /></button>
      </div>

      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-xl bg-white/5 p-2 flex items-center justify-center border border-white/10">
          {integration.logo ? (
            <img src={integration.logo} alt={integration.platform} className="w-full h-full object-contain" />
          ) : (
            <Link size={24} className="text-gray-400" />
          )}
        </div>
        <div>
          <h3 className="font-bold text-white mb-1 text-base">{integration.platform}</h3>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${getStatusColor(integration.status)}`}>
            {integration.status}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Health</p>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full ${integration.health > 80 ? 'bg-green-500' : integration.health > 40 ? 'bg-yellow-500' : 'bg-red-500'}`}
                style={{ width: `${integration.health}%` }}
              />
            </div>
            <span className="text-xs font-bold text-white">{integration.health}%</span>
          </div>
        </div>
        <div>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Last Sync</p>
          <p className="text-xs font-bold text-gray-300">{integration.lastSync || 'Never'}</p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 mt-auto border-t border-white/10 text-[10px] text-gray-500 font-bold">
        <span>Owner: {integration.owner}</span>
        <span>{integration.syncFrequency}</span>
      </div>

      {integration.status === 'Failed' && (
        <div className="mt-4 p-2 rounded-lg bg-red-500/10 border border-red-500/20 flex items-start gap-2 text-red-400">
          <ServerCrash size={14} className="mt-0.5 shrink-0" />
          <p className="text-[10px] leading-relaxed font-medium">Connection failed. Check API tokens or IP whitelisting.</p>
        </div>
      )}
    </div>
  );
}
