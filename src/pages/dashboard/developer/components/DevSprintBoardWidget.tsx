import React from 'react';
import { Target, MessageSquare } from 'lucide-react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import Button from '../../../../components/ui/Button';

export default function DevSprintBoardWidget() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  sprintBoard  } = data;

  return (
    <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] overflow-x-auto custom-scrollbar" style={{ borderColor: 'var(--color-border)' }}>
      <div className="flex items-center justify-between mb-4 min-w-[600px]">
        <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
          <Target size={16} /> My Current Sprint
        </h2>
        <Button variant="ghost" size="sm">Go to Board</Button>
      </div>
      <div className="flex gap-4 min-w-[800px] pb-2">
        {sprintBoard.columns.slice(1,5).map(col => (
          <div key={col} className="flex-1 flex flex-col gap-2">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-1 px-1">{col}</h3>
            {sprintBoard.tasks.filter((t: any) => t.status === col).map((task: any) => (
              <div key={task.id} className="p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] hover:border-[var(--color-accent-teal)]/30 transition-colors cursor-pointer flex flex-col gap-2" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded border bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)]" style={{ borderColor: 'var(--color-border)' }}>{task.id}</span>
                  <span className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded ${task.priority === 'High' ? 'bg-rose-500/10 text-rose-500' : task.priority === 'Medium' ? 'bg-amber-500/10 text-amber-500' : 'bg-blue-500/10 text-blue-500'}`}>{task.priority}</span>
                </div>
                <h4 className="text-xs font-semibold text-[var(--color-text-primary)] leading-tight">{task.title}</h4>
                <div className="flex items-center justify-between mt-1">
                  <div className="flex -space-x-1">
                    <div className="w-5 h-5 rounded-full bg-[var(--color-accent-teal)] flex items-center justify-center text-[8px] font-bold text-black border border-[var(--color-bg-secondary)]">JD</div>
                  </div>
                  {task.comments > 0 && (
                    <div className="flex items-center gap-1 text-[10px] text-[var(--color-text-muted)]">
                      <MessageSquare size={10} /> {task.comments}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
