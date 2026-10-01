import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { BrainCircuit, ShieldAlert, AlertTriangle, Link as LinkIcon, CheckCircle2, ChevronRight } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function PMInsightsAndRisks() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  aiInsights, activeRisks, dependencies  } = data;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeIn">
      
      {/* SECTION 3: AI PROJECT INSIGHTS */}
      <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col relative overflow-hidden" style={{ borderColor: 'var(--color-accent-violet)/30', background: 'var(--color-bg-card)' }}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-accent-violet)] opacity-10 rounded-full blur-2xl pointer-events-none"></div>
        
        <div className="flex items-center justify-between mb-4 relative z-10">
          <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-accent-violet)' }}>
            <BrainCircuit size={16} /> AI Project Insights
          </h2>
        </div>

        <div className="flex flex-col gap-4 relative z-10">
          {aiInsights.map(insight => (
            <div key={insight.id} className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] hover:border-[var(--color-accent-violet)]/50 transition-colors group" style={{ borderColor: 'var(--color-border)' }}>
              <div className="flex justify-between items-start mb-2">
                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${insight.priority === 'Critical' ? 'bg-rose-500/10 text-rose-500' : insight.priority === 'High' ? 'bg-amber-500/10 text-amber-500' : 'bg-blue-500/10 text-blue-500'}`}>
                  {insight.priority}
                </span>
                <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 text-[10px] h-6 px-2">Assign</Button>
              </div>
              <p className="text-sm font-bold text-[var(--color-text-primary)] mb-2 leading-snug">{insight.text}</p>
              
              <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                <div>
                  <span className="block text-[10px] uppercase font-bold text-[var(--color-text-muted)] mb-0.5">Reason</span>
                  <span className="text-[var(--color-text-secondary)]">{insight.reason}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-bold text-[var(--color-text-muted)] mb-0.5">Evidence</span>
                  <span className="text-[var(--color-text-secondary)]">{insight.evidence}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-[10px] uppercase font-bold text-[var(--color-text-muted)]">Affected:</span>
                  <span className="font-semibold text-[var(--color-text-primary)]">{insight.affected.join(', ')}</span>
                </div>
                <Button variant="primary" size="sm" className="h-7 text-xs bg-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/90 border-none">
                  Resolve
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {/* SECTION 4: ACTIVE RISKS */}
        <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col flex-1" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
              <ShieldAlert size={16} /> Active Risks
            </h2>
            <Button variant="secondary" size="sm" icon={<AlertTriangle size={14} />}>Log Risk</Button>
          </div>

          <div className="flex flex-col gap-3">
            {activeRisks.map(risk => (
              <div key={risk.id} className="p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-primary)] hover:bg-[var(--color-bg-secondary)] transition-colors cursor-pointer" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-[var(--color-text-muted)]">{risk.id}</span>
                    <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">{risk.name}</h3>
                  </div>
                  <ChevronRight size={14} className="text-[var(--color-text-muted)]" />
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase">
                  <span className="px-1.5 py-0.5 rounded border bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)]" style={{ borderColor: 'var(--color-border)' }}>{risk.category}</span>
                  <span className={`px-1.5 py-0.5 rounded ${risk.impact === 'High' ? 'bg-rose-500/10 text-rose-500' : 'bg-amber-500/10 text-amber-500'}`}>Impact: {risk.impact}</span>
                  <span className="text-[var(--color-text-muted)]">Prob: {risk.probability}%</span>
                  <span className="text-[var(--color-accent-teal)] ml-auto flex items-center gap-1"><BrainCircuit size={10} /> {risk.confidence}% Conf.</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 8: DEPENDENCIES */}
        <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col flex-1" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
              <LinkIcon size={16} /> Dependencies
            </h2>
            <Button variant="ghost" size="sm">View Matrix</Button>
          </div>

          <div className="flex flex-col gap-3">
            {dependencies.map(dep => (
              <div key={dep.id} className="flex flex-col gap-1.5 p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-primary)]" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-[var(--color-text-primary)] truncate max-w-[200px]">{dep.name}</span>
                  <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${dep.status === 'Resolved' ? 'bg-emerald-500/10 text-emerald-500' : dep.status === 'Delayed' ? 'bg-rose-500/10 text-rose-500' : 'bg-amber-500/10 text-amber-500'}`}>
                    {dep.status}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs text-[var(--color-text-muted)]">
                  <span>Blocks: <span className="font-medium text-[var(--color-text-secondary)]">{dep.affected}</span></span>
                  <span>Due: <span className="font-medium text-[var(--color-text-secondary)]">{dep.resolution}</span></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
    </div>
  );
}
