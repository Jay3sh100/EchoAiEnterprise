import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Building2, DollarSign, Users, Cpu, TrendingUp } from 'lucide-react';

export default function SuperAdminPlatformStatsWidget() {
  const { data, loading } = useDashboardData();

  if (loading || !data) {
    return <div className="h-32 rounded-[var(--radius-lg)] bg-[var(--color-bg-card)] animate-pulse border border-[var(--color-border)]" />;
  }

  const platformStats = data?.platformStats || {
    totalOrganizations: 0,
    activeOrganizations: 0,
    totalRevenue: '$0',
    mrr: '$0',
    activeUsers: 0,
    globalAiTokensUsed: '0',
    growthRate: '0%'
  };

  const stats = [
    {
      title: 'Active Tenants',
      value: platformStats.activeOrganizations,
      total: platformStats.totalOrganizations,
      icon: <Building2 size={18} className="text-[var(--color-accent-blue)]" />,
      color: 'var(--color-accent-blue)',
      trend: '+4 this month'
    },
    {
      title: 'Monthly Recurring Revenue',
      value: platformStats.mrr,
      total: 'Total: ' + platformStats.totalRevenue,
      icon: <DollarSign size={18} className="text-[var(--color-success)]" />,
      color: 'var(--color-success)',
      trend: platformStats.growthRate
    },
    {
      title: 'Global Active Users',
      value: platformStats.activeUsers.toLocaleString(),
      total: 'Across all orgs',
      icon: <Users size={18} className="text-[var(--color-accent-violet)]" />,
      color: 'var(--color-accent-violet)',
      trend: '+12% MoM'
    },
    {
      title: 'AI Tokens Processed',
      value: platformStats.globalAiTokensUsed,
      total: 'Last 30 days',
      icon: <Cpu size={18} className="text-[var(--color-warning)]" />,
      color: 'var(--color-warning)',
      trend: 'High volume'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <div key={index} className="p-5 rounded-[var(--radius-lg)] bg-[var(--color-bg-card)] border border-[var(--color-border)] flex flex-col hover:border-[var(--color-accent-teal)]/30 transition-colors">
          <div className="flex justify-between items-start mb-4">
            <div 
              className="w-10 h-10 rounded-[var(--radius-md)] flex items-center justify-center bg-[var(--color-bg-secondary)] border border-[var(--color-border)]"
              style={{ color: stat.color }}
            >
              {stat.icon}
            </div>
            <span className="text-[10px] font-bold px-2 py-1 rounded bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] flex items-center gap-1">
              <TrendingUp size={10} />
              {stat.trend}
            </span>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--color-text-muted)] mb-1 uppercase tracking-wider">{stat.title}</p>
            <h3 className="text-2xl font-bold text-[var(--color-text-primary)]">{stat.value}</h3>
            <p className="text-xs text-[var(--color-text-muted)] mt-1">{stat.total}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
