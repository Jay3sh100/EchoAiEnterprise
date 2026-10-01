import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Lightbulb, AlertTriangle, ShieldCheck, Zap, X, UserPlus, Clock } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function ExecutiveRecommendations() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  recommendations, aiAlerts  } = data;

  return (
    <div className="p-6 flex flex-col gap-8 animate-fadeIn max-w-[1400px] mx-auto w-full">
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Critical AI Alerts (Full View) */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <AlertTriangle size={18} className="text-rose-500" /> Critical AI Alerts
          </h2>
          <p className="text-sm text-[var(--color-text-muted)] -mt-2 mb-2">
            PIE has identified the following severe risks requiring immediate executive intervention.
          </p>

          <div className="flex flex-col gap-4">
            {aiAlerts.map(alert => (
              <div key={alert.id} className="p-6 rounded-[var(--radius-lg)] border bg-rose-500/5 relative overflow-hidden" style={{ borderColor: 'var(--color-border)' }}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500 opacity-10 rounded-full blur-2xl pointer-events-none"></div>
                
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500 px-2 py-0.5 rounded border border-rose-500/20 bg-rose-500/10 mb-2 inline-block">
                      {alert.priority} Priority Alert
                    </span>
                    <h3 className="text-base font-bold text-[var(--color-text-primary)]">{alert.title}</h3>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] font-bold text-[var(--color-text-muted)] uppercase tracking-wider">AI Confidence</span>
                    <span className="text-sm font-bold text-[var(--color-accent-violet)]">{alert.confidence}%</span>
                  </div>
                </div>

                <div className="flex flex-col gap-3 relative z-10 mb-6">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Reason</span>
                    <p className="text-sm font-medium text-[var(--color-text-primary)]">{alert.reason}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Evidence</span>
                    <p className="text-sm text-[var(--color-text-secondary)] italic">"{alert.evidence}"</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t relative z-10 mb-6" style={{ borderColor: 'var(--color-border)' }}>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] block mb-1">Affected</span>
                    <span className="text-xs font-bold text-[var(--color-text-primary)]">{alert.projects}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] block mb-1">Business Impact</span>
                    <span className="text-xs font-bold text-rose-500">{alert.impact}</span>
                  </div>
                  <div className="md:col-span-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] block mb-1">Owner</span>
                    <span className="text-xs font-bold text-[var(--color-text-primary)]">{alert.owner}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 relative z-10">
                  <Button variant="primary" className="flex-1 bg-rose-500 hover:bg-rose-600 border-none">
                    {alert.action}
                  </Button>
                  <Button variant="ghost" className="bg-[var(--color-bg-primary)] border text-[var(--color-text-muted)] hover:text-rose-500" style={{ borderColor: 'var(--color-border)' }}>
                    Dismiss
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Executive Recommendations */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <Lightbulb size={18} className="text-[var(--color-accent-teal)]" /> Executive Recommendations
          </h2>
          <p className="text-sm text-[var(--color-text-muted)] -mt-2 mb-2">
            AI-generated actions designed to improve portfolio health, reduce costs, and accelerate delivery.
          </p>

          <div className="flex flex-col gap-4">
            {recommendations.map(rec => (
              <div key={rec.id} className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col relative overflow-hidden" style={{ borderColor: 'var(--color-border)' }}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-accent-teal)] opacity-5 rounded-full blur-2xl pointer-events-none"></div>

                <div className="flex justify-between items-start mb-4 relative z-10">
                  <div>
                    <h3 className="text-base font-bold text-[var(--color-text-primary)] mb-1">{rec.title}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-accent-teal)]">{rec.priority} Priority</span>
                      <span className="w-1 h-1 rounded-full bg-[var(--color-border)]"></span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">{rec.projects}</span>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[var(--color-accent-violet)]/10 flex items-center justify-center shrink-0 border border-[var(--color-accent-violet)]/20">
                    <span className="text-xs font-bold text-[var(--color-accent-violet)]">{rec.confidence}%</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6 relative z-10">
                  <div className="flex flex-col gap-1 p-3 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] flex items-center gap-1"><ShieldCheck size={10} /> Impact</span>
                    <span className="text-xs font-bold text-emerald-500">{rec.impact}</span>
                  </div>
                  <div className="flex flex-col gap-1 p-3 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] flex items-center gap-1"><Zap size={10} /> ROI</span>
                    <span className="text-xs font-bold text-emerald-500">{rec.roi}</span>
                  </div>
                  <div className="flex flex-col gap-1 p-3 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border md:col-span-1 col-span-2" style={{ borderColor: 'var(--color-border)' }}>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] flex items-center gap-1"><Clock size={10} /> Time Saved</span>
                    <span className="text-xs font-bold text-[var(--color-text-primary)]">{rec.timeSaved}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-auto relative z-10 pt-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
                  <Button variant="primary" size="sm" className="flex-1 bg-[var(--color-accent-teal)] hover:bg-[var(--color-accent-teal)]/90 border-none text-black flex items-center justify-center gap-2">
                    <ShieldCheck size={14} /> Approve Action
                  </Button>
                  <Button variant="ghost" size="sm" className="bg-[var(--color-bg-primary)] border text-[var(--color-text-primary)] hover:text-[var(--color-accent-teal)] flex items-center justify-center gap-2" style={{ borderColor: 'var(--color-border)' }}>
                    <UserPlus size={14} /> Assign
                  </Button>
                  <Button variant="ghost" size="sm" className="bg-[var(--color-bg-primary)] border text-[var(--color-text-muted)] hover:text-rose-500 w-10 p-0 flex items-center justify-center" style={{ borderColor: 'var(--color-border)' }}>
                    <X size={14} />
                  </Button>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
