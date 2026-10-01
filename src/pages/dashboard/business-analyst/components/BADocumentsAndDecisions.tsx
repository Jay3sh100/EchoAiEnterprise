import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { FileText, Download, Share2, HelpCircle, Check, X, AlertCircle } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function BADocumentsAndDecisions() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  documentStudio, pendingDecisions  } = data;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeIn">
      {/* SECTION 8: Document Studio */}
      <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col h-full" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--color-text-secondary)' }}>Document Studio</h2>
          <Button variant="ghost" size="sm">Generate New</Button>
        </div>
        
        <div className="flex flex-col gap-3">
          {documentStudio.map(doc => (
            <div key={doc.id} className="p-4 rounded-[var(--radius-md)] border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors hover:bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[var(--color-bg-primary)] border" style={{ borderColor: 'var(--color-border)' }}>
                  <FileText size={18} className="text-[var(--color-accent-teal)]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>{doc.title}</h3>
                  <div className="flex items-center gap-2 mt-1 text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider font-bold">
                    <span>{doc.type}</span>
                    <span>•</span>
                    <span className={doc.status === 'Approved' ? 'text-emerald-500' : doc.status === 'Draft' ? 'text-amber-500' : 'text-blue-500'}>{doc.status}</span>
                    <span>•</span>
                    <span>{doc.version}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button variant="ghost" size="sm" icon={<Download size={14} />} />
                <Button variant="ghost" size="sm" icon={<Share2 size={14} />} />
                <Button variant="secondary" size="sm">Open</Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 9: Pending Decisions */}
      <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col h-full" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
            <HelpCircle size={16} /> Pending Decisions
          </h2>
          <span className="px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-500 text-xs font-bold">{pendingDecisions.length}</span>
        </div>
        
        <div className="flex flex-col gap-4">
          {pendingDecisions.map(dec => (
            <div key={dec.id} className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-3 bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
              <div className="flex justify-between items-start">
                <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>{dec.title}</h3>
                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${dec.priority === 'Critical' ? 'bg-rose-500/10 text-rose-500' : 'bg-amber-500/10 text-amber-500'}`}>
                  {dec.priority}
                </span>
              </div>
              
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[var(--color-text-muted)]">
                <p>Owner: <span className="font-medium text-[var(--color-text-primary)]">{dec.owner}</span></p>
                <p>Due: <span className="font-medium text-[var(--color-text-primary)]">{dec.dueDate}</span></p>
                <p>Source: <span className="font-medium text-[var(--color-text-primary)]">{dec.source}</span></p>
              </div>
              
              <div className="flex items-center gap-2 mt-2 pt-3 border-t" style={{ borderColor: 'var(--color-border)' }}>
                <Button variant="ghost" size="sm" className="text-emerald-500 hover:bg-emerald-500/10" icon={<Check size={14} />}>Approve</Button>
                <Button variant="ghost" size="sm" className="text-rose-500 hover:bg-rose-500/10" icon={<X size={14} />}>Reject</Button>
                <div className="flex-1" />
                <Button variant="secondary" size="sm">Details</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
