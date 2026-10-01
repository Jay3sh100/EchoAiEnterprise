import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { CheckSquare, AlertTriangle, Lightbulb, TrendingUp, GitMerge, FileSignature, Box, Search, ArrowRight, BrainCircuit, ExternalLink } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function BARequirements() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  requirementOverview, recentRequirementChanges, aiSuggestions, traceability  } = data;

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      {/* SECTION 5: Requirement Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-[var(--radius-md)] border" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
          <h3 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-text-secondary)' }}>Total Requirements</h3>
          <p className="text-2xl font-bold" style={{ color: 'var(--color-text-primary)' }}>{requirementOverview.total}</p>
        </div>
        <div className="p-4 rounded-[var(--radius-md)] border" style={{ borderColor: 'emerald-500/30', background: 'emerald-500/5' }}>
          <h3 className="text-xs font-semibold uppercase tracking-wider mb-2 text-emerald-500">Approved</h3>
          <p className="text-2xl font-bold text-emerald-500">{requirementOverview.approved}</p>
        </div>
        <div className="p-4 rounded-[var(--radius-md)] border" style={{ borderColor: 'amber-500/30', background: 'amber-500/5' }}>
          <h3 className="text-xs font-semibold uppercase tracking-wider mb-2 text-amber-500">Draft / Review</h3>
          <p className="text-2xl font-bold text-amber-500">{requirementOverview.draft + requirementOverview.underReview}</p>
        </div>
        <div className="p-4 rounded-[var(--radius-md)] border flex flex-col justify-between" style={{ borderColor: 'rose-500/30', background: 'rose-500/5' }}>
          <div className="flex justify-between items-start">
            <h3 className="text-xs font-semibold uppercase tracking-wider mb-2 text-rose-500">Blocked / Missing</h3>
            <AlertTriangle size={14} className="text-rose-500" />
          </div>
          <p className="text-2xl font-bold text-rose-500">{requirementOverview.blocked + requirementOverview.missingAC}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* SECTION 6: Recent Requirement Changes */}
        <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col h-full" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--color-text-secondary)' }}>Recent Changes</h2>
            <Button variant="ghost" size="sm" icon={<FileSignature size={14} />}>View All</Button>
          </div>
          
          <div className="flex flex-col gap-4">
            {recentRequirementChanges.map(change => (
              <div key={change.id} className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-[var(--color-accent-teal)]/10 text-[var(--color-accent-teal)]">{change.id}</span>
                    <span className="text-xs font-medium text-[var(--color-text-muted)]">{change.date}</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-[var(--color-text-secondary)]">{change.version}</span>
                </div>
                
                <h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--color-text-primary)' }}>{change.title}</h3>
                <p className="text-xs mb-3" style={{ color: 'var(--color-text-muted)' }}>Changed by: <span className="font-medium text-[var(--color-text-primary)]">{change.changedBy}</span></p>
                
                <div className="p-3 rounded bg-[var(--color-bg-primary)] border border-[var(--color-border)] text-xs text-[var(--color-text-secondary)] flex items-start gap-2 mb-3">
                  <BrainCircuit size={14} className="text-[var(--color-accent-violet)] shrink-0 mt-0.5" />
                  <span className="italic">"{change.aiSummary}"</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button variant="secondary" size="sm">Compare</Button>
                  <Button variant="ghost" size="sm">Impact</Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 7: AI Requirement Suggestions */}
        <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col h-full relative overflow-hidden" style={{ borderColor: 'var(--color-accent-violet)/30', background: 'var(--color-bg-card)' }}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-accent-violet)] opacity-5 rounded-full blur-2xl pointer-events-none"></div>
          <div className="flex items-center justify-between mb-4 relative z-10">
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-accent-violet)' }}>
              <Lightbulb size={16} /> AI Suggestions
            </h2>
          </div>
          
          <div className="flex flex-col gap-4 relative z-10">
            {aiSuggestions.map(sug => (
              <div key={sug.id} className="p-4 rounded-[var(--radius-md)] border border-[var(--color-accent-violet)]/20 bg-[var(--color-accent-violet)]/5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-sm font-bold text-[var(--color-text-primary)]">{sug.type}</h3>
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-[var(--color-accent-violet)]/10 text-[var(--color-accent-violet)]">{sug.confidence}% Match</span>
                </div>
                <p className="text-xs text-[var(--color-text-secondary)] mb-1"><strong>Reason:</strong> {sug.reason}</p>
                <p className="text-xs text-[var(--color-text-muted)] mb-3 italic">Evidence: {sug.evidence}</p>
                
                <Button variant="primary" size="sm" className="w-full justify-center bg-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/90 border-none">
                  {sug.action}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 10: Requirement Traceability Widget */}
      <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--color-text-secondary)' }}>Traceability Overview</h2>
          <Button variant="secondary" size="sm" icon={<GitMerge size={14} />}>Full Matrix</Button>
        </div>
        
        <div className="w-full overflow-x-auto pb-2">
          <div className="min-w-[600px] flex flex-col gap-4">
            {traceability.map((trace, i) => (
              <div key={i} className="flex items-center gap-3 w-full">
                <div className="flex-1 p-3 rounded border text-center text-xs font-medium" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)', color: 'var(--color-accent-teal)' }}>
                  {trace.req}
                </div>
                <ArrowRight size={14} className="text-[var(--color-text-muted)] shrink-0" />
                <div className="flex-1 p-3 rounded border text-center text-xs font-medium" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)', color: 'var(--color-text-primary)' }}>
                  {trace.story}
                </div>
                <ArrowRight size={14} className="text-[var(--color-text-muted)] shrink-0" />
                <div className="flex-1 p-3 rounded border text-center text-xs font-medium" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)', color: 'var(--color-text-primary)' }}>
                  {trace.task}
                </div>
                <ArrowRight size={14} className="text-[var(--color-text-muted)] shrink-0" />
                <div className="flex-1 p-3 rounded border text-center text-xs font-medium" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)', color: 'var(--color-text-primary)' }}>
                  {trace.test}
                </div>
                <ArrowRight size={14} className="text-[var(--color-text-muted)] shrink-0" />
                <div className="flex-1 p-3 rounded border text-center text-xs font-bold" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-primary)', color: 'var(--color-accent-violet)' }}>
                  {trace.release}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
