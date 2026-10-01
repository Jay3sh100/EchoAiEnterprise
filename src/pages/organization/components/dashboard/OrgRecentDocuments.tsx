import React from 'react';
import { FileText, Download, Eye } from 'lucide-react';

interface Document {
  name: string;
  type: string;
  by: string;
  date: string;
  project: string;
}

interface OrgRecentDocumentsProps {
  data: Document[];
}

export default function OrgRecentDocuments({ data }: OrgRecentDocumentsProps) {
  return (
    <div className="bg-[var(--color-bg-card)] border border-white/5 rounded-3xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <FileText size={20} className="text-[var(--color-accent-teal)]" />
        <h2 className="text-xl font-bold text-white tracking-tight">Recent AI Documents</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.map((doc, idx) => (
          <div key={idx} className="bg-white/5 border border-white/5 rounded-2xl p-5 hover:border-white/20 transition-colors group">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                <FileText size={20} className="text-white" />
              </div>
              <span className="text-xs font-bold px-2 py-1 bg-black/40 text-[var(--color-text-muted)] rounded-md border border-white/10">
                {doc.type}
              </span>
            </div>
            
            <h3 className="font-bold text-white mb-1 group-hover:text-[var(--color-accent-teal)] transition-colors line-clamp-1">{doc.name}</h3>
            <p className="text-xs text-[var(--color-text-secondary)] mb-4 line-clamp-1">{doc.project}</p>
            
            <div className="flex justify-between items-center text-xs text-[var(--color-text-muted)] font-medium mb-4 pb-4 border-b border-white/5">
              <span>{doc.by}</span>
              <span>{doc.date}</span>
            </div>

            <div className="flex items-center gap-2">
              <button className="flex-1 py-2 rounded-lg bg-[var(--color-accent-teal)]/10 text-[var(--color-accent-teal)] hover:bg-[var(--color-accent-teal)] hover:text-black text-sm font-medium transition-colors flex justify-center items-center gap-1.5">
                <Eye size={14} /> View
              </button>
              <button className="w-9 h-9 rounded-lg bg-white/5 text-white hover:bg-white/20 flex items-center justify-center shrink-0 transition-colors">
                <Download size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
