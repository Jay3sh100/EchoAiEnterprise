import React from 'react';
import { CheckSquare } from 'lucide-react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import Button from '../../../../components/ui/Button';

export default function ClientPendingApprovalsWidget() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  approvals  } = data;

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
        <CheckSquare size={18} className="text-amber-500" /> Pending Approvals
      </h2>
      <div className="flex flex-col gap-3">
        {approvals.map((approval: any) => (
          <div key={approval.id} className="p-4 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col md:flex-row md:items-center justify-between gap-4" style={{ borderColor: 'var(--color-border)' }}>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${approval.priority === 'Critical' ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' : approval.priority === 'High' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 'bg-blue-500/10 text-blue-500 border-blue-500/20'}`}>
                  {approval.priority}
                </span>
                <span className="text-[10px] text-[var(--color-text-muted)]">{approval.type}</span>
              </div>
              <h3 className="text-sm font-bold text-[var(--color-text-primary)]">{approval.title}</h3>
              <p className="text-xs text-[var(--color-text-secondary)] mt-1">{approval.desc}</p>
            </div>
            
            <div className="flex flex-col items-end gap-3 shrink-0">
              <span className="text-[10px] font-bold text-[var(--color-text-muted)] uppercase tracking-wider">Due: {approval.dueDate}</span>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" className="bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white border-none text-xs">Reject</Button>
                <Button variant="primary" size="sm" className="bg-[var(--color-accent-teal)] hover:bg-[var(--color-accent-teal)]/90 border-none text-black text-xs">Approve</Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
