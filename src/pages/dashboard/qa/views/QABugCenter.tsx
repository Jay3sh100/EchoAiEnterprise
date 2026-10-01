import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Bug, Search, Filter, AlertTriangle, MessageSquare, BrainCircuit, Activity } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function QABugCenter() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  bugCenter  } = data;

  return (
    <div className="p-6 flex flex-col gap-6 animate-fadeIn max-w-7xl mx-auto w-full h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-[var(--color-text-primary)]">Bug Center</h2>
        
        <div className="flex items-center gap-2">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search bugs..." 
              className="w-64 bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-sm)] py-1.5 pl-8 pr-3 text-xs focus:outline-none focus:border-[var(--color-accent-teal)] transition-colors text-[var(--color-text-primary)]"
            />
            <Search size={14} className="absolute left-2.5 top-2 text-[var(--color-text-muted)]" />
          </div>
          <Button variant="ghost" size="sm" className="bg-[var(--color-bg-card)] border" style={{ borderColor: 'var(--color-border)' }} icon={<Filter size={14}/>}>
            Filters
          </Button>
          <Button variant="primary" size="sm" className="bg-[var(--color-accent-teal)] hover:bg-[var(--color-accent-teal)]/90 border-none" icon={<Bug size={14}/>}>
            Log New Bug
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        {[
          { label: 'Critical', value: bugCenter.summary.critical, color: '#f43f5e' },
          { label: 'High', value: bugCenter.summary.high, color: '#f97316' },
          { label: 'Medium', value: bugCenter.summary.medium, color: '#eab308' },
          { label: 'Low', value: bugCenter.summary.low, color: '#3b82f6' },
          { label: 'Resolved', value: bugCenter.summary.resolved, color: '#10b981' },
          { label: 'Reopened', value: bugCenter.summary.reopened, color: '#f43f5e' }
        ].map((stat, i) => (
          <div key={i} className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)] flex flex-col items-center justify-center text-center" style={{ borderColor: 'var(--color-border)' }}>
            <span className="text-xl font-bold" style={{ color: stat.color }}>{stat.value}</span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mt-1">{stat.label}</span>
          </div>
        ))}
      </div>

      <div className="flex-1 border rounded-[var(--radius-lg)] bg-[var(--color-bg-card)] overflow-hidden flex flex-col" style={{ borderColor: 'var(--color-border)' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[var(--color-bg-secondary)] border-b text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]" style={{ borderColor: 'var(--color-border)' }}>
              <tr>
                <th className="px-4 py-3 font-semibold w-24">Bug ID</th>
                <th className="px-4 py-3 font-semibold min-w-[200px]">Title</th>
                <th className="px-4 py-3 font-semibold">Severity</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Req</th>
                <th className="px-4 py-3 font-semibold">Dev</th>
                <th className="px-4 py-3 font-semibold text-right">AI Analysis</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
              {bugCenter.bugs.map(bug => (
                <tr key={bug.id} className="hover:bg-[var(--color-bg-secondary)]/50 transition-colors group cursor-pointer">
                  <td className="px-4 py-3">
                    <span className="text-xs font-bold px-1.5 py-0.5 rounded border bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                      {bug.id}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-[var(--color-text-primary)]">{bug.title}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded flex items-center gap-1 w-max ${bug.severity === 'Critical' ? 'bg-rose-500/10 text-rose-500' : 'bg-orange-500/10 text-orange-500'}`}>
                      {bug.severity === 'Critical' && <AlertTriangle size={10} />} {bug.severity}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-[10px] uppercase font-bold text-[var(--color-text-muted)]">{bug.status}</span>
                  </td>
                  <td className="px-4 py-3 text-xs text-[var(--color-accent-teal)] font-medium hover:underline">{bug.req}</td>
                  <td className="px-4 py-3 text-xs text-[var(--color-text-muted)]">{bug.developer}</td>
                  <td className="px-4 py-3 text-right">
                    <Button variant="ghost" size="sm" className="h-7 px-2 text-[10px] text-[var(--color-accent-violet)] bg-[var(--color-accent-violet)]/10 hover:bg-[var(--color-accent-violet)]/20" icon={<BrainCircuit size={12}/>}>Root Cause</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
