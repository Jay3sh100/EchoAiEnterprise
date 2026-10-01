// ── Coverage Dashboard ────────────────────────────────────────────────────────
import { AlertCircle, CheckCircle2, Search } from 'lucide-react';
import type { CoverageMetric } from '../../types/intelligence';

interface CoverageDashboardProps {
  metrics: CoverageMetric[];
}

export default function CoverageDashboard({ metrics }: CoverageDashboardProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {metrics.map((metric) => (
          <div key={metric.id} className="rounded-xl border p-5" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
            <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--color-text-primary)' }}>{metric.domain}</h3>
            
            <div className="flex items-end justify-between mb-2">
              <span className="text-3xl font-black" style={{ color: metric.percentage >= 80 ? '#22c55e' : metric.percentage >= 60 ? '#f59e0b' : '#ef4444' }}>
                {metric.percentage}%
              </span>
              <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
                {metric.coveredItems} / {metric.totalItems} Covered
              </span>
            </div>
            
            <div className="h-2 rounded-full overflow-hidden mb-6 bg-white/5">
              <div 
                className="h-full rounded-full transition-all duration-1000"
                style={{ 
                  width: `${metric.percentage}%`,
                  background: metric.percentage >= 80 ? '#22c55e' : metric.percentage >= 60 ? '#f59e0b' : '#ef4444'
                }} 
              />
            </div>

            {metric.missingItems.length > 0 ? (
              <div className="space-y-2">
                <div className="text-[10px] font-semibold uppercase tracking-widest flex items-center gap-1" style={{ color: '#ef4444' }}>
                  <AlertCircle size={12} /> Blind Spots Detected
                </div>
                {metric.missingItems.map((item, i) => (
                  <div key={i} className="text-xs p-2.5 rounded-lg border flex items-start gap-2" style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.05)' }}>
                    <Search size={14} className="shrink-0 mt-0.5 opacity-50" />
                    <div>
                      <div className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>{item.title}</div>
                      <div className="text-[10px] mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{item.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-xs p-2.5 rounded-lg" style={{ background: '#22c55e10', color: '#22c55e' }}>
                <CheckCircle2 size={14} /> Full Coverage Verified
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
