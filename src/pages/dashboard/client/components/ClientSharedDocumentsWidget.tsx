import React from 'react';
import { FileText, Download } from 'lucide-react';
import { useDashboardData } from '../../../../context/DashboardDataContext';

export default function ClientSharedDocumentsWidget() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  documents  } = data;

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center justify-between">
        <span className="flex items-center gap-2"><FileText size={18} className="text-[var(--color-accent-violet)]" /> Shared Documents</span>
        <span className="text-xs font-medium text-[var(--color-text-muted)] cursor-pointer hover:text-[var(--color-text-primary)]">View All</span>
      </h2>
      <div className="flex flex-col gap-3">
        {documents.map((doc: any) => (
          <div key={doc.id} className="p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)] flex items-center justify-between group hover:border-[var(--color-accent-violet)]/50 transition-colors" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-[var(--color-bg-secondary)] flex items-center justify-center">
                <FileText size={14} className="text-[var(--color-text-muted)]" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[var(--color-text-primary)]">{doc.name}</h4>
                <span className="text-[9px] text-[var(--color-text-muted)]">{doc.date} • {doc.version}</span>
              </div>
            </div>
            <button className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors p-2">
              <Download size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
