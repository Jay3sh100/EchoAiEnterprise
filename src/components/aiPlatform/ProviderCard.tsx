import { useState } from 'react';
import { Link, ServerCrash, Settings, Activity, PowerOff, Key, Check } from 'lucide-react';
import type { AIProvider } from '../../types/aiPlatform';
import { ValidationEngine } from '../../services/ai/ValidationEngine';

interface ProviderCardProps {
  provider: AIProvider;
}

export default function ProviderCard({ provider: initialProvider }: ProviderCardProps) {
  const [provider, setProvider] = useState(initialProvider);
  const [isConfiguring, setIsConfiguring] = useState(false);
  const [apiKey, setApiKey] = useState('');

  const isConnected = provider.status === 'Connected';
  const hasError = provider.status === 'Error';

  const handleSaveConfig = () => {
    if (apiKey.trim()) {
      setProvider(prev => ({ ...prev, isConfigured: true, status: 'Connected', keyStatus: 'Valid' }));
      ValidationEngine.setMockConfig({ hasProvidersConfigured: true, hasApiKeys: true, isProviderHealthy: true });
      setIsConfiguring(false);
    }
  };

  const handleDisconnect = () => {
    setProvider(prev => ({ ...prev, isConfigured: false, status: 'Disconnected', keyStatus: 'Missing' }));
    ValidationEngine.setMockConfig({ hasProvidersConfigured: false, hasApiKeys: false });
  };

  return (
    <div className={`bg-[#111] border ${isConnected ? 'border-green-500/20' : hasError ? 'border-red-500/30' : 'border-white/10'} rounded-xl p-5 hover:border-white/20 transition-colors group relative flex flex-col`}>
      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400" title="Test Connection"><Activity size={14} /></button>
        <button className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400" title="Configure" onClick={() => setIsConfiguring(!isConfiguring)}><Settings size={14} /></button>
        {provider.isConfigured && (
          <button className="p-1.5 rounded bg-white/5 hover:bg-red-500/20 text-red-400" title="Disable" onClick={handleDisconnect}><PowerOff size={14} /></button>
        )}
      </div>

      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-xl bg-white/5 p-2 flex items-center justify-center border border-white/10">
          {provider.logo ? (
            <img src={provider.logo} alt={provider.name} className="w-full h-full object-contain" />
          ) : (
            <Link size={24} className="text-gray-400" />
          )}
        </div>
        <div>
          <h3 className="font-bold text-white mb-1 text-base">{provider.name}</h3>
          <div className="flex items-center gap-2">
            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${
              isConnected ? 'text-green-400 bg-green-400/10 border-green-400/20' : 
              hasError ? 'text-red-400 bg-red-400/10 border-red-400/20' : 
              'text-gray-400 bg-gray-400/10 border-gray-400/20'
            }`}>
              {provider.status}
            </span>
            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${
              provider.keyStatus === 'Valid' ? 'text-green-400 border-green-400/20' : 
              'text-orange-400 border-orange-400/20'
            }`}>
              Key: {provider.keyStatus}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4 text-xs font-bold">
        <div>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Models</p>
          <p className="text-white">{provider.modelsAvailable} Active</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Latency</p>
          <p className={provider.latencyMs > 500 ? 'text-yellow-400' : 'text-green-400'}>{provider.latencyMs}ms</p>
        </div>
      </div>

      <div className="pt-4 mt-auto border-t border-white/10 text-[10px] text-gray-500 font-bold flex justify-between">
        <span>Last Check: {provider.lastHealthCheck}</span>
        {hasError && <span className="text-red-400 flex items-center gap-1"><ServerCrash size={12} /> {provider.errorRate}% Errors</span>}
      </div>

      {isConfiguring ? (
        <div className="mt-4 pt-4 border-t border-white/10">
          <label className="text-[10px] text-gray-400 uppercase tracking-wider mb-2 block">API Key Configuration</label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Key size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500" />
              <input 
                type="password" 
                placeholder="sk-..." 
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="w-full bg-black border border-white/10 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white focus:outline-none focus:border-purple-500"
              />
            </div>
            <button 
              onClick={handleSaveConfig}
              className="bg-purple-600 hover:bg-purple-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1"
            >
              <Check size={12} /> Save
            </button>
          </div>
        </div>
      ) : !provider.isConfigured && (
        <button 
          onClick={() => setIsConfiguring(true)}
          className="mt-4 w-full py-2 bg-[#3b82f6]/10 text-[#3b82f6] hover:bg-[#3b82f6]/20 border border-[#3b82f6]/30 rounded-lg text-xs font-bold transition-colors"
        >
          Connect Provider
        </button>
      )}
    </div>
  );
}
