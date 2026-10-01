import React from 'react';
import { FileCheck2, ShieldCheck } from 'lucide-react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import Button from '../../../../components/ui/Button';

export default function QAQuickWidgets() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  summary  } = data;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4" style={{ borderColor: 'var(--color-border)' }}>
        <h3 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
          <FileCheck2 size={16} /> Pending UAT
        </h3>
        <div className="p-4 rounded-[var(--radius-md)] border border-dashed text-center flex flex-col items-center justify-center min-h-[120px]" style={{ borderColor: 'var(--color-border)' }}>
          <span className="text-xs text-[var(--color-text-muted)] mb-2">2 Items await client approval</span>
          <Button variant="secondary" size="sm" className="h-7 text-xs">Review UAT</Button>
        </div>
      </div>

      <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4" style={{ borderColor: 'var(--color-border)' }}>
        <h3 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
          <ShieldCheck size={16} /> Upcoming Release
        </h3>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-[var(--color-text-muted)]">Target Date</span>
            <span className="font-bold text-[var(--color-text-primary)]">Oct 15, 2026</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-[var(--color-text-muted)]">Readiness</span>
            <span className="font-bold text-[var(--color-accent-violet)]">{summary.releaseReadiness}%</span>
          </div>
          <Button variant="ghost" size="sm" className="w-full mt-2 text-xs border" style={{ borderColor: 'var(--color-border)' }}>View Readiness Report</Button>
        </div>
      </div>
    </div>
  );
}
