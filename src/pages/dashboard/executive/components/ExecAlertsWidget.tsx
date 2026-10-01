import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import Button from '../../../../components/ui/Button';

export default function ExecAlertsWidget() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  aiAlerts  } = data;

  return (
    <div className="p-6 rounded-[var(--radius-lg)] border bg-rose-500/5 relative overflow-hidden" style={{ borderColor: 'var(--color-border)' }}>
      <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500 opacity-10 rounded-full blur-2xl pointer-events-none"></div>
      
      <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 text-rose-500 mb-4 relative z-10">
        <AlertTriangle size={16} /> Action Required: Critical Business Risks
      </h2>
      
      <div className="flex flex-col gap-4 relative z-10">
        {aiAlerts.map(alert => (
          <div key={alert.id} className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)] flex flex-col md:flex-row md:items-center justify-between gap-4" style={{ borderColor: 'var(--color-border)' }}>
            <div>
              <h3 className="text-sm font-bold text-[var(--color-text-primary)] mb-1">{alert.title}</h3>
              <p className="text-xs text-[var(--color-text-secondary)]">{alert.reason}</p>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded border bg-[var(--color-bg-primary)] text-[var(--color-text-muted)]" style={{ borderColor: 'var(--color-border)' }}>Project: {alert.projects}</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500">Impact: {alert.impact}</span>
              </div>
            </div>
            <Button variant="primary" size="sm" className="shrink-0 bg-[var(--color-accent-teal)] hover:bg-[var(--color-accent-teal)]/90 border-none text-xs text-black">
              {alert.action}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
