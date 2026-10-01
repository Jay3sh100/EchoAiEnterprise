import React from 'react';
import { Briefcase, CheckSquare, Calendar, AlertCircle, Clock, Package } from 'lucide-react';
import { useDashboardData } from '../../../../context/DashboardDataContext';

export default function ClientSummaryCardsWidget() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  summary  } = data;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {[
        { label: 'Active Projects', val: summary.activeProjects, icon: <Briefcase size={16} /> },
        { label: 'Pending Approvals', val: summary.pendingApprovals, icon: <CheckSquare size={16} />, color: 'text-amber-500' },
        { label: 'Upcoming Meetings', val: summary.upcomingMeetings, icon: <Calendar size={16} /> },
        { label: 'Action Items', val: summary.actionItems, icon: <AlertCircle size={16} />, color: 'text-rose-500' },
        { label: 'Milestones', val: summary.milestones, icon: <Clock size={16} /> },
        { label: 'Recent Deliverables', val: summary.deliverables, icon: <Package size={16} />, color: 'text-emerald-500' }
      ].map((stat, i) => (
        <div key={i} className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)] flex flex-col hover:bg-[var(--color-bg-secondary)] transition-colors cursor-pointer" style={{ borderColor: 'var(--color-border)' }}>
          <div className={`mb-3 ${stat.color || 'text-[var(--color-accent-teal)]'}`}>{stat.icon}</div>
          <span className="text-2xl font-bold text-[var(--color-text-primary)] mb-1">{stat.val}</span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
