import { useState, useEffect } from 'react';
import type { AICapability } from '../../types/aiPlatform';
import { X, Check, ServerCrash, Settings2, SlidersHorizontal, ShieldAlert, Cpu } from 'lucide-react';

interface CapabilityConfigModalProps {
  capability: AICapability;
  onClose: () => void;
  onSave: (updatedCapability: AICapability) => void;
}

export default function CapabilityConfigModal({ capability, onClose, onSave }: CapabilityConfigModalProps) {
  const [config, setConfig] = useState<AICapability>({ ...capability });

  useEffect(() => {
    setConfig({ ...capability });
  }, [capability]);

  const providers = [
    { id: 'prov_gemini', name: 'Google Gemini' },
    { id: 'prov_openai', name: 'OpenAI' },
    { id: 'prov_claude', name: 'Anthropic Claude' },
    { id: 'prov_ollama', name: 'Ollama (Local)' },
  ];

  const modelsByProvider: Record<string, { id: string, name: string }[]> = {
    'prov_gemini': [
      { id: 'mod_gemini_15_pro', name: 'Gemini 1.5 Pro' },
      { id: 'mod_gemini_15_flash', name: 'Gemini 1.5 Flash' }
    ],
    'prov_openai': [
      { id: 'mod_gpt4o', name: 'GPT-4o' },
      { id: 'mod_gpt35', name: 'GPT-3.5 Turbo' }
    ],
    'prov_claude': [
      { id: 'mod_claude_3_opus', name: 'Claude 3 Opus' },
      { id: 'mod_claude_3_sonnet', name: 'Claude 3 Sonnet' }
    ],
    'prov_ollama': [
      { id: 'mod_llama3', name: 'Llama 3' },
      { id: 'mod_mistral', name: 'Mistral' }
    ]
  };

  const handleProviderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const provId = e.target.value;
    setConfig({ 
      ...config, 
      mappedProviderId: provId || null, 
      mappedModelId: provId && modelsByProvider[provId] ? modelsByProvider[provId][0].id : null 
    });
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[#111] border border-white/10 rounded-2xl w-full max-w-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Settings2 className="text-blue-500" />
              Configure Capability: {config.name}
            </h2>
            <p className="text-sm text-gray-400 mt-1">{config.description}</p>
          </div>
          <button onClick={onClose} className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto custom-scrollbar flex flex-col gap-6 flex-1">
          {/* Main Toggle */}
          <div className="flex items-center justify-between bg-black/40 border border-white/5 p-4 rounded-xl">
            <div>
              <h3 className="font-bold text-white mb-1">Capability Status</h3>
              <p className="text-xs text-gray-400">Enable or disable this AI capability across the entire organization.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={config.isEnabled} onChange={(e) => setConfig({ ...config, isEnabled: e.target.checked })} />
              <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column: Routing */}
            <div className="space-y-4">
              <h3 className="font-bold text-white flex items-center gap-2 mb-3">
                <Cpu size={16} className="text-purple-400" /> Execution Routing
              </h3>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Primary Provider</label>
                  <select 
                    value={config.mappedProviderId || ''} 
                    onChange={handleProviderChange}
                    className="w-full bg-black border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="">-- Select Provider --</option>
                    {providers.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
                
                {config.mappedProviderId && (
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Primary Model</label>
                    <select 
                      value={config.mappedModelId || ''} 
                      onChange={(e) => setConfig({ ...config, mappedModelId: e.target.value })}
                      className="w-full bg-black border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                    >
                      {modelsByProvider[config.mappedProviderId]?.map(m => (
                        <option key={m.id} value={m.id}>{m.name}</option>
                      ))}
                    </select>
                  </div>
                )}
                
                <div className="pt-2 border-t border-white/5">
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Fallback Provider</label>
                  <select 
                    value={config.fallbackProviderId || ''} 
                    onChange={(e) => setConfig({ ...config, fallbackProviderId: e.target.value || null, fallbackModelId: e.target.value ? modelsByProvider[e.target.value]?.[0].id : null })}
                    className="w-full bg-black border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="">-- No Fallback --</option>
                    {providers.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* Right Column: Parameters */}
            <div className="space-y-4">
              <h3 className="font-bold text-white flex items-center gap-2 mb-3">
                <SlidersHorizontal size={16} className="text-green-400" /> Generation Parameters
              </h3>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 flex justify-between">
                    Temperature <span>{config.temperature}</span>
                  </label>
                  <input type="range" min="0" max="1" step="0.1" value={config.temperature} onChange={(e) => setConfig({ ...config, temperature: parseFloat(e.target.value) })} className="w-full accent-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 flex justify-between">
                    Top P <span>{config.topP}</span>
                  </label>
                  <input type="range" min="0.1" max="1" step="0.05" value={config.topP} onChange={(e) => setConfig({ ...config, topP: parseFloat(e.target.value) })} className="w-full accent-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Max Tokens</label>
                  <input type="number" value={config.maxTokens} onChange={(e) => setConfig({ ...config, maxTokens: parseInt(e.target.value) || 0 })} className="w-full bg-black border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Context Window</label>
                  <input type="number" value={config.contextWindow} onChange={(e) => setConfig({ ...config, contextWindow: parseInt(e.target.value) || 0 })} className="w-full bg-black border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-blue-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section: Reliability */}
          <div className="bg-black/40 border border-white/5 rounded-xl p-4">
             <h3 className="font-bold text-white flex items-center gap-2 mb-3">
                <ShieldAlert size={16} className="text-yellow-400" /> Reliability & Limits
             </h3>
             <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Max Retries</label>
                  <input type="number" value={config.retries} onChange={(e) => setConfig({ ...config, retries: parseInt(e.target.value) || 0 })} className="w-full bg-black border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Timeout (ms)</label>
                  <input type="number" value={config.timeoutMs} onChange={(e) => setConfig({ ...config, timeoutMs: parseInt(e.target.value) || 0 })} className="w-full bg-black border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-blue-500" />
                </div>
             </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/5 flex justify-end gap-3 bg-black/20">
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-sm font-bold text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
            Cancel
          </button>
          <button onClick={() => onSave(config)} className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-bold transition-colors flex items-center gap-2">
            <Check size={16} /> Save Configuration
          </button>
        </div>
      </div>
    </div>
  );
}
