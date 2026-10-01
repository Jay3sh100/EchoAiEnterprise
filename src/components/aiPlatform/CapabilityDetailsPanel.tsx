import { useState, useEffect } from 'react';
import type { AICapability, AIProvider, AIModel } from '../../types/aiPlatform';
import { getAiProviders, getAiModels } from '../../api/aiPlatform';
import { X, Cpu, GitMerge, TestTube, Save, Play, ShieldAlert, BarChart3, Activity } from 'lucide-react';

interface CapabilityDetailsPanelProps {
  capability: AICapability;
  onClose: () => void;
  onSave: (updated: AICapability) => void;
}

export default function CapabilityDetailsPanel({ capability, onClose, onSave }: CapabilityDetailsPanelProps) {
  const [activeTab, setActiveTab] = useState<'mapping' | 'fallback' | 'test' | 'analytics'>('mapping');
  
  const [mappedProviderId, setMappedProviderId] = useState(capability.mappedProviderId || '');
  const [mappedModelId, setMappedModelId] = useState(capability.mappedModelId || '');
  const [fallbackChain, setFallbackChain] = useState<string[]>(capability.fallbackChain || []);
  const [temperature, setTemperature] = useState(capability.temperature);
  const [maxTokens, setMaxTokens] = useState(capability.maxTokens);

  const [providers, setProviders] = useState<AIProvider[]>([]);
  const [models, setModels] = useState<AIModel[]>([]);
  
  const [testInput, setTestInput] = useState('');
  const [testOutput, setTestOutput] = useState('');
  const [isTesting, setIsTesting] = useState(false);

  useEffect(() => {
    getAiProviders().then(setProviders);
    getAiModels().then(setModels);
  }, []);

  const handleSave = () => {
    onSave({
      ...capability,
      mappedProviderId,
      mappedModelId,
      fallbackChain,
      temperature,
      maxTokens
    });
  };

  const handleTest = () => {
    setIsTesting(true);
    setTimeout(() => {
      setTestOutput(`Mock execution result from ${providers.find(p => p.id === mappedProviderId)?.name || 'Unknown Provider'} using ${models.find(m => m.id === mappedModelId)?.name || 'Unknown Model'}...\n\nProcessing completed in 450ms.`);
      setIsTesting(false);
    }, 800);
  };

  const availableModels = models.filter(m => m.providerId === mappedProviderId);

  return (
    <div className="fixed inset-y-0 right-0 w-full max-w-[600px] bg-[#111] border-l border-white/10 shadow-2xl flex flex-col z-50 animate-in slide-in-from-right duration-200">
      <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
        <div className="min-w-0 pr-4">
           <h2 className="text-lg sm:text-xl font-black text-white truncate">{capability.name}</h2>
           <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider truncate">{capability.category}</p>
        </div>
        <button onClick={onClose} className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 transition-colors shrink-0">
          <X size={18} />
        </button>
      </div>
      
      <div className="flex border-b border-white/10 px-2 sm:px-4 bg-black/20 overflow-x-auto custom-scrollbar whitespace-nowrap shrink-0">
        <button onClick={() => setActiveTab('mapping')} className={`px-4 py-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'mapping' ? 'border-[#3b82f6] text-[#3b82f6]' : 'border-transparent text-gray-400 hover:text-white'}`}>
          <Cpu size={14} /> Mapping
        </button>
        <button onClick={() => setActiveTab('fallback')} className={`px-4 py-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'fallback' ? 'border-orange-400 text-orange-400' : 'border-transparent text-gray-400 hover:text-white'}`}>
          <GitMerge size={14} /> Fallbacks
        </button>
        <button onClick={() => setActiveTab('test')} className={`px-4 py-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'test' ? 'border-green-400 text-green-400' : 'border-transparent text-gray-400 hover:text-white'}`}>
          <TestTube size={14} /> Sandbox
        </button>
        <button onClick={() => setActiveTab('analytics')} className={`px-4 py-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'analytics' ? 'border-purple-400 text-purple-400' : 'border-transparent text-gray-400 hover:text-white'}`}>
          <BarChart3 size={14} /> Analytics
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 custom-scrollbar bg-[#0a0a0a]">
        
        {activeTab === 'mapping' && (
          <div className="space-y-6">
             <div className="bg-[#111] border border-white/10 p-5 rounded-xl space-y-4">
                <h3 className="text-sm font-bold text-white mb-2">Primary Execution Engine</h3>
                
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-1">Provider</label>
                  <select 
                    value={mappedProviderId}
                    onChange={(e) => {
                       setMappedProviderId(e.target.value);
                       const newModels = models.filter(m => m.providerId === e.target.value);
                       setMappedModelId(newModels.length > 0 ? newModels[0].id : '');
                    }}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#3b82f6]"
                  >
                    <option value="">Select a Provider...</option>
                    {providers.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-1">Model Version</label>
                  <select 
                    value={mappedModelId}
                    onChange={(e) => setMappedModelId(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#3b82f6]"
                  >
                    {availableModels.map(m => (
                      <option key={m.id} value={m.id}>{m.name}</option>
                    ))}
                  </select>
                </div>
             </div>

             <div className="bg-[#111] border border-white/10 p-4 sm:p-5 rounded-xl space-y-4">
               <h3 className="text-sm font-bold text-white mb-2">Inference Parameters</h3>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-1 flex justify-between">
                      Temperature <span className="text-white">{temperature}</span>
                    </label>
                    <input type="range" min="0" max="2" step="0.1" value={temperature} onChange={e => setTemperature(parseFloat(e.target.value))} className="w-full" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-1">Max Tokens</label>
                    <input type="number" value={maxTokens} onChange={e => setMaxTokens(parseInt(e.target.value))} className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-[#3b82f6]" />
                  </div>
               </div>
             </div>
          </div>
        )}

        {activeTab === 'fallback' && (
          <div className="space-y-6">
            <div className="bg-orange-500/10 border border-orange-500/20 p-4 rounded-xl flex items-start gap-3">
              <ShieldAlert className="text-orange-400 shrink-0" size={20} />
              <p className="text-xs text-orange-200">If the Primary Execution Engine fails (e.g. rate limit, downtime), EchoAI will automatically fallback to the providers listed below in priority order.</p>
            </div>
            
            <div className="space-y-2">
               {fallbackChain.map((fpid, index) => (
                 <div key={index} className="flex items-center gap-3 bg-[#111] border border-white/10 p-3 rounded-lg">
                    <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold">{index + 1}</div>
                    <select 
                      value={fpid}
                      onChange={(e) => {
                        const newChain = [...fallbackChain];
                        newChain[index] = e.target.value;
                        setFallbackChain(newChain);
                      }}
                      className="flex-1 bg-black/50 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none"
                    >
                      {providers.map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                    <button 
                      onClick={() => setFallbackChain(fallbackChain.filter((_, i) => i !== index))}
                      className="p-2 hover:bg-red-500/20 rounded text-red-400"
                    >
                      <X size={14} />
                    </button>
                 </div>
               ))}
               <button 
                 onClick={() => setFallbackChain([...fallbackChain, providers[0]?.id || ''])}
                 className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs font-bold text-gray-300 border-dashed"
               >
                 + Add Fallback Provider
               </button>
            </div>
          </div>
        )}

        {activeTab === 'test' && (
          <div className="space-y-4 h-full flex flex-col">
             <div>
               <label className="block text-xs font-bold text-gray-400 mb-1">Simulated Input</label>
               <textarea 
                 value={testInput}
                 onChange={(e) => setTestInput(e.target.value)}
                 className="w-full h-32 bg-black/50 border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-green-500 custom-scrollbar resize-none"
                 placeholder="Enter test prompt or payload..."
               />
             </div>
             <button 
               onClick={handleTest}
               disabled={isTesting}
               className="w-full py-2 bg-green-500 hover:bg-green-400 text-black font-black rounded-lg transition-colors flex items-center justify-center gap-2"
             >
               {isTesting ? 'Executing...' : <><Play size={14} /> Execute Sandbox Test</>}
             </button>
             
             <div className="flex-1 mt-4 border border-white/10 rounded-lg bg-black/50 flex flex-col">
               <div className="bg-black/60 border-b border-white/10 px-3 py-2 flex justify-between items-center text-[10px] font-bold text-gray-400">
                 <span>Output</span>
                 {testOutput && <span>245 tokens • $0.0012 • 450ms</span>}
               </div>
               <div className="p-3 text-sm text-gray-300 font-mono whitespace-pre-wrap overflow-y-auto custom-scrollbar flex-1">
                 {testOutput || 'No execution yet.'}
               </div>
             </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-4">
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <div className="bg-[#111] border border-white/10 p-4 rounded-xl">
                 <h4 className="text-[10px] text-gray-400 uppercase tracking-wider font-bold mb-1">Success Rate</h4>
                 <div className="text-2xl font-black text-white">{capability.successRate}%</div>
               </div>
               <div className="bg-[#111] border border-white/10 p-4 rounded-xl">
                 <h4 className="text-[10px] text-gray-400 uppercase tracking-wider font-bold mb-1">Avg Latency</h4>
                 <div className="text-2xl font-black text-white">{capability.avgLatencyMs}ms</div>
               </div>
               <div className="bg-[#111] border border-white/10 p-4 rounded-xl sm:col-span-2">
                 <h4 className="text-[10px] text-gray-400 uppercase tracking-wider font-bold mb-1">Cost Per Run</h4>
                 <div className="text-2xl font-black text-white">${capability.avgCostPerRun}</div>
               </div>
             </div>
             
             <div className="mt-8 bg-black/40 border border-white/10 p-6 rounded-xl flex flex-col items-center justify-center text-center">
                <Activity size={32} className="text-purple-500 mb-3" />
                <p className="text-sm font-bold text-white mb-1">Extended Telemetry</p>
                <p className="text-xs text-gray-500 max-w-[200px]">Full historical trends available in the AI Telemetry Center.</p>
             </div>
          </div>
        )}

      </div>
      
      <div className="p-6 border-t border-white/10 bg-black/40">
        <button 
          onClick={handleSave}
          className="w-full py-3 bg-[#3b82f6] hover:bg-[#2563eb] rounded-lg font-black text-white transition-colors flex justify-center items-center gap-2 shadow-lg shadow-blue-500/20"
        >
          <Save size={18} fill="currentColor" /> Apply Mapping
        </button>
      </div>
    </div>
  );
}
