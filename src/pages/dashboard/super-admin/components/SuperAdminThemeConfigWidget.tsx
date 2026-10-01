import React from 'react';
import { useTheme } from '../../../../context/ThemeContext';
import { Palette, RefreshCw } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function SuperAdminThemeConfigWidget() {
  const { theme, updateTheme, resetTheme } = useTheme();

  const handleColorChange = (key: keyof typeof theme, value: string) => {
    updateTheme({ [key]: value });
  };

  const colorFields = [
    { key: 'bgPrimary', label: 'Background Primary' },
    { key: 'bgSecondary', label: 'Background Secondary' },
    { key: 'bgCard', label: 'Card Background' },
    { key: 'textPrimary', label: 'Primary Text' },
    { key: 'accentTeal', label: 'Button & Accent Color' },
  ];

  return (
    <div className="bg-[var(--color-bg-card)] rounded-[var(--radius-lg)] border border-[var(--color-border)] p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <Palette size={20} className="text-[var(--color-accent-teal)]" />
            Global Theme Configuration
          </h2>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">
            Dynamically adjust the platform colors for all users. Changes take effect instantly.
          </p>
        </div>
        <Button variant="ghost" onClick={resetTheme} icon={<RefreshCw size={14} />}>
          Reset to Defaults
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {colorFields.map(({ key, label }) => (
          <div key={key} className="flex flex-col gap-2 p-4 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)]">
            <label className="text-sm font-semibold text-[var(--color-text-primary)]">{label}</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={theme[key as keyof typeof theme]}
                onChange={(e) => handleColorChange(key as keyof typeof theme, e.target.value)}
                className="w-10 h-10 rounded cursor-pointer border-none bg-transparent"
                title="Pick a color"
              />
              <input
                type="text"
                value={theme[key as keyof typeof theme]}
                onChange={(e) => handleColorChange(key as keyof typeof theme, e.target.value)}
                className="flex-1 px-3 py-2 text-sm font-mono rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent-teal)] uppercase"
                placeholder="#000000"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
