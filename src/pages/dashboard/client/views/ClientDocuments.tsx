import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { FileText, Download, Eye, Search, Filter } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function ClientDocuments() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  documents  } = data;

  return (
    <div className="p-6 flex flex-col gap-8 animate-fadeIn max-w-[1200px] mx-auto w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <FileText size={24} className="text-[var(--color-accent-violet)]" /> Document Library
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">Access requirements, contracts, and shared files safely.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <input type="text" placeholder="Search documents..." className="bg-[var(--color-bg-card)] border text-xs px-3 py-2 pl-8 rounded-lg w-64 text-[var(--color-text-primary)]" style={{ borderColor: 'var(--color-border)' }} />
            <Search size={14} className="absolute left-2.5 top-2.5 text-[var(--color-text-muted)]" />
          </div>
          <Button variant="ghost" size="sm" className="bg-[var(--color-bg-card)] border text-[var(--color-text-primary)] flex items-center gap-2" style={{ borderColor: 'var(--color-border)' }}>
            <Filter size={14} /> Filter
          </Button>
        </div>
      </div>

      <div className="bg-[var(--color-bg-card)] border rounded-[var(--radius-lg)] overflow-hidden" style={{ borderColor: 'var(--color-border)' }}>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[var(--color-bg-secondary)] border-b text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]" style={{ borderColor: 'var(--color-border)' }}>
              <th className="p-4 font-bold">Document Name</th>
              <th className="p-4 font-bold">Category</th>
              <th className="p-4 font-bold">Version</th>
              <th className="p-4 font-bold">Date Shared</th>
              <th className="p-4 font-bold">Status</th>
              <th className="p-4 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {documents.map(doc => (
              <tr key={doc.id} className="border-b last:border-b-0 hover:bg-[var(--color-bg-secondary)]/50 transition-colors group" style={{ borderColor: 'var(--color-border)' }}>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <FileText size={16} className="text-[var(--color-text-muted)] group-hover:text-[var(--color-accent-violet)] transition-colors" />
                    <span className="text-sm font-bold text-[var(--color-text-primary)]">{doc.name}</span>
                  </div>
                </td>
                <td className="p-4">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded border bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                    {doc.category}
                  </span>
                </td>
                <td className="p-4 text-xs text-[var(--color-text-secondary)]">{doc.version}</td>
                <td className="p-4 text-xs text-[var(--color-text-secondary)]">{doc.date}</td>
                <td className="p-4">
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${doc.status === 'Approved' || doc.status === 'Signed' ? 'text-emerald-500' : 'text-amber-500'}`}>
                    {doc.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex justify-end gap-2">
                    <button className="w-8 h-8 rounded flex items-center justify-center border bg-[var(--color-bg-primary)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-accent-violet)] transition-colors" style={{ borderColor: 'var(--color-border)' }}>
                      <Eye size={14} />
                    </button>
                    <button className="w-8 h-8 rounded flex items-center justify-center border bg-[var(--color-bg-primary)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-accent-violet)] transition-colors" style={{ borderColor: 'var(--color-border)' }}>
                      <Download size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
