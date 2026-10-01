import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { useDashboardData } from '../../../../context/DashboardDataContext';

export default function ExecKPIsWidget() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  kpis  } = data;

  const getTrendIcon = (trend: string, change: string) => {
    if (trend === 'up') return <TrendingUp size={12} className={change.includes('-') ? 'text-rose-500' : 'text-emerald-500'} />;
    if (trend === 'down') return <TrendingDown size={12} className={change.includes('-') ? 'text-rose-500' : 'text-emerald-500'} />;
    return <span className="text-[10px] font-bold text-[var(--color-text-muted)]">-</span>;
  };

  const getColor = (change: string) => {
    if (change === '0%') return 'text-[var(--color-text-muted)]';
    return change.includes('-') ? 'text-rose-500' : 'text-emerald-500';
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {[
        { label: 'Org Health', val: kpis.orgHealth.current, unit: '%', ...kpis.orgHealth },
        { label: 'Portfolio Health', val: kpis.portfolioHealth.current, unit: '%', ...kpis.portfolioHealth },
        { label: 'On Track', val: kpis.projectsOnTrack.current, unit: '', ...kpis.projectsOnTrack },
        { label: 'At Risk', val: kpis.projectsAtRisk.current, unit: '', ...kpis.projectsAtRisk },
        { label: 'Critical Risks', val: kpis.criticalRisks.current, unit: '', ...kpis.criticalRisks },
        { label: 'Releases', val: kpis.upcomingReleases.current, unit: '', ...kpis.upcomingReleases },
        { label: 'Pending Decisions', val: kpis.pendingDecisions.current, unit: '', ...kpis.pendingDecisions },
        { label: 'Budget Health', val: kpis.budgetHealth.current, unit: '%', ...kpis.budgetHealth },
        { label: 'Team Capacity', val: kpis.teamCapacity.current, unit: '%', ...kpis.teamCapacity },
        { label: 'Cust Satisfaction', val: kpis.customerSat.current, unit: '%', ...kpis.customerSat },
        { label: 'Knowledge Cov', val: kpis.knowledgeCoverage.current, unit: '%', ...kpis.knowledgeCoverage },
        { label: 'AI Confidence', val: kpis.aiConfidence.current, unit: '%', ...kpis.aiConfidence, color: 'var(--color-accent-violet)' },
      ].map((stat, i) => (
        <div key={i} className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)] flex flex-col hover:bg-[var(--color-bg-secondary)] transition-colors group cursor-pointer" style={{ borderColor: 'var(--color-border)' }}>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-2 group-hover:text-[var(--color-text-primary)] transition-colors">{stat.label}</span>
          <div className="flex items-end justify-between">
            <span className="text-2xl font-bold" style={{ color: stat.color || 'var(--color-text-primary)' }}>{stat.val}{stat.unit}</span>
            <div className="flex flex-col items-end">
              {getTrendIcon(stat.trend, stat.change)}
              <span className={`text-[10px] font-bold ${getColor(stat.change)}`}>{stat.change}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
