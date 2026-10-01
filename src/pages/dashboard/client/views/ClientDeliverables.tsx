import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Package, Download, FileText, CheckCircle2 } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function ClientDeliverables() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  deliverables  } = data;

  return (
    <div className="p-6 flex flex-col gap-8 animate-fadeIn max-w-[1200px] mx-auto w-full">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
          <Package size={24} className="text-emerald-500" /> Deliverables & Releases
        </h1>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">Access completed milestones, beta builds, and production releases.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {deliverables.map(item => (
          <div key={item.id} className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4" style={{ borderColor: 'var(--color-border)' }}>
            
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                  <Package size={20} className="text-emerald-500" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[var(--color-text-primary)]">{item.name}</h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">v{item.version}</span>
                    <span className="w-1 h-1 rounded-full bg-[var(--color-border)]"></span>
                    <span className="text-[10px] text-[var(--color-text-secondary)]">{item.category}</span>
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border bg-emerald-500/10 text-emerald-500 border-emerald-500/20 flex items-center gap-1">
                <CheckCircle2 size={10} /> {item.status}
              </span>
            </div>

            <p className="text-sm text-[var(--color-text-primary)] leading-relaxed">
              {item.desc}
            </p>

            <div className="flex items-center justify-between text-xs text-[var(--color-text-muted)] bg-[var(--color-bg-secondary)] p-3 rounded-md border" style={{ borderColor: 'var(--color-border)' }}>
              <span className="font-semibold">Release Date:</span>
              <span>{item.releaseDate}</span>
            </div>

            <div className="flex items-center gap-3 pt-4 mt-auto border-t" style={{ borderColor: 'var(--color-border)' }}>
              <Button variant="primary" className="flex-1 bg-[var(--color-accent-teal)] hover:bg-[var(--color-accent-teal)]/90 border-none flex items-center justify-center gap-2 text-black">
                <Download size={16} /> Download Build
              </Button>
              <Button variant="ghost" className="flex-1 border bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] flex items-center justify-center gap-2" style={{ borderColor: 'var(--color-border)' }}>
                <FileText size={16} /> View Notes
              </Button>
            </div>
            
          </div>
        ))}
      </div>
    </div>
  );
}
