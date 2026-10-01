import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Compass, ShieldCheck, BrainCircuit, Activity, TrendingDown, Target, Lightbulb, ExternalLink } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function PMIntelligence() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  intelligence, decisions, productInsights  } = data;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
      {/* SECTION 4: Requirement Intelligence */}
      <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
            <Compass size={16} /> Req Intelligence
          </h2>
          <Button variant="ghost" size="sm" icon={<ExternalLink size={14} />}>Open</Button>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] text-center" style={{ borderColor: 'var(--color-border)' }}>
            <span className="text-xl font-bold text-emerald-500">{intelligence.stabilityScore}%</span>
            <span className="block text-[10px] uppercase font-bold text-[var(--color-text-muted)] mt-1">Stability</span>
          </div>
          <div className="p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] text-center" style={{ borderColor: 'var(--color-border)' }}>
            <span className="text-xl font-bold text-[var(--color-accent-teal)]">{intelligence.traceabilityScore}%</span>
            <span className="block text-[10px] uppercase font-bold text-[var(--color-text-muted)] mt-1">Traceability</span>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">AI Suggested Improvements</h3>
          {intelligence.improvements.map(imp => (
            <div key={imp.id} className="p-3 rounded-[var(--radius-md)] border border-[var(--color-accent-violet)]/20 bg-[var(--color-accent-violet)]/5">
              <div className="flex justify-between items-start mb-1">
                <BrainCircuit size={14} className="text-[var(--color-accent-violet)]" />
                <span className="text-[10px] font-bold text-[var(--color-accent-violet)]">{imp.confidence}% Match</span>
              </div>
              <p className="text-xs text-[var(--color-text-primary)] font-medium leading-relaxed">{imp.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 8: Decision Intelligence */}
      <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
            <ShieldCheck size={16} /> Decision Intelligence
          </h2>
          <Button variant="ghost" size="sm">View All</Button>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-2">Pending Critical Decisions</h3>
            {decisions.pending.map(dec => (
              <div key={dec.id} className="p-3 rounded-[var(--radius-md)] border border-amber-500/30 bg-amber-500/5 mb-2">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-bold text-[var(--color-text-primary)]">{dec.id}</span>
                  <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-500">High Impact</span>
                </div>
                <p className="text-sm font-semibold text-[var(--color-text-primary)] mb-2">{dec.title}</p>
                <div className="flex items-center justify-between mt-2 text-xs">
                  <span className="text-[var(--color-text-muted)]">Owner: <span className="font-medium text-[var(--color-text-primary)]">{dec.owner}</span></span>
                  <Button variant="primary" size="sm" className="h-6 px-3 text-[10px]">Resolve</Button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-primary)]" style={{ borderColor: 'var(--color-border)' }}>
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-accent-teal)] mb-1 flex items-center gap-1">
              <Lightbulb size={12} /> AI Decision Impact
            </h3>
            <p className="text-xs font-medium italic text-[var(--color-text-secondary)] leading-relaxed">
              "{decisions.aiSummary}"
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 9: AI Product Insights */}
      <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col relative overflow-hidden" style={{ borderColor: 'var(--color-accent-violet)/30', background: 'var(--color-bg-card)' }}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-accent-violet)] opacity-10 rounded-full blur-2xl pointer-events-none"></div>
        
        <div className="flex items-center justify-between mb-4 relative z-10">
          <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-accent-violet)' }}>
            <BrainCircuit size={16} /> AI Product Insights
          </h2>
        </div>

        <div className="flex flex-col gap-3 relative z-10 flex-1 overflow-y-auto custom-scrollbar pr-1">
          {productInsights.map((insight, i) => (
            <div key={i} className="p-3.5 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] hover:border-[var(--color-accent-violet)]/30 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-1.5">
                  {insight.type === 'Usage' && <Activity size={14} className="text-emerald-500" />}
                  {insight.type === 'Risk' && <TrendingDown size={14} className="text-rose-500" />}
                  {insight.type === 'Scope' && <Target size={14} className="text-blue-500" />}
                  <span className="text-xs font-bold text-[var(--color-text-primary)]">{insight.type} Insight</span>
                </div>
                <span className="text-[10px] font-bold text-[var(--color-accent-violet)]">{insight.confidence}% Conf.</span>
              </div>
              <p className="text-sm font-medium text-[var(--color-text-primary)] leading-snug mb-3">{insight.insight}</p>
              <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] uppercase font-bold text-[var(--color-text-muted)]">Expected ROI</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${insight.roi.includes('-') ? 'bg-rose-500/10 text-rose-500' : insight.roi === 'Neutral' ? 'bg-slate-500/10 text-slate-500' : 'bg-emerald-500/10 text-emerald-500'}`}>
                  {insight.roi}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
