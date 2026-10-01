import { useState, useEffect } from 'react';
import type { AICapability } from '../../types/aiPlatform';
import { Settings, AlertCircle, CheckCircle2, SlidersHorizontal, ShieldAlert, Cpu } from 'lucide-react';
import CapabilityConfigModal from './CapabilityConfigModal';

interface CapabilityMapperProps {
  capabilities: AICapability[];
}

export default function CapabilityMapper({ capabilities: initialCapabilities }: CapabilityMapperProps) {
  const [capabilities, setCapabilities] = useState<AICapability[]>(initialCapabilities);
  const [editingCapability, setEditingCapability] = useState<AICapability | null>(null);

  useEffect(() => {
    setCapabilities(initialCapabilities);
  }, [initialCapabilities]);

  const handleSave = (updated: AICapability) => {
    setCapabilities(prev => prev.map(c => c.id === updated.id ? updated : c));
    setEditingCapability(null);
  };
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {capabilities.map(cap => (
        <div key={cap.id} className={`bg-[#111] border ${cap.isEnabled ? 'border-white/10' : 'border-red-500/30 opacity-70'} rounded-xl p-5 group flex flex-col h-full`}>
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold text-white">{cap.name}</h3>
                {!cap.isEnabled ? (
                  <AlertCircle size={14} className="text-red-400" />
                ) : !cap.mappedProviderId ? (
                  <AlertCircle size={14} className="text-yellow-400" />
                ) : (
                  <CheckCircle2 size={14} className="text-green-400" />
                )}
              </div>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">{cap.category}</span>
            </div>
            <button 
              onClick={() => setEditingCapability(cap)}
              className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 transition-colors"
            >
              <Settings size={14} />
            </button>
          </div>

          <p className="text-xs text-gray-400 mb-6 flex-1">{cap.description}</p>

          <div className="bg-black/40 border border-white/5 rounded-lg p-4 mb-4">
            <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Cpu size={12} /> Execution Strategy
            </h4>
            
            {cap.mappedProviderId ? (
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400">Primary</span>
                  <span className="font-bold text-white bg-white/5 px-2 py-1 rounded">
                    {cap.mappedProviderId.replace('prov_', '').toUpperCase()} - {cap.mappedModelId?.split('_').pop()?.toUpperCase()}
                  </span>
                </div>
                {cap.fallbackProviderId && (
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400 flex items-center gap-1"><ShieldAlert size={10}/> Fallback</span>
                    <span className="font-bold text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2 py-1 rounded">
                      {cap.fallbackProviderId.replace('prov_', '').toUpperCase()}
                    </span>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/5 text-[10px]">
                  <div className="flex justify-between text-gray-400">Temp <span className="font-mono text-white">{cap.temperature}</span></div>
                  <div className="flex justify-between text-gray-400">Tokens <span className="font-mono text-white">{cap.maxTokens}</span></div>
                </div>
              </div>
            ) : (
              <div className="text-center py-4 text-xs font-bold text-yellow-400">
                No Provider Mapped
              </div>
            )}
          </div>

          <button 
            onClick={() => setEditingCapability(cap)}
            className={`w-full py-2 rounded-lg text-xs font-bold transition-colors border ${
              !cap.isEnabled
                ? 'bg-red-500/10 text-red-400 border-red-500/30 hover:bg-red-500/20'
                : !cap.mappedProviderId 
                  ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30 hover:bg-yellow-500/20'
                  : 'bg-white/5 text-gray-300 border-transparent hover:bg-white/10'
            }`}
          >
            {!cap.isEnabled ? 'Enable Capability' : !cap.mappedProviderId ? 'Configure Provider' : 'Edit Mapping'}
          </button>
        </div>
      ))}

      {editingCapability && (
        <CapabilityConfigModal
          capability={editingCapability}
          onClose={() => setEditingCapability(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
