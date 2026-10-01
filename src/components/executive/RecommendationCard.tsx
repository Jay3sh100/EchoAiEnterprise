// ── Recommendation Card ───────────────────────────────────────────────────────
import { BrainCircuit, ArrowRight, Activity, TrendingUp } from 'lucide-react';
import type { ExecutiveRecommendation } from '../../types/executive';

interface RecommendationCardProps {
  recommendation: ExecutiveRecommendation;
}

export default function RecommendationCard({ recommendation }: RecommendationCardProps) {
  return (
    <div className="rounded-xl border p-5 flex flex-col transition-colors hover:bg-white/[0.02] bg-[#14b8a605] border-[#14b8a620]">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <BrainCircuit size={16} color="#14b8a6" />
          <span className="text-[10px] font-bold text-[#14b8a6] uppercase tracking-wider">AI Strategic Recommendation</span>
        </div>
        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-black/40 text-gray-300 border border-white/10">
          {recommendation.confidence}% Conf.
        </span>
      </div>

      <h3 className="text-sm font-bold text-white mb-2 leading-snug">{recommendation.title}</h3>
      
      <div className="text-xs font-semibold text-[#8b5cf6] mb-4 flex items-center gap-1.5">
        <TrendingUp size={14} /> {recommendation.businessImpact}
      </div>

      <div className="grid grid-cols-2 gap-2 mb-4 text-[10px]">
        <div className="p-2 rounded bg-black/20 border border-white/5">
          <div className="text-gray-500 uppercase font-semibold mb-1">Expected ROI</div>
          <div className="text-gray-200">{recommendation.expectedROI}</div>
        </div>
        <div className="p-2 rounded bg-black/20 border border-white/5">
          <div className="text-gray-500 uppercase font-semibold mb-1">Effort Required</div>
          <div className="text-gray-200">{recommendation.effort}</div>
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-3">
        <div className="text-[10px] text-gray-400">
          Owner: <span className="text-gray-200 font-semibold">{recommendation.owner}</span>
        </div>
        <button className="flex items-center gap-1 text-[10px] font-bold text-[#14b8a6] hover:text-white transition-colors">
          Take Action <ArrowRight size={12} />
        </button>
      </div>
    </div>
  );
}
