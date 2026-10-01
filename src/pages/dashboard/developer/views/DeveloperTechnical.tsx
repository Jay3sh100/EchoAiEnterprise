import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { BookOpen, Search, BrainCircuit, FileText, Database, Server } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function DeveloperTechnical() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  techDocs  } = data;

  return (
    <div className="p-6 flex flex-col gap-6 animate-fadeIn max-w-7xl mx-auto w-full h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-[var(--color-text-primary)]">Technical Knowledge Center</h2>
        
        <div className="flex items-center gap-2">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search architecture & docs..." 
              className="w-64 bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-sm)] py-1.5 pl-8 pr-3 text-xs focus:outline-none focus:border-[var(--color-accent-teal)] transition-colors text-[var(--color-text-primary)]"
            />
            <Search size={14} className="absolute left-2.5 top-2 text-[var(--color-text-muted)]" />
          </div>
          <Button variant="primary" size="sm" className="bg-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/90 border-none" icon={<BrainCircuit size={14}/>}>
            Ask Docs
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {techDocs.map(doc => (
          <div key={doc.id} className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] hover:border-[var(--color-accent-teal)]/50 transition-colors cursor-pointer group flex flex-col" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-lg bg-[var(--color-bg-secondary)] border flex items-center justify-center text-[var(--color-text-secondary)] group-hover:text-[var(--color-accent-teal)] transition-colors" style={{ borderColor: 'var(--color-border)' }}>
                {doc.type === 'Architecture' ? <Server size={20} /> : doc.type === 'Database' ? <Database size={20} /> : <FileText size={20} />}
              </div>
              <span className="text-[9px] uppercase font-bold text-[var(--color-text-muted)]">{doc.updated}</span>
            </div>
            <h3 className="text-sm font-bold text-[var(--color-text-primary)] mb-1">{doc.title}</h3>
            <p className="text-[10px] uppercase font-bold tracking-wider text-[var(--color-text-secondary)] mb-4">{doc.type}</p>
            
            <div className="mt-auto flex justify-between items-center pt-3 border-t" style={{ borderColor: 'var(--color-border)' }}>
              <Button variant="ghost" size="sm" className="text-xs h-7 px-2">Read</Button>
              <Button variant="ghost" size="sm" className="text-[10px] h-7 px-2 text-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/10" icon={<BrainCircuit size={12}/>}>Explain</Button>
            </div>
          </div>
        ))}

        {/* Create New Card */}
        <div className="p-5 rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border)] bg-[var(--color-bg-primary)] hover:bg-[var(--color-bg-secondary)] transition-colors cursor-pointer flex flex-col items-center justify-center text-center opacity-60 hover:opacity-100 min-h-[180px]">
          <BookOpen size={24} className="text-[var(--color-text-muted)] mb-3" />
          <h3 className="text-sm font-bold text-[var(--color-text-secondary)]">Create Technical Doc</h3>
          <p className="text-xs text-[var(--color-text-muted)] mt-1">Add notes or API specs</p>
        </div>
      </div>
    </div>
  );
}
