import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { PieChart, Clock, BrainCircuit, Target, ShieldAlert, GitBranch, ShieldCheck } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function ExecutivePortfolio() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  portfolio, timeline, dependencyMap  } = data;

  return (
    <div className="p-6 flex flex-col gap-8 animate-fadeIn max-w-[1400px] mx-auto w-full">
      
      {/* Portfolio Overview */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <PieChart size={18} className="text-[var(--color-accent-teal)]" /> Portfolio Overview
          </h2>
          <Button variant="ghost" size="sm" className="bg-[var(--color-bg-card)] border text-xs" style={{ borderColor: 'var(--color-border)' }}>Filter Projects</Button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {portfolio.map(proj => (
            <div key={proj.id} className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4 relative overflow-hidden transition-all hover:border-[var(--color-accent-teal)]/50" style={{ borderColor: 'var(--color-border)' }}>
              
              <div className="flex justify-between items-start z-10 relative">
                <div>
                  <h3 className="text-sm font-bold text-[var(--color-text-primary)]">{proj.name}</h3>
                  <div className="flex gap-2 items-center mt-1">
                    <span className="text-[10px] text-[var(--color-text-muted)] font-medium px-1.5 py-0.5 rounded border bg-[var(--color-bg-primary)]" style={{ borderColor: 'var(--color-border)' }}>{proj.id}</span>
                    <span className="text-[10px] text-[var(--color-text-secondary)]">{proj.manager}</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full border-4 flex items-center justify-center shrink-0" style={{ borderColor: proj.health >= 80 ? 'var(--color-accent-teal)' : proj.health >= 60 ? '#f59e0b' : '#f43f5e' }}>
                  <span className="text-[10px] font-bold" style={{ color: proj.health >= 80 ? 'var(--color-accent-teal)' : proj.health >= 60 ? '#f59e0b' : '#f43f5e' }}>{proj.health}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 z-10 relative">
                <div className="flex flex-col gap-1 p-2 rounded bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] flex items-center gap-1"><Clock size={10}/> Timeline</span>
                  <span className={`text-xs font-bold ${proj.timeline === 'On Track' ? 'text-emerald-500' : proj.timeline === 'Delayed' ? 'text-rose-500' : 'text-amber-500'}`}>{proj.timeline}</span>
                </div>
                <div className="flex flex-col gap-1 p-2 rounded bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] flex items-center gap-1"><ShieldAlert size={10}/> Budget</span>
                  <span className={`text-xs font-bold ${proj.budget === 'On Track' ? 'text-emerald-500' : 'text-rose-500'}`}>{proj.budget}</span>
                </div>
              </div>

              <div className="flex flex-col gap-2 z-10 relative mt-2 border-t pt-4" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] flex items-center gap-1"><Target size={12}/> Delivery Confidence</span>
                  <span className="text-xs font-bold text-[var(--color-text-primary)]">{proj.deliveryConfidence}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[var(--color-bg-secondary)] overflow-hidden">
                  <div className="h-full bg-[var(--color-accent-violet)] rounded-full" style={{ width: `${proj.deliveryConfidence}%` }}></div>
                </div>
              </div>

              <div className="flex flex-col gap-2 z-10 relative mt-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] flex items-center gap-1"><BrainCircuit size={12} className="text-[var(--color-accent-violet)]"/> AI Recommendation</span>
                <p className="text-xs font-medium text-[var(--color-text-primary)] leading-snug p-2 bg-[var(--color-accent-violet)]/10 border border-[var(--color-accent-violet)]/20 rounded-[var(--radius-sm)]">
                  {proj.aiRec}
                </p>
              </div>

              <div className="flex gap-2 z-10 relative mt-2 pt-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
                <Button variant="ghost" size="sm" className="flex-1 text-xs">View Details</Button>
                <Button variant="primary" size="sm" className="flex-1 text-xs bg-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/90 border-none">AI Analysis</Button>
              </div>

            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Timeline */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <Clock size={18} className="text-[var(--color-accent-teal)]" /> Portfolio Timeline
          </h2>
          <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-6 h-full" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex flex-col relative ml-4">
              <div className="absolute left-[7px] top-3 bottom-3 w-0.5 bg-[var(--color-border)]"></div>
              {timeline.map(item => (
                <div key={item.id} className="flex gap-4 relative z-10 mb-6 last:mb-0 group cursor-pointer">
                  <div className="w-4 h-4 rounded-full border-[3px] bg-[var(--color-bg-primary)] mt-1.5 shrink-0 group-hover:scale-125 transition-transform" style={{ borderColor: 'var(--color-accent-teal)' }}></div>
                  <div className="flex-1 p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] group-hover:border-[var(--color-accent-teal)]/50 transition-colors" style={{ borderColor: 'var(--color-border)' }}>
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-accent-violet)]">{item.date}</span>
                      <span className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded ${item.type === 'Release' ? 'bg-emerald-500/10 text-emerald-500' : item.type === 'Client' ? 'bg-blue-500/10 text-blue-500' : 'bg-amber-500/10 text-amber-500'}`}>{item.type}</span>
                    </div>
                    <p className="text-sm font-bold text-[var(--color-text-primary)] mb-2">{item.title}</p>
                    <div className="flex gap-4 text-[10px] font-medium text-[var(--color-text-muted)]">
                      <span>Owner: <span className="text-[var(--color-text-secondary)]">{item.owner}</span></span>
                      <span>Project: <span className="text-[var(--color-text-secondary)]">{item.project}</span></span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cross Project Dependency Map */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <GitBranch size={18} className="text-[var(--color-accent-teal)]" /> Cross-Project Dependencies
          </h2>
          <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col items-center justify-center h-full relative" style={{ borderColor: 'var(--color-border)' }}>
            
            {/* CSS-based Mock Map */}
            <div className="flex flex-col items-center gap-4 w-full">
              {dependencyMap.map((dep, i) => (
                <div key={i} className="flex flex-col items-center w-full">
                  <div className="w-64 p-3 rounded-lg border bg-[var(--color-bg-primary)] text-center text-xs font-bold text-[var(--color-text-primary)] shadow-lg" style={{ borderColor: 'var(--color-border)' }}>
                    {dep.from}
                  </div>
                  
                  <div className="h-8 w-px bg-[var(--color-border)] relative flex items-center justify-center">
                    <div className="absolute top-1/2 -translate-y-1/2 bg-[var(--color-bg-card)] px-2 text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] whitespace-nowrap">
                      {dep.type}
                    </div>
                  </div>
                  
                  <div className="w-64 p-3 rounded-lg border bg-[var(--color-bg-primary)] text-center text-xs font-bold text-[var(--color-text-primary)] shadow-lg" style={{ borderColor: 'var(--color-border)' }}>
                    {dep.to}
                  </div>

                  <div className="mt-4 p-3 rounded-md bg-rose-500/10 border border-rose-500/20 w-64 text-center">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500 block mb-1">Critical Path Risk</span>
                    <span className="text-xs font-medium text-[var(--color-text-primary)] leading-snug">{dep.risk}</span>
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
