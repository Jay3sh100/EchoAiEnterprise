import React, { createContext, useContext, useEffect, useState } from 'react';

export interface ThemeConfig {
  bgPrimary: string;
  bgSecondary: string;
  bgCard: string;
  textPrimary: string;
  accentTeal: string;
}

const DEFAULT_THEME: ThemeConfig = {
  bgPrimary: '#0A0F1E',
  bgSecondary: '#101827',
  bgCard: '#131D31',
  textPrimary: '#F8FAFC',
  accentTeal: '#18D2D1',
};

interface ThemeContextType {
  theme: ThemeConfig;
  updateTheme: (newTheme: Partial<ThemeConfig>) => void;
  resetTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeConfig>(DEFAULT_THEME);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('echoai_theme_config');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setTheme({ ...DEFAULT_THEME, ...parsed });
      } catch (e) {
        console.error('Failed to parse theme', e);
      }
    }
  }, []);

  // Apply to document :root whenever theme changes
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--color-bg-primary', theme.bgPrimary);
    root.style.setProperty('--color-bg-secondary', theme.bgSecondary);
    root.style.setProperty('--color-bg-card', theme.bgCard);
    root.style.setProperty('--color-text-primary', theme.textPrimary);
    root.style.setProperty('--color-accent-teal', theme.accentTeal);

    // Save to local storage
    localStorage.setItem('echoai_theme_config', JSON.stringify(theme));
  }, [theme]);

  const updateTheme = (newTheme: Partial<ThemeConfig>) => {
    setTheme(prev => ({ ...prev, ...newTheme }));
  };

  const resetTheme = () => {
    setTheme(DEFAULT_THEME);
  };

  return (
    <ThemeContext.Provider value={{ theme, updateTheme, resetTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
};
