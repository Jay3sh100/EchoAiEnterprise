import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { ShieldCheck, PlayCircle, Target, ShieldAlert, CheckCircle2, AlertTriangle, BrainCircuit } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function QAReleaseAndRegression() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  regression, releaseReadiness  } = data;

  return (
    <div className="p-6 flex flex-col gap-6 animate-fadeIn max-w-7xl mx-auto w-full h-full">
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Release Readiness Panel */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <ShieldCheck size={18} /> Release Readiness
          </h2>
          
          <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-6 relative overflow-hidden" style={{ borderColor: 'var(--color-border)' }}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-accent-violet)] opacity-10 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="flex items-center justify-between relative z-10">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-1">AI Deployment Confidence</span>
                <div className="flex items-end gap-2">
                  <span className="text-4xl font-bold text-[var(--color-accent-violet)]">{releaseReadiness.deploymentConfidence}%</span>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border mb-1.5 ${releaseReadiness.aiStatus === 'Ready' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'}`}>
                    {releaseReadiness.aiStatus}
                  </span>
                </div>
              </div>
              <Button variant="primary" size="sm" className="bg-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/90 border-none" icon={<CheckCircle2 size={14}/>}>Approve Release</Button>
            </div>

            <div className="grid grid-cols-2 gap-4 relative z-10">
              {[
                { label: 'Testing Complete', value: `${releaseReadiness.testingComplete}%` },
                { label: 'Critical Bugs', value: releaseReadiness.criticalBugs, alert: releaseReadiness.criticalBugs > 0 },
                { label: 'Requirement Cov', value: `${releaseReadiness.reqCoverage}%` },
                { label: 'Regression Cov', value: `${releaseReadiness.regCoverage}%` },
                { label: 'Decision Cov', value: `${releaseReadiness.decCoverage}%` },
                { label: 'UAT Status', value: releaseReadiness.uatStatus }
              ].map((metric, i) => (
                <div key={i} className="flex justify-between items-center p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">{metric.label}</span>
                  <span className={`text-xs font-bold ${metric.alert ? 'text-rose-500 flex items-center gap-1' : 'text-[var(--color-text-primary)]'}`}>
                    {metric.alert && <AlertTriangle size={10} />} {metric.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Regression Center */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <Target size={18} /> Regression Center
          </h2>

          <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-6 h-full" style={{ borderColor: 'var(--color-border)' }}>
            
            <div className="flex items-center gap-4 border-b pb-4" style={{ borderColor: 'var(--color-border)' }}>
              <div className="w-16 h-16 rounded-full border-4 flex items-center justify-center shrink-0" style={{ borderColor: 'var(--color-accent-teal)' }}>
                <span className="text-sm font-bold text-[var(--color-text-primary)]">{regression.coverage}%</span>
              </div>
              <div className="flex flex-col gap-1 flex-1">
                <span className="text-xs font-bold text-[var(--color-text-primary)]">Total Cases: {regression.total}</span>
                <div className="flex gap-3 text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                  <span className="text-emerald-500">{regression.passed} Pass</span>
                  <span className="text-rose-500">{regression.failed} Fail</span>
                  <span className="text-amber-500">{regression.pending} Pend</span>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="bg-[var(--color-bg-secondary)] border shrink-0" style={{ borderColor: 'var(--color-border)' }} icon={<PlayCircle size={14}/>}>Run All</Button>
            </div>

            <div className="flex-1 flex flex-col gap-3">
              <h3 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Regression Matrix</h3>
              {regression.matrix.map((mod, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-[var(--color-text-primary)]">{mod.feature}</span>
                    <span className="text-[9px] font-medium text-[var(--color-text-muted)]">Owner: {mod.owner}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-24 h-1.5 rounded-full bg-[var(--color-bg-primary)] overflow-hidden">
                      <div className="h-full bg-[var(--color-accent-teal)] rounded-full" style={{ width: `${mod.coverage}%` }}></div>
                    </div>
                    <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${mod.status === 'Passed' ? 'text-emerald-500 bg-emerald-500/10' : mod.status === 'Failed' ? 'text-rose-500 bg-rose-500/10' : 'text-amber-500 bg-amber-500/10'}`}>
                      {mod.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
