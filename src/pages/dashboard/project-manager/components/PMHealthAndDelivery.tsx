import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Activity, ShieldAlert, CheckSquare, Target, Clock, BrainCircuit, Rocket } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function PMHealthAndDelivery() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  healthOverview, deliverySummary  } = data;

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      {/* SECTION 1: PROJECT HEALTH OVERVIEW */}
      <div className="p-6 rounded-[var(--radius-lg)] border relative overflow-hidden" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-emerald-500 opacity-5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="flex flex-col md:flex-row gap-6 relative z-10">
          <div className="md:w-1/3 flex flex-col justify-center items-center p-6 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] text-center" style={{ borderColor: 'var(--color-border)' }}>
            <h2 className="text-sm font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--color-text-secondary)' }}>Project Health</h2>
            <div className="relative inline-flex items-center justify-center w-32 h-32 mb-2">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="56" fill="transparent" stroke="var(--color-bg-primary)" strokeWidth="12" />
                <circle cx="64" cy="64" r="56" fill="transparent" stroke={healthOverview.overallScore >= 80 ? 'var(--color-accent-teal)' : 'var(--color-error)'} strokeWidth="12" strokeDasharray="351.8" strokeDashoffset={351.8 - (351.8 * healthOverview.overallScore) / 100} className="transition-all duration-1000 ease-out" strokeLinecap="round" />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-[var(--color-text-primary)]">{healthOverview.overallScore}%</span>
              </div>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${healthOverview.overallScore >= 80 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
              {healthOverview.status}
            </span>
          </div>

          <div className="md:w-2/3 flex flex-col gap-4">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { label: 'Timeline Health', value: healthOverview.timelineHealth, icon: <Clock size={14}/> },
                { label: 'Requirement Stability', value: healthOverview.requirementStability, icon: <CheckSquare size={14}/> },
                { label: 'Risk Health', value: healthOverview.riskLevel, icon: <ShieldAlert size={14}/> },
                { label: 'Team Velocity', value: healthOverview.teamVelocity, icon: <Activity size={14}/> },
                { label: 'Quality Health', value: healthOverview.qualityHealth, icon: <Target size={14}/> },
                { label: 'Stakeholder Alignment', value: healthOverview.stakeholderAlignment, icon: <Target size={14}/> }
              ].map((metric, i) => (
                <div key={i} className="p-3 rounded border bg-[var(--color-bg-primary)] flex flex-col" style={{ borderColor: 'var(--color-border)' }}>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-secondary)] mb-2">
                    {metric.icon} {metric.label}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 rounded-full bg-[var(--color-bg-secondary)] overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${metric.value}%`, background: metric.value >= 80 ? 'var(--color-accent-teal)' : metric.value >= 60 ? 'var(--color-accent-violet)' : 'var(--color-error)' }} />
                    </div>
                    <span className="text-xs font-bold text-[var(--color-text-primary)]">{metric.value}%</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-auto p-4 rounded-[var(--radius-md)] border border-[var(--color-accent-violet)]/30 bg-[var(--color-accent-violet)]/5">
              <div className="flex items-start gap-3">
                <BrainCircuit size={16} className="text-[var(--color-accent-violet)] mt-0.5 shrink-0" />
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider mb-1 text-[var(--color-accent-violet)]">AI Explanation</h3>
                  <div className="text-sm font-medium leading-relaxed text-[var(--color-text-primary)] whitespace-pre-line">
                    {healthOverview.aiExplanation}
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-2 mt-3">
                <Button variant="ghost" size="sm" className="text-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/10">Ask AI Why?</Button>
                <Button variant="secondary" size="sm">View Details</Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: DELIVERY SUMMARY */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Sprint Progress */}
        <div className="p-4 rounded-[var(--radius-md)] border flex flex-col" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
          <h3 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-secondary)] mb-3 flex items-center gap-2">
            <Activity size={14} /> Sprint Progress
          </h3>
          <p className="text-sm font-bold text-[var(--color-text-primary)] mb-1">{deliverySummary.sprint.name}</p>
          <p className="text-xs text-[var(--color-text-muted)] mb-3 line-clamp-1">{deliverySummary.sprint.goal}</p>
          <div className="flex justify-between items-center text-xs mb-1">
            <span className="font-bold text-[var(--color-accent-teal)]">{deliverySummary.sprint.completedTasks} Done</span>
            <span className="text-[var(--color-text-muted)]">{deliverySummary.sprint.remainingTasks} Left</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-[var(--color-bg-secondary)] overflow-hidden mb-3">
            <div className="h-full bg-[var(--color-accent-teal)] rounded-full" style={{ width: `${(deliverySummary.sprint.completedTasks / (deliverySummary.sprint.completedTasks + deliverySummary.sprint.remainingTasks)) * 100}%` }} />
          </div>
          <div className="mt-auto text-[10px] font-bold uppercase text-[var(--color-text-secondary)]">Velocity: {deliverySummary.sprint.velocity} pts</div>
        </div>

        {/* Timeline Status */}
        <div className="p-4 rounded-[var(--radius-md)] border flex flex-col" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
          <h3 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-secondary)] mb-3 flex items-center gap-2">
            <Clock size={14} /> Timeline Status
          </h3>
          <div className="flex flex-col gap-2 mb-3">
            <div className="flex justify-between items-center p-2 rounded bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
              <span className="text-xs text-[var(--color-text-muted)]">Planned</span>
              <span className="text-xs font-bold text-[var(--color-text-primary)]">{deliverySummary.timeline.plannedDate}</span>
            </div>
            <div className="flex justify-between items-center p-2 rounded bg-amber-500/5 border border-amber-500/20">
              <span className="text-xs text-amber-500/80">Expected</span>
              <span className="text-xs font-bold text-amber-500">{deliverySummary.timeline.expectedDate}</span>
            </div>
          </div>
          <div className="mt-auto flex items-center gap-2 text-xs font-bold text-rose-500 bg-rose-500/10 p-2 rounded">
            <ShieldAlert size={14} /> {deliverySummary.timeline.delayPrediction} Days Delay Predicted
          </div>
        </div>

        {/* Milestone Progress */}
        <div className="p-4 rounded-[var(--radius-md)] border flex flex-col" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
          <h3 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-secondary)] mb-3 flex items-center gap-2">
            <Target size={14} /> Milestones
          </h3>
          <div className="flex flex-col gap-2 flex-1">
            {deliverySummary.milestones.upcoming.slice(0,2).map((m, i) => (
              <div key={`u-${i}`} className="flex items-center gap-2 text-xs">
                <div className="w-2 h-2 rounded-full border-2 border-[var(--color-accent-violet)] shrink-0"></div>
                <span className="font-medium text-[var(--color-text-primary)] truncate">{m}</span>
              </div>
            ))}
            <div className="w-full h-px bg-[var(--color-border)] my-1"></div>
            {deliverySummary.milestones.completed.slice(0,2).map((m, i) => (
              <div key={`c-${i}`} className="flex items-center gap-2 text-xs">
                <CheckSquare size={12} className="text-emerald-500 shrink-0" />
                <span className="font-medium text-[var(--color-text-muted)] line-through truncate">{m}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Release Confidence */}
        <div className="p-4 rounded-[var(--radius-md)] border flex flex-col items-center justify-center text-center relative overflow-hidden" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
          <BrainCircuit size={64} className="absolute -bottom-4 -right-4 text-[var(--color-accent-violet)] opacity-10" />
          <h3 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-secondary)] mb-1">
            Release Confidence
          </h3>
          <div className="text-4xl font-bold my-2 text-[var(--color-accent-violet)]">{deliverySummary.releaseConfidence}%</div>
          <p className="text-[10px] text-[var(--color-text-muted)] font-medium uppercase tracking-wider">AI Prediction</p>
        </div>

      </div>
    </div>
  );
}
