import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Target, Clock, Zap, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function DeveloperSprint() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  sprintBoard, user  } = data;
  const sprintTasks = sprintBoard.tasks;

  return (
    <div className="p-6 flex flex-col gap-6 animate-fadeIn max-w-7xl mx-auto w-full">
      {/* SPRINT OVERVIEW */}
      <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col md:flex-row gap-6 relative overflow-hidden" style={{ borderColor: 'var(--color-border)' }}>
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-[var(--color-accent-teal)] opacity-5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="md:w-1/3 flex flex-col justify-center border-r pr-6" style={{ borderColor: 'var(--color-border)' }}>
          <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-1">{user.sprint}</h2>
          <p className="text-xs text-[var(--color-text-muted)] flex items-center gap-1.5 mb-4"><Clock size={12}/> {user.duration}</p>
          <div className="text-sm font-medium text-[var(--color-text-secondary)]">
            <span className="font-bold text-[var(--color-text-primary)]">Goal:</span> Complete Payment API and integrate Stripe webhooks for MVP release.
          </div>
        </div>

        <div className="md:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">My Tasks</span>
            <span className="text-2xl font-bold text-[var(--color-text-primary)]">{sprintTasks.length}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Completed</span>
            <span className="text-2xl font-bold text-emerald-500">{sprintTasks.filter(t=>t.status==='Done').length}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">My Points</span>
            <span className="text-2xl font-bold text-[var(--color-text-primary)]">{sprintTasks.reduce((acc, t) => acc + t.points, 0)}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Blockers</span>
            <span className="text-2xl font-bold text-rose-500">1</span>
          </div>
        </div>
      </div>

      {/* DETAILED BOARD OR WORKSPACE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Active/Blocked Tasks */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <h3 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
            <Zap size={16} className="text-amber-500" /> Currently Working On
          </h3>
          <div className="flex flex-col gap-4">
            {sprintTasks.filter(t => t.status === 'In Progress').map(task => (
              <div key={task.id} className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-accent-teal)/30' }}>
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-1.5 py-0.5 rounded border bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)]" style={{ borderColor: 'var(--color-border)' }}>{task.id}</span>
                    <span className={`text-[10px] uppercase font-bold ${task.priority === 'High' ? 'text-rose-500' : 'text-blue-500'}`}>{task.priority}</span>
                  </div>
                  <Button variant="primary" size="sm" className="h-7 text-xs bg-[var(--color-accent-teal)] hover:bg-[var(--color-accent-teal)]/90 border-none">Update Status</Button>
                </div>
                <h4 className="text-base font-bold text-[var(--color-text-primary)] mb-2">{task.title}</h4>
                <div className="flex gap-4 text-xs">
                  <span className="text-[var(--color-text-muted)]">Req: <span className="font-medium text-[var(--color-text-secondary)]">{task.req}</span></span>
                  <span className="text-[var(--color-text-muted)]">Due: <span className="font-medium text-[var(--color-text-secondary)]">{task.due}</span></span>
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 mt-4" style={{ color: 'var(--color-text-secondary)' }}>
            <CheckCircle2 size={16} className="text-emerald-500" /> Completed
          </h3>
          <div className="flex flex-col gap-3">
            {sprintTasks.filter(t => t.status === 'Done').map(task => (
              <div key={task.id} className="p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-primary)] opacity-70 flex justify-between items-center" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-bold text-[var(--color-text-muted)] line-through">{task.id}</span>
                  <span className="text-sm font-medium text-[var(--color-text-secondary)] line-through">{task.title}</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-500 uppercase">Done</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Upcoming & Blocked */}
        <div className="flex flex-col gap-6">
          <div className="p-5 rounded-[var(--radius-lg)] border bg-rose-500/5 flex flex-col gap-4" style={{ borderColor: 'var(--color-border)' }}>
            <h3 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 text-rose-500">
              <AlertTriangle size={16} /> Blocked Tasks
            </h3>
            <div className="p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-primary)]" style={{ borderColor: 'var(--color-border)' }}>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded border bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] mb-2 inline-block" style={{ borderColor: 'var(--color-border)' }}>PAY-208</span>
              <p className="text-xs font-semibold text-[var(--color-text-primary)] mb-2">Auth Middleware Crash</p>
              <div className="flex justify-between items-center mt-2 pt-2 border-t" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-medium text-rose-500">Blocked by DevOps</span>
                <Button variant="ghost" size="sm" className="h-6 px-2 text-[10px] text-rose-500 hover:bg-rose-500/10">Escalate</Button>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4 flex-1" style={{ borderColor: 'var(--color-border)' }}>
            <h3 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
              <Target size={16} /> Up Next
            </h3>
            <div className="flex flex-col gap-3">
              {sprintTasks.filter(t => t.status === 'To Do' || t.status === 'Code Review').map(task => (
                <div key={task.id} className="p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] hover:bg-[var(--color-bg-primary)] transition-colors cursor-pointer group" style={{ borderColor: 'var(--color-border)' }}>
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-[10px] font-bold text-[var(--color-text-muted)]">{task.id}</span>
                    <span className="text-[9px] uppercase font-bold text-[var(--color-text-secondary)]">{task.status}</span>
                  </div>
                  <p className="text-xs font-semibold text-[var(--color-text-primary)] mb-2">{task.title}</p>
                  <div className="flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                     <ArrowRight size={14} className="text-[var(--color-text-muted)]" />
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
