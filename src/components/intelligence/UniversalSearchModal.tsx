// ── Universal Search Modal ───────────────────────────────────────────────────
import { useState, useEffect } from 'react';
import { Search, Command, X, BrainCircuit, ChevronRight } from 'lucide-react';
import type { KnowledgeGraphData } from '../../types/intelligence';

interface UniversalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: KnowledgeGraphData;
}

export default function UniversalSearchModal({ isOpen, onClose, data }: UniversalSearchModalProps) {
  const [query, setQuery] = useState('');

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  const results = query.length > 1 
    ? data.nodes.filter(n => n.label.toLowerCase().includes(query.toLowerCase()) || n.id.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh]" style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}>
      <div className="w-full max-w-2xl rounded-2xl border shadow-2xl overflow-hidden flex flex-col max-h-[80vh]" style={{ background: 'var(--color-bg-primary)', borderColor: 'var(--color-border)' }}>
        
        {/* Input area */}
        <div className="flex items-center gap-3 px-4 py-3 border-b" style={{ borderColor: 'var(--color-border)' }}>
          <Search size={18} style={{ color: 'var(--color-text-muted)' }} />
          <input 
            // eslint-disable-next-line jsx-a11y/no-autofocus
            autoFocus
            type="text"
            placeholder="Search intelligence graph..."
            className="flex-1 bg-transparent border-none outline-none text-sm placeholder:text-gray-500"
            style={{ color: 'var(--color-text-primary)' }}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="flex items-center gap-1.5 opacity-50">
            <kbd className="px-1.5 py-0.5 rounded text-[10px] font-mono border" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}>ESC</kbd>
            <button type="button" onClick={onClose} className="p-1 hover:bg-white/5 rounded">
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Results area */}
        <div className="flex-1 overflow-y-auto p-2 custom-scrollbar">
          {query.length <= 1 ? (
            <div className="py-12 flex flex-col items-center justify-center text-center">
              <BrainCircuit size={32} className="mb-4 opacity-20" style={{ color: '#14b8a6' }} />
              <p className="text-sm font-semibold mb-1" style={{ color: 'var(--color-text-secondary)' }}>Search Universal Intelligence</p>
              <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Find connected requirements, decisions, meetings, and people.</p>
            </div>
          ) : results.length > 0 ? (
            <div className="space-y-1">
              <div className="px-3 py-2 text-[10px] font-semibold uppercase tracking-widest" style={{ color: 'var(--color-text-muted)' }}>
                Knowledge Nodes
              </div>
              {results.map((node) => (
                <div key={node.id} className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer hover:bg-white/5 transition-colors group">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center border" style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.05)', color: 'var(--color-text-muted)' }}>
                    <Command size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate" style={{ color: 'var(--color-text-primary)' }}>{node.label}</div>
                    <div className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>{node.type} • {node.id}</div>
                  </div>
                  <ChevronRight size={14} className="opacity-0 group-hover:opacity-50 transition-opacity" style={{ color: 'var(--color-text-muted)' }} />
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-xs" style={{ color: 'var(--color-text-muted)' }}>
              No intelligence nodes found matching "{query}"
            </div>
          )}
        </div>
        
        {/* Footer */}
        <div className="px-4 py-2 border-t flex justify-between items-center bg-black/20" style={{ borderColor: 'var(--color-border)' }}>
          <span className="text-[10px] flex items-center gap-1" style={{ color: 'var(--color-text-muted)' }}>
            <BrainCircuit size={10} color="#14b8a6" /> EchoAI Universal Search
          </span>
          <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
            {results.length} results
          </span>
        </div>
      </div>
    </div>
  );
}
