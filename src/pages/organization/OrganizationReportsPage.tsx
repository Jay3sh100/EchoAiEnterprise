import React from 'react';
import { BarChart3, TrendingUp, TrendingDown, Target, Activity, Calendar } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { MOCK_ORG_DATA } from './mockOrganizationData';
import { cn } from '../../utils/helpers';

export default function OrganizationReportsPage() {
  const activeProjects = MOCK_ORG_DATA.projects.filter(p => p.status === 'Active').length;
  const delayedProjects = MOCK_ORG_DATA.projects.filter(p => p.status === 'Delayed' || p.status === 'At Risk').length;
  const completedProjects = MOCK_ORG_DATA.projects.filter(p => p.status === 'Completed').length;

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG_DATA.organization} />
      
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG_DATA.organization} />
        
        <main className="flex-1 p-6 flex flex-col gap-6 max-w-[1600px] w-full mx-auto animate-fadeIn">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <BarChart3 size={20} className="text-[#0ea5e9]" />
                Organization Reports
              </h1>
              <p className="text-sm mt-1 text-[var(--color-text-muted)]">
                Analytics and delivery performance across all active portfolios.
              </p>
            </div>
            <div className="flex items-center gap-2 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-[var(--radius-md)] px-3 py-1.5 text-sm">
              <Calendar size={14} className="text-[var(--color-text-muted)]" />
              <span>This Quarter</span>
            </div>
          </div>

          {/* Quick KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Active Projects', value: activeProjects, trend: '+2', icon: <Activity size={16} />, color: 'var(--color-accent-teal)' },
              { label: 'At Risk', value: delayedProjects, trend: '-1', icon: <Target size={16} />, color: 'var(--color-warning)' },
              { label: 'Completed', value: completedProjects, trend: '+4', icon: <TrendingUp size={16} />, color: 'var(--color-success)' },
              { label: 'Avg Health Score', value: `${MOCK_ORG_DATA.organization.healthScore}%`, trend: '+5%', icon: <TrendingUp size={16} />, color: '#0ea5e9' },
            ].map((kpi, idx) => (
              <div key={idx} className="p-5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] flex flex-col gap-3">
                <div className="flex items-center justify-between text-[var(--color-text-secondary)]">
                  <span className="text-xs uppercase tracking-wider font-semibold">{kpi.label}</span>
                  <div style={{ color: kpi.color }}>{kpi.icon}</div>
                </div>
                <div className="flex items-end justify-between">
                  <span className="text-2xl font-bold font-mono">{kpi.value}</span>
                  <span className={cn("text-xs font-medium mb-1", kpi.trend.startsWith('+') ? 'text-[var(--color-success)]' : 'text-[var(--color-error)]')}>
                    {kpi.trend} vs last Q
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Placeholder for complex charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-2">
            <div className="p-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] flex flex-col items-center justify-center min-h-[300px]">
              <BarChart3 size={48} className="text-[var(--color-border)] mb-4" />
              <h3 className="text-sm font-bold">Delivery Velocity Chart</h3>
              <p className="text-xs text-[var(--color-text-muted)] mt-1 text-center max-w-sm">
                This widget will render a complex D3/Recharts graph showing sprint velocity across the organization.
              </p>
            </div>
            
            <div className="p-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] flex flex-col items-center justify-center min-h-[300px]">
              <TrendingDown size={48} className="text-[var(--color-border)] mb-4" />
              <h3 className="text-sm font-bold">Resource Allocation</h3>
              <p className="text-xs text-[var(--color-text-muted)] mt-1 text-center max-w-sm">
                This widget will display a heatmap of team member utilization and bandwidth.
              </p>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
