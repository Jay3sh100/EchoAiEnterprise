import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Search, Filter, MessageSquare, Paperclip, BrainCircuit } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function DeveloperTasks() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  sprintBoard  } = data;
  // Flatten tasks for table view
  const tasks = sprintBoard.tasks;

  return (
    <div className="p-6 flex flex-col gap-6 animate-fadeIn max-w-7xl mx-auto w-full h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-[var(--color-text-primary)]">My Tasks</h2>
        
        <div className="flex items-center gap-2">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search tasks..." 
              className="w-64 bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-sm)] py-1.5 pl-8 pr-3 text-xs focus:outline-none focus:border-[var(--color-accent-teal)] transition-colors text-[var(--color-text-primary)]"
            />
            <Search size={14} className="absolute left-2.5 top-2 text-[var(--color-text-muted)]" />
          </div>
          <Button variant="ghost" size="sm" className="bg-[var(--color-bg-card)] border" style={{ borderColor: 'var(--color-border)' }} icon={<Filter size={14}/>}>
            Filters
          </Button>
        </div>
      </div>

      <div className="flex-1 border rounded-[var(--radius-lg)] bg-[var(--color-bg-card)] overflow-hidden flex flex-col" style={{ borderColor: 'var(--color-border)' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[var(--color-bg-secondary)] border-b text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]" style={{ borderColor: 'var(--color-border)' }}>
              <tr>
                <th className="px-4 py-3 font-semibold w-24">Task ID</th>
                <th className="px-4 py-3 font-semibold min-w-[200px]">Task Name</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Priority</th>
                <th className="px-4 py-3 font-semibold">Req.</th>
                <th className="px-4 py-3 font-semibold">Pts</th>
                <th className="px-4 py-3 font-semibold">Due</th>
                <th className="px-4 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
              {tasks.map(task => (
                <tr key={task.id} className="hover:bg-[var(--color-bg-secondary)]/50 transition-colors group">
                  <td className="px-4 py-3">
                    <span className="text-xs font-bold px-1.5 py-0.5 rounded border bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)] group-hover:text-[var(--color-accent-teal)] cursor-pointer" style={{ borderColor: 'var(--color-border)' }}>
                      {task.id}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-[var(--color-text-primary)]">{task.title}</td>
                  <td className="px-4 py-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--color-bg-primary)] border text-[var(--color-text-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                      {task.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-[10px] uppercase font-bold ${task.priority === 'Critical' ? 'text-rose-500' : task.priority === 'High' ? 'text-orange-500' : 'text-blue-500'}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs font-medium text-[var(--color-text-muted)] hover:text-[var(--color-accent-teal)] cursor-pointer hover:underline">
                      {task.req}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-[var(--color-text-muted)] font-medium">{task.points}</td>
                  <td className="px-4 py-3 text-xs text-[var(--color-text-muted)]">{task.due}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="sm" className="h-7 w-7 p-0" icon={<MessageSquare size={14}/>} />
                      <Button variant="ghost" size="sm" className="h-7 w-7 p-0" icon={<Paperclip size={14}/>} />
                      <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/10" icon={<BrainCircuit size={14}/>} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {tasks.length === 0 && (
          <div className="p-8 text-center text-sm text-[var(--color-text-muted)] flex-1 flex items-center justify-center">
            No tasks found.
          </div>
        )}
      </div>
    </div>
  );
}
