// ── Prompt Library ────────────────────────────────────────────────────────────
import { Search, Plus } from 'lucide-react';
import type { PromptTemplate } from '../../types/copilot';

interface PromptLibraryProps {
  prompts: PromptTemplate[];
  onSelectPrompt: (prompt: string) => void;
}

export default function PromptLibrary({ prompts, onSelectPrompt }: PromptLibraryProps) {
  const categories = Array.from(new Set(prompts.map(p => p.category)));

  return (
    <div className="flex flex-col h-full bg-[#111] border border-white/10 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <h3 className="text-sm font-bold text-white">Prompt Library</h3>
        <button className="text-[10px] bg-white/10 hover:bg-white/20 text-white px-2 py-1 rounded flex items-center gap-1 transition-colors">
          <Plus size={12} /> New
        </button>
      </div>
      <div className="p-3 border-b border-white/10 bg-black/40">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search prompts..." 
            className="w-full bg-[#1a1a1a] border border-white/10 rounded pl-8 pr-3 py-1.5 text-xs text-white outline-none focus:border-[#3b82f6]"
          />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
        {categories.map(category => (
          <div key={category}>
            <h4 className="text-[10px] font-bold uppercase text-gray-500 mb-2">{category}</h4>
            <div className="space-y-2">
              {prompts.filter(p => p.category === category).map(p => (
                <div 
                  key={p.id} 
                  onClick={() => onSelectPrompt(p.prompt)}
                  className="p-3 rounded-lg border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-[#3b82f640] cursor-pointer transition-colors group"
                >
                  <div className="text-xs font-bold text-white mb-1 group-hover:text-[#3b82f6] transition-colors">{p.title}</div>
                  <div className="text-[10px] text-gray-400 line-clamp-2">{p.prompt}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
