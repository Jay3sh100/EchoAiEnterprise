import React, { createContext, useContext, useState, ReactNode } from 'react';
import { HelpTopicContext, HelpTopicContent, getHelpTopicContent } from '../data/mockHelpGenerator';

interface HelpContextProps {
  isOpen: boolean;
  activeTopic: HelpTopicContent | null;
  openHelp: (topicId: string, context?: HelpTopicContext) => void;
  closeHelp: () => void;
  // Expose search trigger
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
}

const HelpContext = createContext<HelpContextProps | undefined>(undefined);

export function HelpProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTopic, setActiveTopic] = useState<HelpTopicContent | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const openHelp = (topicId: string, context?: HelpTopicContext) => {
    const content = getHelpTopicContent(topicId, context);
    setActiveTopic(content);
    setIsOpen(true);
  };

  const closeHelp = () => {
    setIsOpen(false);
    // Optional: add a small delay before clearing active topic to allow exit animation
    setTimeout(() => setActiveTopic(null), 300);
  };

  const openSearch = () => setIsSearchOpen(true);
  const closeSearch = () => setIsSearchOpen(false);

  return (
    <HelpContext.Provider
      value={{
        isOpen,
        activeTopic,
        openHelp,
        closeHelp,
        isSearchOpen,
        openSearch,
        closeSearch,
      }}
    >
      {children}
    </HelpContext.Provider>
  );
}

export function useHelp() {
  const context = useContext(HelpContext);
  if (context === undefined) {
    throw new Error('useHelp must be used within a HelpProvider');
  }
  return context;
}
