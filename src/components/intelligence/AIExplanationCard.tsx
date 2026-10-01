// ── AI Explanation Card ───────────────────────────────────────────────────────
import { Sparkles, ChevronRight } from 'lucide-react';

interface AIExplanationCardProps {
  title: string;
  summary: string;
  confidence?: number;
  onClick?: () => void;
}

export default function AIExplanationCard({ title, summary, confidence, onClick }: AIExplanationCardProps) {
  return (
    <div 
      className="rounded-xl border p-4 relative overflow-hidden group cursor-pointer transition-all hover:bg-white/[0.02]" 
      style={{ background: 'var(--color-bg-secondary)', borderColor: '#14b8a630' }}
      onClick={onClick}
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Sparkles size={48} color="#14b8a6" />
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles size={14} color="#14b8a6" />
          <h4 className="text-xs font-bold" style={{ color: '#14b8a6' }}>{title}</h4>
          {confidence && (
            <span className="text-[9px] px-1.5 py-0.5 rounded-full ml-auto" style={{ background: '#14b8a620', color: '#14b8a6' }}>
              {confidence}% Conf.
            </span>
          )}
        </div>
        
        <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--color-text-secondary)' }}>
          {summary}
        </p>
        
        <button type="button" className="text-[10px] font-semibold flex items-center gap-1 transition-colors" style={{ color: 'var(--color-text-muted)' }}>
          View Reasoning Chain <ChevronRight size={10} />
        </button>
      </div>
    </div>
  );
}
