import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { CheckSquare, Check, X, FileText, Clock, AlertTriangle } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function ClientApprovals() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  approvals  } = data;

  return (
    <div className="p-6 flex flex-col gap-8 animate-fadeIn max-w-[1200px] mx-auto w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <CheckSquare size={24} className="text-amber-500" /> Pending Approvals
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">Review and sign off on requirements, deliverables, and change requests.</p>
        </div>
        <div className="flex bg-[var(--color-bg-secondary)] rounded-lg p-1 border" style={{ borderColor: 'var(--color-border)' }}>
          <button className="px-4 py-1.5 rounded-md bg-[var(--color-bg-card)] text-xs font-bold shadow-sm text-[var(--color-text-primary)]">Pending</button>
          <button className="px-4 py-1.5 rounded-md text-xs font-bold text-[var(--color-text-muted)]">History</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {approvals.map(approval => (
          <div key={approval.id} className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col relative" style={{ borderColor: 'var(--color-border)' }}>
            
            {/* Priority Indicator Line */}
            <div className={`absolute left-0 top-6 bottom-6 w-1 rounded-r-md ${approval.priority === 'Critical' ? 'bg-rose-500' : approval.priority === 'High' ? 'bg-amber-500' : 'bg-blue-500'}`}></div>

            <div className="pl-4">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">{approval.type} Approval</span>
                  <h3 className="text-base font-bold text-[var(--color-text-primary)] mt-1">{approval.title}</h3>
                </div>
                <div className="flex flex-col items-end">
                  <span className={`text-[9px] font-bold uppercase tracking-wider ${approval.priority === 'Critical' ? 'text-rose-500' : approval.priority === 'High' ? 'text-amber-500' : 'text-blue-500'}`}>
                    {approval.priority} Priority
                  </span>
                  <span className="flex items-center gap-1 text-[10px] font-bold text-[var(--color-text-secondary)] mt-1">
                    <Clock size={10} /> Due: {approval.dueDate}
                  </span>
                </div>
              </div>

              <p className="text-sm text-[var(--color-text-secondary)] mb-6">{approval.desc}</p>

              <div className="p-3 rounded-md border bg-[var(--color-bg-secondary)] mb-6 flex items-center justify-between" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex items-center gap-2">
                  <FileText size={14} className="text-[var(--color-accent-teal)]" />
                  <span className="text-xs font-medium text-[var(--color-text-primary)]">Supporting Document Attached</span>
                </div>
                <Button variant="ghost" size="sm" className="text-[10px] h-6 px-2 border bg-[var(--color-bg-card)] text-[var(--color-text-primary)]" style={{ borderColor: 'var(--color-border)' }}>View</Button>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <Button variant="primary" className="w-full bg-[var(--color-accent-teal)] hover:bg-[var(--color-accent-teal)]/90 border-none flex items-center justify-center gap-2 text-black">
                  <Check size={16} /> Approve
                </Button>
                <div className="flex w-full gap-3">
                  <Button variant="ghost" className="w-full flex-1 border bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white flex items-center justify-center gap-2" style={{ borderColor: 'transparent' }}>
                    <X size={16} /> Reject
                  </Button>
                  <Button variant="ghost" className="w-full flex-1 border bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] flex items-center justify-center gap-2" style={{ borderColor: 'var(--color-border)' }}>
                    <AlertTriangle size={16} /> Request Changes
                  </Button>
                </div>
              </div>
            </div>
            
          </div>
        ))}
      </div>
    </div>
  );
}
