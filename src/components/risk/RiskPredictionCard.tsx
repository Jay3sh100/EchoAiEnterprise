// ── Risk Prediction Card ──────────────────────────────────────────────────────
import { TrendingUp, TrendingDown, Minus, AlertTriangle, Shield, Calendar, Sparkles } from 'lucide-react';
import type { RiskPrediction } from '../../types/risks';

interface RiskPredictionCardProps {
  prediction: RiskPrediction;
}

export default function RiskPredictionCard({ prediction }: RiskPredictionCardProps) {
  const probColor = prediction.probability >= 70 ? '#ef4444' : prediction.probability >= 50 ? '#f59e0b' : '#22c55e';
  const confColor = prediction.confidence >= 80 ? '#14b8a6' : prediction.confidence >= 60 ? '#f59e0b' : '#ef4444';
  const TrendIcon = prediction.trend === 'increasing' ? TrendingUp : prediction.trend === 'decreasing' ? TrendingDown : Minus;
  const trendColor = prediction.trend === 'increasing' ? '#ef4444' : prediction.trend === 'decreasing' ? '#22c55e' : '#6b7280';

  return (
    <div
      className="rounded-xl border p-4 transition-all hover:scale-[1.01]"
      style={{ background: 'var(--color-bg-secondary)', borderColor: `${probColor}25` }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${probColor}15` }}>
            <AlertTriangle size={15} color={probColor} />
          </div>
          <div>
            <h4 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
              {prediction.title}
            </h4>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-muted)' }}>
              {prediction.category}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1" style={{ color: trendColor }}>
          <TrendIcon size={14} />
          <span className="text-[10px] font-semibold">{prediction.trend}</span>
        </div>
      </div>

      {/* Probability bar */}
      <div className="mb-3">
        <div className="flex items-center justify-between text-[11px] mb-1">
          <span style={{ color: 'var(--color-text-muted)' }}>Probability</span>
          <span className="font-bold" style={{ color: probColor }}>{prediction.probability}%</span>
        </div>
        <div className="w-full h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${prediction.probability}%`, background: probColor }}
          />
        </div>
      </div>

      {/* Meta */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="rounded-lg p-2" style={{ background: 'rgba(255,255,255,0.03)' }}>
          <div className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>Confidence</div>
          <div className="flex items-center gap-1">
            <Sparkles size={11} color={confColor} />
            <span className="text-xs font-bold" style={{ color: confColor }}>{prediction.confidence}%</span>
          </div>
        </div>
        <div className="rounded-lg p-2" style={{ background: 'rgba(255,255,255,0.03)' }}>
          <div className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>Expected</div>
          <div className="flex items-center gap-1">
            <Calendar size={11} style={{ color: 'var(--color-text-secondary)' }} />
            <span className="text-xs font-semibold" style={{ color: 'var(--color-text-secondary)' }}>
              {new Date(prediction.expectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
          </div>
        </div>
      </div>

      {/* Business Impact */}
      <p className="text-[11px] leading-relaxed mb-3" style={{ color: 'var(--color-text-muted)' }}>
        {prediction.businessImpact}
      </p>

      {/* Contributing Factors */}
      <div className="space-y-1 mb-3">
        {prediction.contributingFactors.slice(0, 3).map((f, i) => (
          <div key={i} className="flex items-start gap-2 text-[11px]" style={{ color: 'var(--color-text-secondary)' }}>
            <span className="shrink-0" style={{ color: probColor }}>•</span>
            {f}
          </div>
        ))}
      </div>

      {/* Prevention */}
      <div className="rounded-lg p-2.5 text-[11px]" style={{ background: '#22c55e08', color: 'var(--color-text-secondary)' }}>
        <div className="flex items-center gap-1 mb-1">
          <Shield size={11} color="#22c55e" />
          <span className="font-semibold" style={{ color: '#22c55e' }}>Prevention</span>
        </div>
        {prediction.recommendedPrevention}
      </div>
    </div>
  );
}
