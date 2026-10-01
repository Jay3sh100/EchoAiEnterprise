import React from 'react';
import { Sparkles, AlertTriangle, Calendar, CheckSquare, ChevronRight, PenTool } from 'lucide-react';

interface OrgInsightsPanelProps {
  data: {
    recommendations: string[];
    criticalRisks: string[];
    upcomingReleases: string[];
  }
}

export default function OrgInsightsPanel({ data }: OrgInsightsPanelProps) {
  return (
    <div className="flex flex-col gap-6">
      
      {/* AI Recommendations */}
      <div className="bg-gradient-to-br from-[var(--color-bg-card)] to-[#0A101D] border border-white/10 rounded-2xl p-5 shadow-[0_0_20px_rgba(139,92,246,0.05)] relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-accent-violet)]/10 blur-[50px] pointer-events-none rounded-full group-hover:bg-[var(--color-accent-violet)]/20 transition-all"></div>
        <div className="flex items-center gap-3 mb-4 relative z-10">
          <div className="w-8 h-8 rounded-lg bg-[var(--color-accent-violet)]/10 border border-[var(--color-accent-violet)]/20 flex items-center justify-center shrink-0">
            <Sparkles size={16} className="text-[var(--color-accent-violet)]" />
          </div>
          <h3 className="font-bold text-[var(--color-text-primary)]">AI Insights</h3>
        </div>
        <ul className="space-y-4 relative z-10">
          {data.recommendations.map((rec, i) => (
            <li key={i} className="flex gap-3 text-sm text-[var(--color-text-secondary)] leading-relaxed">
              <ChevronRight size={16} className="text-[var(--color-accent-teal)] shrink-0 mt-0.5" />
              <span>{rec}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Critical Risks */}
      <div className="bg-[var(--color-bg-card)] border border-white/5 rounded-2xl p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
            <AlertTriangle size={16} className="text-red-400" />
          </div>
          <h3 className="font-bold text-[var(--color-text-primary)]">Critical Risks</h3>
        </div>
        <ul className="space-y-3">
          {data.criticalRisks.map((risk, i) => (
            <li key={i} className="text-sm text-red-200/80 bg-red-500/5 p-3 rounded-xl border border-red-500/10 leading-relaxed">
              {risk}
            </li>
          ))}
        </ul>
      </div>

      {/* Upcoming Releases */}
      <div className="bg-[var(--color-bg-card)] border border-white/5 rounded-2xl p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
            <Calendar size={16} className="text-emerald-400" />
          </div>
          <h3 className="font-bold text-[var(--color-text-primary)]">Upcoming Releases</h3>
        </div>
        <ul className="space-y-3">
          {data.upcomingReleases.map((release, i) => (
            <li key={i} className="flex items-center gap-3 text-sm p-3 rounded-xl bg-white/5 border border-white/5">
              <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0"></div>
              <span className="text-[var(--color-text-secondary)]">{release}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Quick Notes */}
      <div className="bg-[var(--color-bg-card)] border border-white/5 rounded-2xl p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
            <PenTool size={16} className="text-blue-400" />
          </div>
          <h3 className="font-bold text-[var(--color-text-primary)]">Quick Notes</h3>
        </div>
        <textarea 
          placeholder="Jot down quick executive notes here..." 
          className="w-full h-32 bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent-teal)] resize-none"
        ></textarea>
      </div>

    </div>
  );
}
