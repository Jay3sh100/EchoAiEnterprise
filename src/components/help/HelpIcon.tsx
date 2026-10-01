import React, { useState, useRef, useEffect } from 'react';
import { Info, ArrowRight } from 'lucide-react';
import { useHelp } from '../../contexts/HelpContext';
import { HelpTopicContext, getHelpTopicContent } from '../../data/mockHelpGenerator';

interface HelpIconProps {
  topicId: string;
  context?: HelpTopicContext;
  className?: string;
}

export default function HelpIcon({ topicId, context, className = '' }: HelpIconProps) {
  const { openHelp } = useHelp();
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Pre-fetch the short description to display in the tooltip
  const content = getHelpTopicContent(topicId, context);

  const handleMouseEnter = () => {
    if (window.innerWidth >= 768) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setIsOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (window.innerWidth >= 768) {
      timeoutRef.current = setTimeout(() => {
        setIsOpen(false);
      }, 200);
    }
  };

  const handleLearnMore = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(false);
    openHelp(topicId, context);
  };

  return (
    <div 
      className={`relative inline-flex items-center justify-center align-middle ml-1.5 ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        type="button"
        className="text-[var(--color-text-muted)] hover:text-[var(--color-accent-teal)] transition-colors rounded-full focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-teal)] p-0.5 cursor-help"
        aria-label={`Help about ${content.title}`}
        onClick={(e) => {
          e.stopPropagation();
          // On mobile, click directly opens the full drawer to save screen space, or toggles tooltip.
          // The prompt says "Mobile: Tap -> Bottom sheet". We'll open the global drawer directly.
          if (window.innerWidth < 768) {
             openHelp(topicId, context);
          } else {
             // On desktop click, it could optionally open drawer as well
             openHelp(topicId, context);
          }
        }}
      >
        <Info size={14} />
      </button>

      {/* Tooltip Popover (Desktop only on hover) */}
      {isOpen && (
        <div 
          className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 rounded-xl shadow-2xl border animate-fadeIn cursor-default"
          style={{
            background: 'rgba(20, 20, 20, 0.85)',
            backdropFilter: 'blur(12px)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text-primary)'
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="text-sm font-bold mb-1" style={{ color: 'var(--color-text-primary)' }}>
            {content.title}
          </div>
          <div className="text-xs mb-3 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            {content.shortDescription}
          </div>
          <button
            onClick={handleLearnMore}
            className="flex items-center gap-1 text-xs font-bold transition-colors hover:opacity-80"
            style={{ color: 'var(--color-accent-teal)' }}
          >
            Learn More <ArrowRight size={12} />
          </button>
        </div>
      )}
    </div>
  );
}
