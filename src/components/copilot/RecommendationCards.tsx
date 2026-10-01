// ── Recommendation Cards ──────────────────────────────────────────────────────
import { Zap, ChevronRight } from 'lucide-react';
import type { CopilotRecommendation } from '../../types/copilot';

interface RecommendationCardsProps {
  recommendations: CopilotRecommendation[];
}

export default function RecommendationCards({ recommendations }: RecommendationCardsProps) {
  if (!recommendations || recommendations.length === 0) return null;

  return (
    <div className="space-y-3 pt-3">
      <h4 className="text-[10px] font-bold uppercase text-[#14b8a6] flex items-center gap-1.5">
        <Zap size={12} /> Recommended Actions
      </h4>
      <div className="grid grid-cols-1 gap-2">
        {recommendations.map((rec) => (
          <div key={rec.id} className="p-3 rounded-lg border border-[#14b8a620] bg-[#14b8a605] flex flex-col sm:flex-row sm:items-center justify-between gap-3 group hover:bg-[#14b8a610] transition-colors cursor-pointer">
            <div>
              <div className="text-xs font-bold text-white mb-1 flex items-center gap-1.5">
                <ChevronRight size={14} className="text-[#14b8a6]" /> {rec.action}
              </div>
              <div className="text-[10px] text-gray-400 pl-5">
                Impact: <span className="text-gray-300 font-semibold">{rec.impact}</span>
              </div>
            </div>
            <button className="text-[10px] font-bold px-3 py-1.5 rounded border border-[#14b8a630] text-[#14b8a6] hover:bg-[#14b8a6] hover:text-white transition-colors whitespace-nowrap self-start sm:self-auto ml-5 sm:ml-0">
              Apply Action
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
