import React, { useEffect, useState } from 'react';
import { Search, X, ChevronRight, BookOpen } from 'lucide-react';
import { useHelp } from '../../contexts/HelpContext';

const HELP_TOPICS = [
  { id: 'organization-health', title: 'Organization Health Score', desc: 'Overall delivery health of your organization.' },
  { id: 'delivery-confidence', title: 'Delivery Confidence', desc: 'Predictive metric estimating likelihood of on-time delivery.' },
  { id: 'requirement-stability', title: 'Requirement Stability', desc: 'Measures how frequently requirements change during development.' },
  { id: 'risk-trend', title: 'Risk Trend', desc: 'Tracks the velocity of new risks versus resolved risks.' },
  { id: 'ai-confidence', title: 'AI Confidence Score', desc: 'Indicates the certainty level of AI predictions based on available data.' },
  { id: 'knowledge-coverage', title: 'Knowledge Coverage', desc: 'Measures how much of the project is documented and understood by the AI.' }
];

export default function HelpSearchModal() {
  const { isSearchOpen, closeSearch, openHelp } = useHelp();
  const [query, setQuery] = useState('');
  
  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) {
        closeSearch();
      }
      // Also Cmd+K to open search, if we wanted to register a global listener, 
      // but we'll do it later or let App.tsx handle it.
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, closeSearch]);

  if (!isSearchOpen) return null;

  const filteredTopics = HELP_TOPICS.filter(t => 
    t.title.toLowerCase().includes(query.toLowerCase()) || 
    t.desc.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <div 
        className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm animate-fadeIn"
        onClick={closeSearch}
      />
      
      <div 
        className="fixed top-[10%] left-1/2 -translate-x-1/2 w-full max-w-2xl z-[201] rounded-xl shadow-2xl border flex flex-col overflow-hidden animate-scaleIn"
        style={{
          background: 'var(--color-bg-primary)',
          borderColor: 'var(--color-border)'
        }}
      >
        {/* Search Input */}
        <div className="relative border-b" style={{ borderColor: 'var(--color-border)' }}>
          <Search 
            size={20} 
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" 
          />
          <input
            autoFocus
            type="text"
            placeholder="Search help topics... (e.g. 'What is Delivery Confidence?')"
            className="w-full bg-transparent border-none pl-12 pr-12 py-4 text-lg outline-none"
            style={{ color: 'var(--color-text-primary)' }}
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <button
            onClick={closeSearch}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-md hover:bg-white/10 text-[var(--color-text-muted)]"
          >
            <X size={16} />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto p-2 custom-scrollbar">
          {filteredTopics.length === 0 ? (
            <div className="py-12 text-center text-sm" style={{ color: 'var(--color-text-muted)' }}>
              No help topics found for "{query}". Try a different search term.
            </div>
          ) : (
            <div className="space-y-1">
              <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
                Help Topics
              </div>
              {filteredTopics.map((topic) => (
                <button
                  key={topic.id}
                  className="w-full flex items-center justify-between p-3 rounded-lg text-left transition-colors hover:bg-white/5 group"
                  onClick={() => {
                    openHelp(topic.id);
                    closeSearch();
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-md bg-[var(--color-bg-secondary)] border flex items-center justify-center shrink-0" style={{ borderColor: 'var(--color-border)' }}>
                      <BookOpen size={14} className="text-[var(--color-accent-teal)]" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-teal)] transition-colors">
                        {topic.title}
                      </div>
                      <div className="text-xs text-[var(--color-text-muted)] truncate max-w-sm sm:max-w-md">
                        {topic.desc}
                      </div>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-[var(--color-text-muted)] opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1" />
                </button>
              ))}
            </div>
          )}
        </div>
        
        {/* Footer */}
        <div className="border-t p-3 text-xs flex justify-between items-center bg-black/20" style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}>
          <span>Navigate with arrows</span>
          <span><kbd className="px-1.5 py-0.5 rounded border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">ESC</kbd> to close</span>
        </div>
      </div>
    </>
  );
}
