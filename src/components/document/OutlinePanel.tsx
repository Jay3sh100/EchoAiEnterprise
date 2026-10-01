// ── OutlinePanel Component ───────────────────────────────────────────────────
import { ListCollapse } from 'lucide-react';

interface HeadingItem {
  text: string;
  level: number; // 1 for #, 2 for ##, 3 for ###
}

interface OutlinePanelProps {
  content: string;
  onItemClick?: (text: string) => void;
}

export default function OutlinePanel({ content, onItemClick }: OutlinePanelProps) {
  // Parse headers from markdown content
  const lines = content.split('\n');
  const headings: HeadingItem[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('# ')) {
      headings.push({ text: trimmed.replace('# ', ''), level: 1 });
    } else if (trimmed.startsWith('## ')) {
      headings.push({ text: trimmed.replace('## ', ''), level: 2 });
    } else if (trimmed.startsWith('### ')) {
      headings.push({ text: trimmed.replace('### ', ''), level: 3 });
    }
  }

  if (headings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-1.5 py-6 text-center text-[var(--color-text-muted)] text-[10px]">
        <ListCollapse size={16} className="opacity-30" />
        <span>No outline headings detected.</span>
      </div>
    );
  }

  return (
    <nav className="flex flex-col gap-2">
      <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] block mb-1">
        Document Outline
      </span>

      <ul className="flex flex-col gap-1.5 text-xs font-semibold">
        {headings.map((h, idx) => {
          const indentClass = h.level === 2 ? 'pl-2.5' : h.level === 3 ? 'pl-5' : '';
          const bulletColor = h.level === 1 ? 'var(--color-accent-teal)' : h.level === 2 ? 'var(--color-accent-violet)' : 'var(--color-text-muted)';
          
          return (
            <li
              key={idx}
              className={`${indentClass} flex items-center gap-1.5 py-0.5 cursor-pointer select-none transition-colors hover:text-[var(--color-accent-teal)]`}
              style={{ color: 'var(--color-text-secondary)' }}
              onClick={() => onItemClick?.(h.text)}
            >
              <div
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ background: bulletColor }}
              />
              <span className="truncate" title={h.text}>
                {h.text}
              </span>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
