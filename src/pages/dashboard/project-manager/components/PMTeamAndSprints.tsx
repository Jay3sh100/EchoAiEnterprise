import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Users, KanbanSquare, BrainCircuit, Activity, Clock, ShieldAlert, CheckCircle2 } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function PMTeamAndSprints() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  teamPerformance, sprintBoard  } = data;

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      {/* SECTION 5: TEAM PERFORMANCE */}
      <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col lg:flex-row gap-6" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
        <div className="lg:w-2/3 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
              <Users size={16} /> Team Performance
            </h2>
            <Button variant="ghost" size="sm">Manage Capacity</Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {teamPerformance.members.map(member => (
              <div key={member.id} className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] flex flex-col gap-3" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full border bg-[var(--color-bg-primary)] flex items-center justify-center text-[10px] font-bold text-[var(--color-text-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                      {member.name.split(' ').map(n=>n[0]).join('')}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[var(--color-text-primary)] leading-none mb-1">{member.name}</h3>
                      <p className="text-[10px] uppercase font-bold text-[var(--color-text-muted)]">{member.role}</p>
                    </div>
                  </div>
                  {member.blockers > 0 && (
                    <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-500 flex items-center gap-1">
                      <ShieldAlert size={10} /> {member.blockers} Blocked
                    </span>
                  )}
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2 rounded bg-[var(--color-bg-primary)] border flex flex-col items-center justify-center" style={{ borderColor: 'var(--color-border)' }}>
                    <span className="font-bold text-[var(--color-text-primary)]">{member.completed}/{member.assigned}</span>
                    <span className="text-[9px] uppercase font-bold text-[var(--color-text-muted)]">Tasks Done</span>
                  </div>
                  <div className="p-2 rounded bg-[var(--color-bg-primary)] border flex flex-col items-center justify-center relative overflow-hidden" style={{ borderColor: 'var(--color-border)' }}>
                    <div className={`absolute bottom-0 left-0 right-0 opacity-10 ${member.workload > 100 ? 'bg-rose-500' : 'bg-[var(--color-accent-teal)]'}`} style={{ height: `${Math.min(member.workload, 100)}%` }}></div>
                    <span className={`font-bold relative z-10 ${member.workload > 100 ? 'text-rose-500' : 'text-[var(--color-accent-teal)]'}`}>{member.workload}%</span>
                    <span className="text-[9px] uppercase font-bold text-[var(--color-text-muted)] relative z-10">Workload</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:w-1/3 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-accent-violet)' }}>
              <BrainCircuit size={16} /> AI Suggestions
            </h2>
          </div>
          
          <div className="flex-1 p-4 rounded-[var(--radius-md)] border border-[var(--color-accent-violet)]/30 bg-[var(--color-accent-violet)]/5 flex flex-col gap-3">
            {teamPerformance.aiSuggestions.map((suggestion, i) => (
              <div key={i} className="flex items-start gap-2">
                <BrainCircuit size={14} className="text-[var(--color-accent-violet)] shrink-0 mt-0.5" />
                <span className="text-xs font-medium leading-relaxed text-[var(--color-text-primary)]">{suggestion}</span>
              </div>
            ))}
            <div className="mt-auto flex justify-end">
              <Button variant="primary" size="sm" className="bg-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/90 border-none text-xs h-7">Reallocate Tasks</Button>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 6: SPRINT MANAGEMENT */}
      <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col overflow-x-auto" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
        <div className="flex items-center justify-between mb-6 min-w-[800px]">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 mb-1" style={{ color: 'var(--color-text-secondary)' }}>
              <KanbanSquare size={16} /> Sprint Board: <span className="text-[var(--color-text-primary)]">{sprintBoard.details.name}</span>
            </h2>
            <p className="text-xs text-[var(--color-text-muted)]">{sprintBoard.details.goal} ({sprintBoard.details.start} - {sprintBoard.details.end})</p>
          </div>
          <Button variant="primary" size="sm">Create Task</Button>
        </div>

        <div className="flex gap-4 min-w-[1000px] pb-4">
          {sprintBoard.columns.map(col => (
            <div key={col} className="flex-1 shrink-0 flex flex-col gap-3">
              <div className="flex items-center justify-between px-1 mb-1">
                <h3 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-secondary)]">
                  {col}
                </h3>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)]">
                  {sprintBoard.tasks.filter(t => t.status === col).length}
                </span>
              </div>

              {sprintBoard.tasks.filter(t => t.status === col).map(task => (
                <div key={task.id} className="p-3 rounded-[var(--radius-md)] border flex flex-col gap-2 bg-[var(--color-bg-secondary)] hover:border-[var(--color-accent-teal)]/30 transition-colors cursor-pointer" style={{ borderColor: 'var(--color-border)' }}>
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded border bg-[var(--color-bg-primary)] text-[var(--color-text-muted)]" style={{ borderColor: 'var(--color-border)' }}>
                      {task.id}
                    </span>
                    <span className={`text-[10px] uppercase font-bold ${task.priority === 'High' ? 'text-rose-500' : task.priority === 'Medium' ? 'text-amber-500' : 'text-blue-500'}`}>
                      {task.priority}
                    </span>
                  </div>
                  
                  <h4 className="text-xs font-semibold leading-snug" style={{ color: 'var(--color-text-primary)' }}>{task.name}</h4>
                  
                  <div className="flex items-center justify-between mt-2 pt-2 border-t" style={{ borderColor: 'var(--color-border)' }}>
                    <div className="flex items-center gap-1.5">
                      <div className="w-4 h-4 rounded-full bg-[var(--color-bg-primary)] border flex items-center justify-center text-[8px] font-bold text-[var(--color-text-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                        {task.assignee === 'Unassigned' ? '?' : task.assignee.split(' ').map(n=>n[0]).join('')}
                      </div>
                      <span className="text-[10px] font-medium text-[var(--color-text-muted)] truncate max-w-[80px]">{task.assignee}</span>
                    </div>
                    {task.deps > 0 && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-500 flex items-center gap-0.5">
                        <Clock size={10} /> {task.deps} deps
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
