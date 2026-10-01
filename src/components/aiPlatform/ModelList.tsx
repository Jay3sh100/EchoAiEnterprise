import type { AIModel } from '../../types/aiPlatform';
import { Star, PowerOff, Power } from 'lucide-react';

interface ModelListProps {
  models: AIModel[];
}

export default function ModelList({ models }: ModelListProps) {
  return (
    <div className="bg-[#111] border border-white/10 rounded-xl overflow-hidden">
      <table className="w-full text-left text-sm">
        <thead className="bg-black/20 text-xs text-gray-500 font-bold uppercase tracking-wider">
          <tr>
            <th className="px-6 py-4">Model Name</th>
            <th className="px-6 py-4">Context Window</th>
            <th className="px-6 py-4">Input Cost (1k)</th>
            <th className="px-6 py-4">Output Cost (1k)</th>
            <th className="px-6 py-4">Latency</th>
            <th className="px-6 py-4">Rating</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {models.map(model => (
            <tr key={model.id} className="hover:bg-white/[0.02] transition-colors">
              <td className="px-6 py-4">
                <div className="font-bold text-gray-300 flex items-center gap-2">
                  {model.name}
                  {model.isDefault && <span className="text-[9px] bg-[#3b82f6]/20 text-[#3b82f6] px-2 py-0.5 rounded-full uppercase tracking-widest">Default</span>}
                </div>
              </td>
              <td className="px-6 py-4 text-xs font-mono text-gray-400">
                {model.contextWindow >= 1000000 ? `${(model.contextWindow/1000000).toFixed(1)}M` : `${model.contextWindow/1000}k`}
              </td>
              <td className="px-6 py-4 text-xs font-mono text-gray-400">${model.inputCostPer1k.toFixed(4)}</td>
              <td className="px-6 py-4 text-xs font-mono text-gray-400">${model.outputCostPer1k.toFixed(4)}</td>
              <td className="px-6 py-4 text-xs text-gray-400">{model.latencyMs}ms</td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-1 text-xs text-yellow-500 font-bold">
                  <Star size={12} className="fill-yellow-500" /> {model.qualityRating}
                </div>
              </td>
              <td className="px-6 py-4">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                  model.status === 'Active' ? 'bg-green-500/10 text-green-400' : 'bg-gray-500/10 text-gray-400'
                }`}>
                  {model.status}
                </span>
              </td>
              <td className="px-6 py-4 flex justify-end gap-2">
                <button className="text-xs font-bold text-[#3b82f6] hover:text-[#60a5fa] transition-colors">Test</button>
                {model.status === 'Active' ? (
                  <button className="p-1.5 bg-white/5 hover:bg-red-500/20 rounded text-red-400 transition-colors" title="Disable"><PowerOff size={14} /></button>
                ) : (
                  <button className="p-1.5 bg-white/5 hover:bg-green-500/20 rounded text-green-400 transition-colors" title="Enable"><Power size={14} /></button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
