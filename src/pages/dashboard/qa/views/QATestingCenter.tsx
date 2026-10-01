import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { PlayCircle, FileText, CheckCircle2, Search, BrainCircuit } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function QATestingCenter() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  testingQueue  } = data;

  return (
    <div className="p-6 flex flex-col gap-6 animate-fadeIn max-w-7xl mx-auto w-full h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-[var(--color-text-primary)]">Testing Center</h2>
        
        <div className="flex items-center gap-2">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search user stories or requirements..." 
              className="w-64 bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-sm)] py-1.5 pl-8 pr-3 text-xs focus:outline-none focus:border-[var(--color-accent-teal)] transition-colors text-[var(--color-text-primary)]"
            />
            <Search size={14} className="absolute left-2.5 top-2 text-[var(--color-text-muted)]" />
          </div>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="flex gap-4 border-b pb-4" style={{ borderColor: 'var(--color-border)' }}>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border bg-[var(--color-bg-card)] text-xs font-bold" style={{ borderColor: 'var(--color-border)' }}>
          <span className="text-[var(--color-text-muted)]">Queue</span>
          <span className="text-[var(--color-text-primary)]">{testingQueue.length} Stories</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border bg-[var(--color-bg-card)] text-xs font-bold" style={{ borderColor: 'var(--color-border)' }}>
          <span className="text-[var(--color-text-muted)]">Blocked</span>
          <span className="text-rose-500">1 Story</span>
        </div>
      </div>

      {/* Story Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testingQueue.map(story => (
          <div key={story.id} className="rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col overflow-hidden transition-all hover:border-[var(--color-accent-teal)]/50" style={{ borderColor: 'var(--color-border)' }}>
            <div className="p-4 border-b bg-[var(--color-bg-secondary)]/50" style={{ borderColor: 'var(--color-border)' }}>
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold px-1.5 py-0.5 rounded border bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)]" style={{ borderColor: 'var(--color-border)' }}>{story.id}</span>
                  <span className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded ${story.priority === 'Critical' ? 'bg-rose-500/10 text-rose-500' : story.priority === 'High' ? 'bg-orange-500/10 text-orange-500' : 'bg-blue-500/10 text-blue-500'}`}>
                    {story.priority}
                  </span>
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${story.status === 'Ready for Testing' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : story.status === 'Blocked' ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'}`}>
                  {story.status}
                </span>
              </div>
              <p className="text-xs text-[var(--color-text-muted)]">Requirement: <span className="font-semibold text-[var(--color-accent-teal)] hover:underline cursor-pointer">{story.req}</span></p>
              <p className="text-xs text-[var(--color-text-muted)] mt-1">Dev: <span className="font-medium text-[var(--color-text-secondary)]">{story.developer}</span></p>
            </div>
            
            <div className="p-4 flex-1 flex flex-col gap-4">
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-secondary)] mb-1">Acceptance Criteria</h4>
                <p className="text-xs text-[var(--color-text-primary)] leading-relaxed whitespace-pre-line bg-[var(--color-bg-primary)] p-2 rounded border" style={{ borderColor: 'var(--color-border)' }}>
                  {story.criteria}
                </p>
              </div>
              
              <div className="mt-auto pt-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-1">
                  <span>Testing Progress</span>
                  <span>{story.progress}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[var(--color-bg-secondary)] overflow-hidden">
                  <div className="h-full bg-[var(--color-accent-teal)] rounded-full" style={{ width: `${story.progress}%` }}></div>
                </div>
              </div>
            </div>

            <div className="p-3 border-t bg-[var(--color-bg-secondary)]/50 flex gap-2" style={{ borderColor: 'var(--color-border)' }}>
              <Button variant="primary" size="sm" className="flex-1 h-8 text-xs bg-[var(--color-accent-teal)] hover:bg-[var(--color-accent-teal)]/90 border-none text-black" icon={<PlayCircle size={14}/>}>Execute</Button>
              <Button variant="ghost" size="sm" className="h-8 px-2" icon={<FileText size={14}/>}></Button>
              <Button variant="ghost" size="sm" className="h-8 px-2 text-[var(--color-accent-violet)]" icon={<BrainCircuit size={14}/>}></Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
