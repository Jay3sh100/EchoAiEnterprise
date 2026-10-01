import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { TrendingUp, TrendingDown, Minus, Calendar, CheckSquare, FileText, FileSignature, AlertCircle, MessageCircle, ArrowRight, BrainCircuit } from 'lucide-react';

const ICONS: Record<string, React.ReactNode> = {
  "Today's Meetings": <Calendar size={18} className="text-[var(--color-accent-teal)]" />,
  "Pending Requirements": <CheckSquare size={18} className="text-amber-500" />,
  "Requirements Changed": <FileSignature size={18} className="text-blue-500" />,
  "Pending Decisions": <AlertCircle size={18} className="text-rose-500" />,
  "Documents Generated": <FileText size={18} className="text-emerald-500" />,
  "Open Questions": <MessageCircle size={18} className="text-indigo-500" />,
  "Client Approvals Pending": <CheckSquare size={18} className="text-orange-500" />,
  "AI Recommendations": <BrainCircuit size={18} className="text-[var(--color-accent-violet)]" />,
};

export default function BAWelcomeAndKPIs() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  user, kpis  } = data;
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      {/* SECTION 1: Welcome Header */}
      <div className="p-6 rounded-[var(--radius-lg)] border backdrop-blur-sm relative overflow-hidden" style={{ borderColor: 'var(--color-border)', background: 'linear-gradient(135deg, rgba(24,210,209,0.05) 0%, rgba(124,58,237,0.05) 100%)' }}>
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-[var(--color-accent-teal)] opacity-5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
                Good Morning, {user.name} 👋
              </h1>
              <div className="flex items-center gap-3 mt-2 text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                <span className="px-2 py-0.5 rounded bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>{user.organization}</span>
                <span>•</span>
                <span>{user.currentProject}</span>
                <span>•</span>
                <span className="text-[var(--color-accent-violet)]">{user.currentSprint}</span>
              </div>
            </div>
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>{today}</p>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>Business Analyst Workspace</p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: Quick KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpis.map((kpi, index) => (
          <div key={index} className="p-4 rounded-[var(--radius-md)] border hover:border-[var(--color-accent-teal)]/50 transition-colors cursor-pointer group" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
            <div className="flex justify-between items-start mb-2">
              <div className="p-2 rounded-lg bg-[var(--color-bg-secondary)] group-hover:scale-110 transition-transform">
                {ICONS[kpi.label] || <CheckSquare size={18} />}
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold px-1.5 py-0.5 rounded ${
                kpi.trend === 'up' ? 'bg-emerald-500/10 text-emerald-500' :
                kpi.trend === 'down' ? 'bg-rose-500/10 text-rose-500' :
                'bg-slate-500/10 text-slate-400'
              }`}>
                {kpi.trend === 'up' && <TrendingUp size={12} />}
                {kpi.trend === 'down' && <TrendingDown size={12} />}
                {kpi.trend === 'neutral' && <Minus size={12} />}
                {kpi.change}
              </div>
            </div>
            <h3 className="text-2xl font-bold mt-1" style={{ color: 'var(--color-text-primary)' }}>{kpi.value}</h3>
            <div className="flex items-center justify-between mt-1">
              <p className="text-xs font-medium" style={{ color: 'var(--color-text-muted)' }}>{kpi.label}</p>
              <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity text-[var(--color-accent-teal)]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
