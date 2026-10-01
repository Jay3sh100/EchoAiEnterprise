// ── Forecast Card ─────────────────────────────────────────────────────────────
import { LineChart, Zap, ChevronRight, AlertCircle } from 'lucide-react';
import type { ForecastPrediction } from '../../types/executive';

interface ForecastCardProps {
  forecast: ForecastPrediction;
}

export default function ForecastCard({ forecast }: ForecastCardProps) {
  const color = forecast.confidence >= 90 ? '#ef4444' : forecast.confidence >= 75 ? '#f97316' : '#3b82f6';

  return (
    <div className="rounded-xl border p-5 flex flex-col bg-[#111] border-white/10 hover:border-white/20 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-white/5 text-gray-300">
          {forecast.category} Forecast
        </div>
        <div className="text-right">
          <div className="text-sm font-black" style={{ color }}>{forecast.confidence}%</div>
          <div className="text-[8px] uppercase text-gray-500 font-bold">Probability</div>
        </div>
      </div>

      <h3 className="text-sm font-bold text-white mb-2 leading-tight">{forecast.title}</h3>
      <p className="text-xs text-gray-400 mb-4">{forecast.reason}</p>

      <div className="space-y-3 pt-3 border-t border-white/5 mt-auto">
        <div>
          <span className="text-[9px] font-bold uppercase text-gray-500 flex items-center gap-1 mb-1">
            <LineChart size={10} /> Predictive Evidence
          </span>
          <div className="flex flex-wrap gap-1">
            {forecast.evidence.map((ev, i) => (
              <span key={i} className="text-[9px] px-1.5 py-0.5 rounded bg-black/40 border border-white/10 text-gray-400">
                {ev}
              </span>
            ))}
          </div>
        </div>
        
        <div>
          <span className="text-[9px] font-bold uppercase flex items-center gap-1 mb-1" style={{ color: '#10b981' }}>
            <Zap size={10} /> AI Suggested Prevention
          </span>
          <div className="text-[11px] font-semibold text-gray-200 bg-[#10b98115] p-2 rounded">
            {forecast.suggestedPrevention}
          </div>
        </div>
      </div>
    </div>
  );
}
