import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';

export default function QASummaryCardsWidget() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  summary  } = data;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {[
        { label: 'Assigned Tests', value: summary.assignTestCases, color: 'var(--color-text-primary)' },
        { label: 'Executed Today', value: summary.executedToday, color: 'var(--color-text-primary)' },
        { label: 'Passed', value: summary.passed, color: '#10b981' },
        { label: 'Failed', value: summary.failed, color: '#f43f5e' },
        { label: 'Blocked', value: summary.blocked, color: '#f59e0b' },
        { label: 'Open Bugs', value: summary.openBugs, color: '#f43f5e' },
        { label: 'Critical Bugs', value: summary.criticalBugs, color: '#f43f5e' },
        { label: 'Regression Cov', value: `${summary.regressionCoverage}%`, color: 'var(--color-accent-teal)' },
        { label: 'Req Coverage', value: `${summary.requirementCoverage}%`, color: 'var(--color-accent-teal)' },
        { label: 'Release Ready', value: `${summary.releaseReadiness}%`, color: 'var(--color-accent-violet)' },
      ].map((stat, i) => (
        <div key={i} className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)] flex flex-col items-center justify-center text-center hover:bg-[var(--color-bg-secondary)] transition-colors" style={{ borderColor: 'var(--color-border)' }}>
          <span className="text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mt-1">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
