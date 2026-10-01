import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { TrendingUp, CheckSquare, Target, Activity, CheckCircle2, HeartHandshake, BrainCircuit, Zap, Flame } from 'lucide-react';
import Button from '../../../../components/ui/Button';

const KPI_ICONS: Record<string, React.ReactNode> = {
  healthScore: <Activity size={18} className="text-emerald-500" />,
  deliveryConfidence: <Target size={18} className="text-blue-500" />,
  roadmapProgress: <TrendingUp size={18} className="text-amber-500" />,
  featuresCompleted: <CheckSquare size={18} className="text-indigo-500" />,
  featuresInProgress: <Flame size={18} className="text-orange-500" />,
  upcomingReleases: <Zap size={18} className="text-purple-500" />,
  csat: <HeartHandshake size={18} className="text-rose-500" />,
  aiConfidence: <BrainCircuit size={18} className="text-[var(--color-accent-violet)]" />,
};

const KPI_LABELS: Record<string, string> = {
  healthScore: 'Health Score',
  deliveryConfidence: 'Delivery Confidence',
  roadmapProgress: 'Roadmap Progress',
  featuresCompleted: 'Features Shipped',
  featuresInProgress: 'In Progress',
  upcomingReleases: 'Upcoming Releases',
  csat: 'CSAT Score',
  aiConfidence: 'AI Confidence',
};

export default function PMWelcomeAndOverview() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  user, overview  } = data;
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      {/* HOME DASHBOARD: Hero Section */}
      <div className="p-6 rounded-[var(--radius-lg)] border backdrop-blur-sm relative overflow-hidden" style={{ borderColor: 'var(--color-border)', background: 'linear-gradient(135deg, rgba(20,184,166,0.05) 0%, rgba(139,92,246,0.05) 100%)' }}>
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-[var(--color-accent-violet)] opacity-10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
                Good Morning, {user.name.split(' ')[0]} 👋
              </h1>
              <div className="flex items-center gap-3 mt-2 text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                <span className="px-2 py-0.5 rounded bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>{user.currentProduct}</span>
                <span>•</span>
                <span className="text-[var(--color-accent-teal)]">{user.currentSprint}</span>
                <span>•</span>
                <span className="text-[var(--color-accent-violet)]">{user.releaseVersion} Release</span>
              </div>
            </div>
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>{today}</p>
              <div className="flex items-center gap-1 justify-end mt-1 text-xs font-bold text-amber-500">
                <Flame size={14} /> {user.daysUntilRelease} Days to Release
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 1: Product Overview (KPIs) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(overview).map(([key, value]) => (
          <div key={key} className="p-4 rounded-[var(--radius-md)] border hover:border-[var(--color-accent-violet)]/40 transition-colors cursor-pointer group" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
            <div className="flex justify-between items-start mb-2">
              <div className="p-2 rounded-lg bg-[var(--color-bg-secondary)] group-hover:scale-110 transition-transform">
                {KPI_ICONS[key] || <CheckSquare size={18} />}
              </div>
              {key.includes('onfidence') || key.includes('ealth') ? (
                <div className={`flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${(value as number) > 90 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
                  {(value as number) > 90 ? 'Excellent' : 'Good'}
                </div>
              ) : null}
            </div>
            <h3 className="text-2xl font-bold mt-1" style={{ color: 'var(--color-text-primary)' }}>
              {key === 'csat' ? Number(value).toFixed(1) : (value as React.ReactNode)}{key === 'healthScore' || key === 'deliveryConfidence' || key === 'aiConfidence' || key === 'roadmapProgress' ? '%' : ''}
            </h3>
            <p className="text-xs font-medium mt-1" style={{ color: 'var(--color-text-muted)' }}>{KPI_LABELS[key]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
