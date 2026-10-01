import { useState } from 'react';
import type { AutomationRule } from '../../types/agents';

interface AutomationBuilderProps {
  rules: AutomationRule[];
}

export default function AutomationBuilder({ rules }: AutomationBuilderProps) {
  const [localRules, setLocalRules] = useState(rules);

  const toggleRule = (id: string) => {
    setLocalRules(prev => prev.map(r => r.id === id ? { ...r, isEnabled: !r.isEnabled } : r));
  };

  return (
    <div className="space-y-4">
      {localRules.map(rule => (
        <div key={rule.id} className="bg-[#111] border border-white/10 rounded-xl p-5 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h3 className="font-bold text-sm text-white">{rule.title}</h3>
              <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 text-gray-400">
                {rule.category}
              </span>
            </div>
            <p className="text-xs text-gray-400">{rule.description}</p>
            <p className="text-[10px] text-gray-500 mt-2 font-semibold">Runs: {rule.frequency}</p>
          </div>
          <div className="flex flex-col items-end gap-3">
            <button 
              onClick={() => toggleRule(rule.id)}
              className={`w-12 h-6 rounded-full p-1 transition-colors relative ${rule.isEnabled ? 'bg-green-500' : 'bg-gray-700'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${rule.isEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
            <button className="text-xs font-bold text-[#3b82f6] hover:text-[#60a5fa] transition-colors">Configure</button>
          </div>
        </div>
      ))}
    </div>
  );
}
