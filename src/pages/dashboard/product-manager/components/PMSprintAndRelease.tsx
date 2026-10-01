import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { PlayCircle, ShieldCheck, Rocket, AlertTriangle, ShieldAlert, Sparkles, BrainCircuit } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function PMSprintAndRelease() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  sprint, release  } = data;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeIn">
      {/* SECTION 5: Sprint Planning */}
      <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
            <PlayCircle size={16} /> Sprint Planning
          </h2>
          <Button variant="ghost" size="sm">View Sprint Board</Button>
        </div>

        <div className="flex flex-col gap-4">
          <div className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
            <h3 className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--color-text-muted)' }}>Sprint Goal</h3>
            <p className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>{sprint.goal}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-[var(--radius-md)] border" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-primary)' }}>
              <span className="text-[10px] uppercase font-bold text-[var(--color-text-muted)]">Velocity (Last 3)</span>
              <p className="text-xl font-bold mt-1 text-[var(--color-accent-teal)]">{sprint.velocity} pts</p>
            </div>
            <div className="p-3 rounded-[var(--radius-md)] border" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-primary)' }}>
              <span className="text-[10px] uppercase font-bold text-[var(--color-text-muted)]">Blocked Items</span>
              <p className="text-xl font-bold mt-1 text-rose-500">{sprint.blocked}</p>
            </div>
          </div>

          <div className="p-4 rounded-[var(--radius-md)] border border-[var(--color-accent-violet)]/30 bg-[var(--color-accent-violet)]/5">
            <div className="flex items-start gap-3">
              <BrainCircuit size={16} className="text-[var(--color-accent-violet)] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider mb-1 text-[var(--color-accent-violet)]">AI Sprint Recommendation</h3>
                <p className="text-xs font-medium leading-relaxed" style={{ color: 'var(--color-text-primary)' }}>{sprint.aiRecs}</p>
              </div>
            </div>
            <div className="mt-3 flex justify-end">
              <Button variant="primary" size="sm" className="bg-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/90 border-none">
                Generate Next Sprint Plan
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 6: Release Center */}
      <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col relative overflow-hidden" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-accent-teal)] opacity-5 rounded-full blur-2xl pointer-events-none"></div>
        
        <div className="flex items-center justify-between mb-4 relative z-10">
          <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
            <Rocket size={16} /> Release Center <span className="px-2 py-0.5 rounded bg-[var(--color-bg-secondary)] border text-xs font-bold" style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}>{release.version}</span>
          </h2>
          <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded ${release.readinessScore > 80 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
            Score: {release.readinessScore}%
          </span>
        </div>

        <div className="flex flex-col gap-4 relative z-10">
          <div className="grid grid-cols-4 gap-2">
            <div className="p-3 rounded border text-center flex flex-col justify-center" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}>
              <span className="text-lg font-bold text-[var(--color-text-primary)]">{release.pendingFeatures}</span>
              <span className="text-[9px] uppercase font-bold text-[var(--color-text-muted)] mt-1">Pending<br/>Features</span>
            </div>
            <div className="p-3 rounded border text-center flex flex-col justify-center" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}>
              <span className="text-lg font-bold text-amber-500">{release.pendingTesting}</span>
              <span className="text-[9px] uppercase font-bold text-[var(--color-text-muted)] mt-1">In<br/>Testing</span>
            </div>
            <div className="p-3 rounded border text-center flex flex-col justify-center" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}>
              <span className="text-lg font-bold text-blue-500">{release.pendingApprovals}</span>
              <span className="text-[9px] uppercase font-bold text-[var(--color-text-muted)] mt-1">Pending<br/>Approval</span>
            </div>
            <div className="p-3 rounded border text-center flex flex-col justify-center" style={{ borderColor: 'rose-500/30', background: 'rose-500/5' }}>
              <span className="text-lg font-bold text-rose-500">{release.knownRisks}</span>
              <span className="text-[9px] uppercase font-bold text-[var(--color-text-muted)] mt-1">Known<br/>Risks</span>
            </div>
          </div>

          <div className="p-4 rounded-[var(--radius-md)] border border-emerald-500/30 bg-emerald-500/5 mt-auto">
            <div className="flex items-start gap-3">
              <Sparkles size={16} className="text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider mb-1 text-emerald-500">AI Go/No-Go Recommendation</h3>
                <p className="text-xs font-medium leading-relaxed" style={{ color: 'var(--color-text-primary)' }}>{release.aiGoNoGo}</p>
              </div>
            </div>
            <div className="mt-3 flex justify-end gap-2">
              <Button variant="ghost" size="sm">View Risk Report</Button>
              <Button variant="primary" size="sm" className="bg-emerald-600 hover:bg-emerald-500 border-none text-white">
                Request Approvals
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
