import React from 'react';
import { Sparkles, Building2 } from 'lucide-react';

interface OrgWelcomeSectionProps {
  data: {
    orgName: string;
    date: string;
    healthScore: number;
    welcomeSummary: string;
  }
}

export default function OrgWelcomeSection({ data }: OrgWelcomeSectionProps) {
  return (
    <div className="bg-gradient-to-r from-[var(--color-bg-card)] to-[#0A101D] border border-white/10 rounded-3xl p-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-accent-teal)]/10 blur-[80px] pointer-events-none rounded-full"></div>
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
        
        <div className="flex items-start gap-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--color-accent-teal)] to-teal-700 flex items-center justify-center shrink-0 shadow-[0_0_30px_rgba(20,184,166,0.3)] border border-white/20">
            <Building2 size={32} className="text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white tracking-tight mb-1">
              Good Morning, {data.orgName}
            </h1>
            <p className="text-[var(--color-text-secondary)] text-sm font-medium">
              {data.date}
            </p>
          </div>
        </div>

        <div className="bg-[#050B14] border border-white/10 rounded-2xl p-4 max-w-sm flex items-start gap-4 shadow-xl">
          <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-violet)]/20 border border-[var(--color-accent-violet)]/30 flex items-center justify-center shrink-0 mt-1">
            <Sparkles size={20} className="text-[var(--color-accent-violet)]" />
          </div>
          <div>
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
              <span className="text-white font-bold">{data.welcomeSummary}</span>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
