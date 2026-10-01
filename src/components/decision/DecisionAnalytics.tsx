import { AlertTriangle, ShieldCheck, Compass } from 'lucide-react';
import type { Decision } from '../../types/decisions';

interface DecisionAnalyticsProps {
  decisions: Decision[];
  typeCounts: Record<string, number>;
  sourceCounts: Record<string, number>;
}

export default function DecisionAnalytics({
  decisions,
  typeCounts,
  sourceCounts,
}: DecisionAnalyticsProps) {
  const totalCount = decisions.length;

  // Mock decision trend data
  const trendData = [
    { sprint: 'Sprint 21', count: 12, height: '40%' },
    { sprint: 'Sprint 22', count: 18, height: '60%' },
    { sprint: 'Sprint 23', count: 24, height: '80%' },
    { sprint: 'Sprint 24', count: 31, height: '95%' },
  ];

  return (
    <div className="flex flex-col gap-6 w-full text-xs">
      
      {/* Top dashboard lists */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Most Influential decisions */}
        <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-3" style={{ borderColor: 'var(--color-border)' }}>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-primary)] flex items-center gap-1.5">
            <Compass size={14} className="text-[var(--color-accent-teal)]" />
            Most Influential Decisions
          </h3>
          <div className="flex flex-col gap-2 mt-1">
            <div className="p-2 border rounded bg-[var(--color-bg-secondary)]/50" style={{ borderColor: 'var(--color-border)' }}>
              <strong>DEC-102: Migrate ML Models to Vertex</strong>
              <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">Impact Score: 92% · Architecture</p>
            </div>
            <div className="p-2 border rounded bg-[var(--color-bg-secondary)]/50" style={{ borderColor: 'var(--color-border)' }}>
              <strong>DEC-101: OAuth2 client credentials M2M</strong>
              <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">Impact Score: 84% · Security</p>
            </div>
          </div>
        </div>

        {/* Reversed / Rejected decisions */}
        <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-3" style={{ borderColor: 'var(--color-border)' }}>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-primary)] flex items-center gap-1.5">
            <AlertTriangle size={14} className="text-[#F59E0B]" />
            Frequently Reversed/Rejected
          </h3>
          <div className="flex flex-col gap-2 mt-1">
            <div className="p-2 border border-dashed rounded bg-red-500/5 text-[var(--color-error)]" style={{ borderColor: 'rgba(239, 68, 68, 0.2)' }}>
              <strong>DEC-103: Postpone release deadline</strong>
              <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">Rejected by Client (Bruce Wayne)</p>
            </div>
          </div>
        </div>

        {/* High Risk decisions */}
        <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-3" style={{ borderColor: 'var(--color-border)' }}>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-primary)] flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-[var(--color-error)]" />
            High Risk Decisions
          </h3>
          <div className="flex flex-col gap-2 mt-1">
            <div className="p-2 border rounded bg-[var(--color-bg-secondary)]/50" style={{ borderColor: 'var(--color-border)' }}>
              <strong>DEC-102: Migrate ML Models</strong>
              <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">Lock-in to Google Vertex API ecosystem.</p>
            </div>
          </div>
        </div>

      </div>

      {/* Visual Chart Trends section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Trend chart */}
        <div className="lg:col-span-2 p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4" style={{ borderColor: 'var(--color-border)' }}>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-primary)]">
              Decision Trend Volumes
            </h3>
            <p className="text-[9px] text-[var(--color-text-muted)] mt-0.5">
              Visualizing registered decisions mapped across sprints.
            </p>
          </div>

          <div className="flex items-end justify-between h-44 border-b pb-2 pt-4 relative" style={{ borderColor: 'var(--color-border)' }}>
            
            {/* Grid helper lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-5">
              <div className="border-t w-full" />
              <div className="border-t w-full" />
              <div className="border-t w-full" />
            </div>

            {trendData.map((item, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group relative z-10">
                <span className="text-[10px] font-bold text-[var(--color-accent-teal)] opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.count} decisions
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

        {/* Allocations breakdown */}
        <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4" style={{ borderColor: 'var(--color-border)' }}>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-primary)]">
              Type & Source Allocations
            </h3>
            <p className="text-[9px] text-[var(--color-text-muted)] mt-0.5">
              Decision types allocations.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {/* Sources */}
            <div>
              <span className="text-[9px] font-bold uppercase text-[var(--color-text-muted)] block mb-1.5">Decision Source</span>
              <div className="flex flex-col gap-2">
                {Object.entries(sourceCounts).map(([src, count]) => {
                  const pct = totalCount > 0 ? Math.round((count / totalCount) * 100) : 0;
                  return (
                    <div key={src} className="flex items-center justify-between gap-3 text-[10px]">
                      <span className="font-semibold text-[var(--color-text-secondary)]">{src}</span>
                      <div className="flex-1 h-1.5 rounded-full bg-[var(--color-bg-secondary)] overflow-hidden">
                        <div className="h-full bg-[var(--color-accent-teal)]" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="font-bold text-[var(--color-text-primary)] shrink-0 w-8 text-right">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Types */}
            <div>
              <span className="text-[9px] font-bold uppercase text-[var(--color-text-muted)] block mb-1.5">Type Breakdown</span>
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
