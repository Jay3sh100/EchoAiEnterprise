import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Map, KanbanSquare, CheckCircle2, AlertCircle, Clock, MoreHorizontal, Link as LinkIcon, BrainCircuit, Target } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function PMRoadmapAndFeatures() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  roadmap, features  } = data;

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      {/* SECTION 2: Roadmap Timeline */}
      <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
            <Map size={16} /> Roadmap Timeline
          </h2>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" className="bg-[var(--color-bg-secondary)]">Quarter</Button>
            <Button variant="ghost" size="sm">Month</Button>
            <Button variant="ghost" size="sm">Sprint</Button>
          </div>
        </div>
        
        <div className="w-full overflow-x-auto pb-4">
          <div className="min-w-[800px] flex flex-col gap-3">
            {roadmap.map(item => (
              <div key={item.id} className="flex items-center gap-4 p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] hover:border-[var(--color-accent-teal)]/30 transition-colors" style={{ borderColor: 'var(--color-border)' }}>
                <div className="w-32 shrink-0">
                  <span className="text-xs font-bold text-[var(--color-accent-teal)]">{item.id}</span>
                  <h3 className="text-sm font-semibold truncate" style={{ color: 'var(--color-text-primary)' }}>{item.feature}</h3>
                </div>
                
                <div className="w-24 shrink-0 flex flex-col gap-1">
                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded text-center ${
                    item.status === 'Released' ? 'bg-emerald-500/10 text-emerald-500' :
                    item.status === 'In Progress' ? 'bg-blue-500/10 text-blue-500' : 'bg-slate-500/10 text-slate-500'
                  }`}>
                    {item.status}
                  </span>
                  <div className="flex items-center justify-between text-xs text-[var(--color-text-muted)] px-1">
                    <span>{item.target}</span>
                    <span className="flex items-center gap-1"><LinkIcon size={10} /> {item.deps}</span>
                  </div>
                </div>

                <div className="flex-1 px-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] uppercase font-bold text-[var(--color-text-muted)]">Progress</span>
                    <span className="text-[10px] font-bold text-[var(--color-text-primary)]">{item.progress}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[var(--color-bg-primary)] overflow-hidden border" style={{ borderColor: 'var(--color-border)' }}>
                    <div 
                      className="h-full rounded-full transition-all duration-1000" 
                      style={{ 
                        width: `${item.progress}%`, 
                        background: item.progress === 100 ? 'var(--color-accent-teal)' : 'var(--color-accent-violet)'
                      }} 
                    />
                  </div>
                </div>

                <div className="w-24 shrink-0 flex justify-end">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[var(--color-bg-primary)] flex items-center justify-center text-[10px] font-bold text-[var(--color-text-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
                      {item.owner[0]}
                    </div>
                    <Button variant="ghost" size="sm" icon={<MoreHorizontal size={14} />} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 3: Feature Portfolio (Modern Kanban) */}
      <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
            <KanbanSquare size={16} /> Feature Portfolio
          </h2>
          <Button variant="primary" size="sm">Add Feature</Button>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
          {Object.entries(features).map(([stage, items]) => (
            <div key={stage} className="w-72 shrink-0 flex flex-col gap-3 snap-start">
              <div className="flex items-center justify-between px-1 mb-1">
                <h3 className="text-xs font-bold uppercase tracking-wider capitalize text-[var(--color-text-secondary)]">
                  {stage.replace(/([A-Z])/g, ' $1').trim()}
                </h3>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)]">
                  {(items as any[]).length}
                </span>
              </div>

              {(items as any[]).map(feature => (
                <div key={feature.id} className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-3 bg-[var(--color-bg-secondary)] hover:-translate-y-1 transition-transform shadow-sm hover:shadow-md cursor-grab active:cursor-grabbing" style={{ borderColor: 'var(--color-border)' }}>
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] border" style={{ borderColor: 'var(--color-border)' }}>
                      {feature.id}
                    </span>
                    <span className={`text-[10px] uppercase font-bold ${feature.priority === 'High' ? 'text-rose-500' : feature.priority === 'Medium' ? 'text-amber-500' : 'text-blue-500'}`}>
                      {feature.priority}
                    </span>
                  </div>
                  
                  <h4 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>{feature.name}</h4>
                  
                  <div className="p-2.5 rounded bg-[var(--color-bg-primary)] border border-[var(--color-border)] text-xs text-[var(--color-text-secondary)] flex items-start gap-2">
                    <BrainCircuit size={12} className="text-[var(--color-accent-violet)] shrink-0 mt-0.5" />
                    <span className="italic leading-snug">"{feature.aiSummary}"</span>
                  </div>

                  {feature.progress !== undefined && (
                    <div className="mt-1">
                      <div className="flex justify-between text-[10px] font-bold text-[var(--color-text-muted)] mb-1">
                        <span>Progress</span>
                        <span>{feature.progress}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-[var(--color-bg-primary)] overflow-hidden">
                        <div className="h-full bg-[var(--color-accent-teal)] rounded-full" style={{ width: `${feature.progress}%` }} />
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-2 pt-2 border-t" style={{ borderColor: 'var(--color-border)' }}>
                    <div className="flex items-center gap-2 text-[10px] font-bold text-[var(--color-text-muted)]">
                      <span title="Business Value" className="flex items-center gap-0.5"><Target size={10} className="text-indigo-500"/> {feature.value}</span>
                      <span title="Effort" className="flex items-center gap-0.5"><Clock size={10} className="text-amber-500"/> {feature.effort}</span>
                    </div>
                    {feature.release && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[var(--color-accent-violet)]/10 text-[var(--color-accent-violet)]">
                        {feature.release}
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
