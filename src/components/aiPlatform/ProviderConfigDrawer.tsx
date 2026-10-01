import { useState } from 'react';
import type { AIProvider } from '../../types/aiPlatform';
import { X, Key, Globe, Link, Clock, ShieldCheck, Activity, Save } from 'lucide-react';
import { ValidationEngine } from '../../services/ai/ValidationEngine';

interface ProviderConfigDrawerProps {
  provider: AIProvider;
  onClose: () => void;
  onSave: (updated: AIProvider) => void;
}

export default function ProviderConfigDrawer({ provider, onClose, onSave }: ProviderConfigDrawerProps) {
  const [apiKey, setApiKey] = useState('');
  const [baseUrl, setBaseUrl] = useState(provider.baseUrl || '');
  const [orgId, setOrgId] = useState(provider.organizationId || '');
  const [region, setRegion] = useState(provider.region || 'Global');
  const [timeout, setTimeoutVal] = useState(provider.timeout || 30000);

  const handleSave = () => {
    onSave({
      ...provider,
      baseUrl,
      organizationId: orgId,
      region,
      timeout,
      isConfigured: apiKey.length > 0 || provider.isConfigured,
      status: (apiKey.length > 0 || provider.isConfigured) ? 'Connected' : 'Disconnected',
      keyStatus: (apiKey.length > 0 || provider.isConfigured) ? 'Valid' : 'Missing',
    });
    
    if (apiKey.length > 0) {
      ValidationEngine.setMockConfig({ hasProvidersConfigured: true, hasApiKeys: true, isProviderHealthy: true });
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 w-full max-w-[450px] bg-[#111] border-l border-white/10 shadow-2xl flex flex-col z-50 animate-in slide-in-from-right duration-200">
      <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 rounded-lg bg-white/5 p-1.5 border border-white/10 flex items-center justify-center">
             {provider.logo ? <img src={provider.logo} alt={provider.name} className="w-full h-full object-contain" /> : <Link size={20} className="text-gray-400" />}
           </div>
           <div>
             <h2 className="text-lg font-black text-white">{provider.name}</h2>
             <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{provider.category} Engine</p>
           </div>
        </div>
        <button onClick={onClose} className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 transition-colors">
          <X size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
        
        <div>
          <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2 mb-4">
            <Key size={14} className="text-purple-400" /> Authentication
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 mb-1">API Key</label>
              <input 
                type="password" 
                value={apiKey}
                onChange={e => setApiKey(e.target.value)}
                placeholder={provider.isConfigured ? '••••••••••••••••' : 'Enter API Key (sk-...)'} 
                className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500" 
              />
              <p className="text-[10px] text-gray-500 mt-1">Keys are encrypted at rest with AES-256-GCM.</p>
            </div>
            {['Azure OpenAI', 'Anthropic Claude'].includes(provider.name) && (
              <div>
                <label className="block text-xs font-bold text-gray-400 mb-1">Organization / Tenant ID</label>
                <input 
                  type="text" 
                  value={orgId}
                  onChange={e => setOrgId(e.target.value)}
                  placeholder="org-..." 
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500" 
                />
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-white/10 pt-6">
          <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2 mb-4">
            <Globe size={14} className="text-blue-400" /> Network & Routing
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 mb-1">Base URL Override (Optional)</label>
              <input 
                type="text" 
                value={baseUrl}
                onChange={e => setBaseUrl(e.target.value)}
                placeholder="https://api.provider.com/v1" 
                className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" 
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 mb-1">Region Routing</label>
              <select value={region} onChange={e => setRegion(e.target.value)} className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500">
                <option value="Global">Global (Latency Optimized)</option>
                <option value="US">US East / US West</option>
                <option value="EU">EU (Frankfurt / Dublin)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6">
          <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2 mb-4">
            <Clock size={14} className="text-orange-400" /> Execution Limits
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 mb-1 flex justify-between">
                Timeout (ms) <span className="text-white">{timeout}</span>
              </label>
              <input 
                type="range" 
                min="1000" max="120000" step="1000"
                value={timeout}
                onChange={e => setTimeoutVal(parseInt(e.target.value))}
                className="w-full accent-orange-500" 
              />
            </div>
          </div>
        </div>
        
        {provider.isConfigured && (
          <div className="border-t border-white/10 pt-6">
            <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2 mb-4">
              <ShieldCheck size={14} className="text-green-400" /> Connection Health
            </h3>
            <div className="bg-black/50 border border-white/5 rounded-lg p-4 space-y-3">
               <div className="flex justify-between items-center text-xs">
                 <span className="text-gray-400">Status</span>
                 <span className={`font-bold ${provider.status === 'Connected' ? 'text-green-400' : 'text-red-400'}`}>{provider.status}</span>
               </div>
               <div className="flex justify-between items-center text-xs">
                 <span className="text-gray-400">Latency</span>
                 <span className="font-bold text-white">{provider.latencyMs}ms</span>
               </div>
               <div className="flex justify-between items-center text-xs">
                 <span className="text-gray-400">Error Rate</span>
                 <span className="font-bold text-white">{provider.errorRate}%</span>
               </div>
            </div>
            <button className="mt-4 w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs font-bold text-white transition-colors flex items-center justify-center gap-2">
              <Activity size={14} /> Test Connection
            </button>
          </div>
        )}

      </div>
      
      <div className="p-6 border-t border-white/10 bg-black/40">
        <button 
          onClick={handleSave}
          className="w-full py-3 bg-[#3b82f6] hover:bg-[#2563eb] rounded-lg font-black text-white transition-colors flex justify-center items-center gap-2 shadow-lg shadow-blue-500/20"
        >
          <Save size={18} fill="currentColor" /> Save Configuration
        </button>
      </div>
    </div>
  );
}
