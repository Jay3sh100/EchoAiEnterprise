// ── RequirementAnalyticsCards Component ──────────────────────────────────────
import {
  TrendingUp,
  Activity,
  AlertTriangle,
  Zap,
} from 'lucide-react';

interface RequirementAnalyticsCardsProps {
  totalCount: number;
  typeCounts: Record<string, number>;
  statusCounts: Record<string, number>;
  priorityCounts: Record<string, number>;
  sourceCounts: Record<string, number>;
}

export default function RequirementAnalyticsCards({
  totalCount,
  typeCounts,
  statusCounts,
  sourceCounts,
}: Omit<RequirementAnalyticsCardsProps, 'priorityCounts'>) {
  
  // Calculate stability indicators
  const approvedCount = statusCounts['Approved'] || 0;
  const completedCount = statusCounts['Completed'] || 0;
  const draftCount = statusCounts['Draft'] || 0;
  const reviewCount = statusCounts['Review'] || 0;

  const stabilityIndex = totalCount > 0 ? Math.round(((approvedCount + completedCount) / totalCount) * 100) : 100;
  const volatilityIndex = totalCount > 0 ? Math.round(((draftCount + reviewCount) / totalCount) * 100) : 0;

  // Mock scopes growth columns
  const scopeGrowthSprints = [
    { sprint: 'Sprint 21', points: 34, height: '40%' },
    { sprint: 'Sprint 22', points: 48, height: '55%' },
    { sprint: 'Sprint 23', points: 65, height: '75%' },
    { sprint: 'Sprint 24', points: 82, height: '95%' },
  ];

  return (
    <div className="flex flex-col gap-6 w-full">
      
      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Stability Index */}
        <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col justify-between gap-3" style={{ borderColor: 'var(--color-border)' }}>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Stability index</span>
            <TrendingUp size={15} className="text-[var(--color-success)]" />
          </div>
          <div>
            <h4 className="text-2xl font-bold tracking-tight text-[var(--color-success)]">{stabilityIndex}%</h4>
            <p className="text-[9px] text-[var(--color-text-muted)] mt-1">Percentage of approved & completed specs.</p>
          </div>
        </div>

        {/* Volatility Index */}
        <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col justify-between gap-3" style={{ borderColor: 'var(--color-border)' }}>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Volatility Index</span>
            <Activity size={15} className="text-[#F59E0B]" />
          </div>
          <div>
            <h4 className="text-2xl font-bold tracking-tight text-[#F59E0B]">{volatilityIndex}%</h4>
            <p className="text-[9px] text-[var(--color-text-muted)] mt-1">Draft or Review state requirements.</p>
          </div>
        </div>

        {/* Missing Criteria count */}
        <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col justify-between gap-3" style={{ borderColor: 'var(--color-border)' }}>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Criteria gaps</span>
            <AlertTriangle size={15} className="text-[var(--color-error)]" />
          </div>
          <div>
            <h4 className="text-2xl font-bold tracking-tight text-[var(--color-text-primary)]">1 Active</h4>
            <p className="text-[9px] text-[var(--color-text-muted)] mt-1">Requirements missing explicit UAT or acceptance criteria.</p>
          </div>
        </div>

        {/* Duplicate detection warnings */}
        <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col justify-between gap-3" style={{ borderColor: 'var(--color-border)' }}>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">OOM Scope growth</span>
            <Zap size={15} className="text-[var(--color-accent-teal)]" />
          </div>
          <div>
            <h4 className="text-2xl font-bold tracking-tight text-[var(--color-text-primary)]">+24 Points</h4>
            <p className="text-[9px] text-[var(--color-text-muted)] mt-1">New scope growth registered in this sprint window.</p>
          </div>
        </div>

      </div>

      {/* Scope Growth Trend and Distributions grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Scope Growth Visual Trend Chart */}
        <div className="lg:col-span-2 p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4" style={{ borderColor: 'var(--color-border)' }}>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-primary)]">
              Scope Points Growth Trend
            </h3>
            <p className="text-[9px] text-[var(--color-text-muted)] mt-0.5">
              Visualizing overall requirement story points mapped across sprints.
            </p>
          </div>

          <div className="flex items-end justify-between h-48 border-b pb-2 pt-4 relative" style={{ borderColor: 'var(--color-border)' }}>
            
            {/* Grid helper lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-5">
              <div className="border-t w-full" />
              <div className="border-t w-full" />
              <div className="border-t w-full" />
              <div className="border-t w-full" />
            </div>

            {scopeGrowthSprints.map((item, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group relative z-10">
                <span className="text-[10px] font-bold text-[var(--color-accent-teal)] opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.points} pts
                </span>
                
                {/* Bar */}
                <div
                  className="w-12 rounded-t transition-all duration-300 hover:brightness-110"
                  style={{
                    height: item.height,
                    background: 'linear-gradient(0deg, var(--color-accent-teal) 0%, var(--color-accent-violet) 100%)',
                    boxShadow: '0 4px 15px rgba(20, 184, 166, 0.2)',
                  }}
                />

                <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                  {item.sprint}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Distributions allocations lists */}
        <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4 text-xs" style={{ borderColor: 'var(--color-border)' }}>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-primary)]">
              Distribution Allocations
            </h3>
            <p className="text-[9px] text-[var(--color-text-muted)] mt-0.5">
              Requirements broken down by source origin.
            </p>
          </div>

          <div className="flex flex-col gap-3.5 mt-2">
            
            {/* Sources */}
            <div>
              <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] block mb-1.5">Source Distribution</span>
              <div className="flex flex-col gap-2">
                {Object.entries(sourceCounts).map(([src, count]) => {
                  const pct = totalCount > 0 ? Math.round((count / totalCount) * 100) : 0;
                  return (
                    <div key={src} className="flex items-center justify-between gap-3 text-[10px]">
                      <span className="font-semibold text-[var(--color-text-secondary)]">{src}</span>
                      <div className="flex-1 h-1.5 rounded-full bg-[var(--color-bg-secondary)] overflow-hidden">
                        <div className="h-full bg-[var(--color-accent-teal)]" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="font-bold text-[var(--color-text-primary)] shrink-0 w-8 text-right">{count} ({pct}%)</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Types */}
            <div>
              <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] block mb-1.5">Type Mappings</span>
              <div className="flex flex-col gap-2">
                {Object.entries(typeCounts).map(([type, count]) => {
                  const pct = totalCount > 0 ? Math.round((count / totalCount) * 100) : 0;
                  return (
                    <div key={type} className="flex items-center justify-between gap-3 text-[10px]">
                      <span className="font-semibold text-[var(--color-text-secondary)]">{type}</span>
                      <div className="flex-1 h-1.5 rounded-full bg-[var(--color-bg-secondary)] overflow-hidden">
                        <div className="h-full bg-[var(--color-accent-violet)]" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="font-bold text-[var(--color-text-primary)] shrink-0 w-8 text-right">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
