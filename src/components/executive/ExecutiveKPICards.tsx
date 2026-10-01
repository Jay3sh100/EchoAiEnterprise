// ── Executive KPI Cards ───────────────────────────────────────────────────────
import { TrendingUp, ShieldAlert, CheckCircle2, AlertTriangle, Zap, Activity, Clock, Crosshair } from 'lucide-react';
import type { ExecutiveKPIs } from '../../types/executive';

interface ExecutiveKPICardsProps {
  kpis: ExecutiveKPIs;
}

export default function ExecutiveKPICards({ kpis }: ExecutiveKPICardsProps) {
  const cards = [
    { label: 'Org Health Score', value: `${kpis.orgHealthScore}%`, icon: Activity, color: '#14b8a6' },
    { label: 'Projects On Track', value: kpis.projectsOnTrack, icon: CheckCircle2, color: '#22c55e' },
    { label: 'Projects At Risk', value: kpis.projectsAtRisk, icon: AlertTriangle, color: '#f59e0b' },
    { label: 'Critical Risks', value: kpis.criticalRisks, icon: ShieldAlert, color: '#ef4444' },
    { label: 'Pending Decisions', value: kpis.pendingDecisions, icon: Clock, color: '#8b5cf6' },
    { label: 'Upcoming Releases', value: kpis.upcomingReleases, icon: Zap, color: '#0ea5e9' },
    { label: 'AI Confidence', value: `${kpis.aiConfidence}%`, icon: Crosshair, color: '#ec4899' },
    { label: 'Delivery Confidence', value: `${kpis.portfolioDeliveryConfidence}%`, icon: TrendingUp, color: '#3b82f6' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <div key={i} className="rounded-xl border p-4 flex flex-col relative overflow-hidden group" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
          <div className="absolute -right-3 -bottom-3 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-500">
            <card.icon size={64} color={card.color} />
          </div>
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 rounded-lg" style={{ background: `${card.color}15`, color: card.color }}>
              <card.icon size={14} />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{card.label}</span>
          </div>
          <div className="text-2xl font-black mt-auto" style={{ color: card.color }}>
            {card.value}
          </div>
        </div>
      ))}
    </div>
  );
}
