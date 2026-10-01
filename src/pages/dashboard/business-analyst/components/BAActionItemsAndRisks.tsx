import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { HelpCircle, CheckSquare, AlertTriangle, ShieldAlert, Activity, ArrowRight, BrainCircuit } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function BAActionItemsAndRisks() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  openQuestions, actionItems, businessRisks, projectHealth  } = data;

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* SECTION 11: Open Questions */}
        <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col h-full" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
              <HelpCircle size={16} /> Open Questions
            </h2>
            <Button variant="ghost" size="sm">Ask Question</Button>
          </div>
          
          <div className="flex flex-col gap-3">
            {openQuestions.map(q => (
              <div key={q.id} className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-2" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}>
                <div className="flex justify-between items-start">
                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                    q.type === 'Client' ? 'bg-indigo-500/10 text-indigo-500' : 
                    q.type === 'Technical' ? 'bg-blue-500/10 text-blue-500' : 'bg-slate-500/10 text-slate-500'
                  }`}>
                    {q.type} Question
                  </span>
                  <span className={`text-[10px] uppercase font-bold ${q.priority === 'High' ? 'text-rose-500' : 'text-amber-500'}`}>
                    {q.priority} Priority
                  </span>
                </div>
                <p className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>{q.text}</p>
                <div className="flex items-center justify-between mt-2 text-xs text-[var(--color-text-muted)]">
                  <span>Assigned: <strong className="text-[var(--color-text-primary)]">{q.assignedTo}</strong></span>
                  <span>Due: {q.dueDate}</span>
                </div>
                <div className="mt-2 pt-3 border-t flex justify-end" style={{ borderColor: 'var(--color-border)' }}>
                  <Button variant="secondary" size="sm">Resolve</Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 12: Action Items */}
        <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col h-full" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
              <CheckSquare size={16} /> Action Items
            </h2>
            <Button variant="ghost" size="sm">New Task</Button>
          </div>
          
          <div className="flex flex-col gap-3">
            {actionItems.map(item => (
              <div key={item.id} className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-2 transition-colors hover:bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex justify-between items-start">
                  <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>{item.task}</h3>
                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                    item.status === 'In Progress' ? 'bg-blue-500/10 text-blue-500' : 'bg-slate-500/10 text-slate-500'
                  }`}>
                    {item.status}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs text-[var(--color-text-muted)]">
                  <span className="flex items-center gap-1">Owner: <strong className="text-[var(--color-text-primary)]">{item.owner}</strong></span>
                  <span className="flex items-center gap-1">Due: {item.dueDate}</span>
                </div>
                <div className="flex items-center justify-between mt-2 pt-3 border-t" style={{ borderColor: 'var(--color-border)' }}>
                  <span className="text-[10px] uppercase font-bold text-[var(--color-text-secondary)] flex items-center gap-1">
                    Source: {item.source}
                  </span>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">Requirement</Button>
                    <Button variant="secondary" size="sm">Complete</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* SECTION 13: Business Risks */}
        <div className="xl:col-span-2 p-5 rounded-[var(--radius-lg)] border flex flex-col h-full" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
              <ShieldAlert size={16} /> Business Risks
            </h2>
            <Button variant="ghost" size="sm">Report Risk</Button>
          </div>
          
          <div className="flex flex-col gap-4">
            {businessRisks.map(risk => (
              <div key={risk.id} className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-3" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>{risk.title}</h3>
                    <span className="text-xs text-[var(--color-text-muted)]">{risk.type}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${risk.severity === 'High' ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20' : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'}`}>
                      Sev: {risk.severity}
                    </span>
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${risk.probability === 'High' ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20' : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'}`}>
                      Prob: {risk.probability}
                    </span>
                  </div>
                </div>
                
                <div className="p-3 rounded bg-[var(--color-bg-primary)] border border-[var(--color-border)] text-xs text-[var(--color-text-secondary)] flex flex-col gap-2">
                  <div className="flex items-start gap-2">
                    <BrainCircuit size={14} className="text-[var(--color-accent-violet)] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[var(--color-text-primary)] block mb-0.5">AI Explanation:</span>
                      <span className="italic">"{risk.aiExplanation}"</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 mt-1">
                    <CheckSquare size={14} className="text-[var(--color-accent-teal)] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[var(--color-text-primary)] block mb-0.5">Suggested Mitigation:</span>
                      <span>{risk.mitigation}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 14: Project Health Snapshot */}
        <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col h-full relative overflow-hidden" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
          <div className="flex items-center justify-between mb-6 relative z-10">
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
              <Activity size={16} /> Health Snapshot
            </h2>
          </div>
          
          <div className="flex flex-col items-center justify-center mb-8 relative z-10">
            <div className="relative w-32 h-32 rounded-full border-4 flex items-center justify-center mb-2" style={{ borderColor: 'var(--color-accent-teal)', background: 'var(--color-bg-secondary)' }}>
              <div className="absolute inset-0 rounded-full bg-[var(--color-accent-teal)] opacity-10 animate-pulse"></div>
              <span className="text-4xl font-bold" style={{ color: 'var(--color-text-primary)' }}>{projectHealth.overall}</span>
            </div>
            <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-accent-teal)] flex items-center gap-1">
              Overall Health <ArrowRight size={12} className="-rotate-45" />
            </span>
          </div>

          <div className="flex flex-col gap-4 w-full relative z-10">
            {projectHealth.categories.map((cat, i) => (
              <div key={i} className="w-full">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs font-medium" style={{ color: 'var(--color-text-secondary)' }}>{cat.name}</span>
                  <span className="text-xs font-bold" style={{ color: 'var(--color-text-primary)' }}>{cat.score}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[var(--color-bg-secondary)] overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-1000" 
                    style={{ 
                      width: `${cat.score}%`, 
                      background: cat.score >= 90 ? 'var(--color-accent-teal)' : cat.score >= 80 ? 'var(--color-accent-violet)' : 'var(--color-error)'
                    }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
