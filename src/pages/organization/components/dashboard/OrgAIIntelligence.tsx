import React from 'react';
import { Bot, CheckCircle2, AlertCircle } from 'lucide-react';

interface OrgAIIntelligenceProps {
  data: {
    summary: string;
    attention: string[];
    risks: string[];
    resources: string[];
    achievements: string[];
    deadlines: string[];
    actions: string[];
  }
}

export default function OrgAIIntelligence({ data }: OrgAIIntelligenceProps) {
  return (
    <div className="bg-gradient-to-br from-[var(--color-accent-violet)]/10 to-[#0A101D] border border-[var(--color-accent-violet)]/20 rounded-3xl p-8 relative overflow-hidden">
      <div className="absolute top-[-50%] left-[-10%] w-96 h-96 bg-[var(--color-accent-violet)]/20 blur-[100px] pointer-events-none rounded-full"></div>
      
      <div className="flex items-center gap-3 mb-6 relative z-10">
        <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-violet)]/20 border border-[var(--color-accent-violet)]/30 flex items-center justify-center shrink-0">
          <Bot size={24} className="text-[var(--color-accent-violet)]" />
        </div>
        <h2 className="text-2xl font-black text-white tracking-tight">AI Executive Summary</h2>
      </div>

      <p className="text-lg text-white/90 leading-relaxed mb-8 relative z-10 font-medium">
        {data.summary}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        
        {/* Achievements */}
        <div className="bg-white/5 border border-white/5 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-4 flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-400" /> Key Achievements
          </h3>
          <ul className="space-y-3">
            {data.achievements.map((item, i) => (
              <li key={i} className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{item}</li>
            ))}
          </ul>
        </div>

        {/* Needs Attention */}
        <div className="bg-white/5 border border-white/5 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-4 flex items-center gap-2">
            <AlertCircle size={16} className="text-amber-400" /> Needs Attention
          </h3>
          <ul className="space-y-3">
            {data.attention.map((item, i) => (
              <li key={i} className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{item}</li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div className="bg-white/5 border border-white/5 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-4 flex items-center gap-2">
            <CheckCircle2 size={16} className="text-blue-400" /> Resource AI
          </h3>
          <ul className="space-y-3">
            {data.resources.map((item, i) => (
              <li key={i} className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{item}</li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="bg-white/5 border border-white/5 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-4 flex items-center gap-2">
            <CheckCircle2 size={16} className="text-[var(--color-accent-teal)]" /> Suggested Actions
          </h3>
          <ul className="space-y-3">
            {data.actions.map((item, i) => (
              <li key={i} className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{item}</li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}
