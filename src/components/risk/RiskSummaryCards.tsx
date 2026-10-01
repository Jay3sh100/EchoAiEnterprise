// ── Risk Summary Cards ────────────────────────────────────────────────────────
import { ShieldAlert, AlertTriangle, AlertCircle, Shield, CheckCircle, Sparkles, Clock, Wrench } from 'lucide-react';
import type { Risk } from '../../types/risks';

interface RiskSummaryCardsProps {
  risks: Risk[];
}

export default function RiskSummaryCards({ risks }: RiskSummaryCardsProps) {
  const total = risks.length;
  const critical = risks.filter((r) => r.severity === 'Critical').length;
  const high = risks.filter((r) => r.severity === 'High').length;
  const medium = risks.filter((r) => r.severity === 'Medium').length;
  const low = risks.filter((r) => r.severity === 'Low').length;
  const resolved = risks.filter((r) => r.status === 'Resolved' || r.status === 'Closed').length;
  const aiDetected = risks.filter((r) => r.source === 'AI').length;
  const pendingReview = risks.filter((r) => r.status === 'Open').length;
  const mitigating = risks.filter((r) => r.status === 'Mitigating').length;

  const cards = [
    { label: 'Total Risks', value: total, icon: ShieldAlert, color: '#6366f1' },
    { label: 'Critical', value: critical, icon: AlertTriangle, color: '#ef4444' },
    { label: 'High', value: high, icon: AlertCircle, color: '#f97316' },
    { label: 'Medium', value: medium, icon: Shield, color: '#f59e0b' },
    { label: 'Low', value: low, icon: Shield, color: '#22c55e' },
    { label: 'Resolved', value: resolved, icon: CheckCircle, color: '#14b8a6' },
    { label: 'AI Detected', value: aiDetected, icon: Sparkles, color: '#8b5cf6' },
    { label: 'Pending Review', value: pendingReview, icon: Clock, color: '#f59e0b' },
    { label: 'Mitigating', value: mitigating, icon: Wrench, color: '#3b82f6' },
  ];

  return (
    <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-xl border p-3 flex flex-col items-center gap-1.5 transition-all hover:scale-[1.02]"
            style={{
              background: 'var(--color-bg-secondary)',
              borderColor: `${card.color}25`,
            }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: `${card.color}15` }}
            >
              <Icon size={16} color={card.color} />
            </div>
            <span className="text-lg font-bold" style={{ color: card.color }}>
              {card.value}
            </span>
            <span className="text-[10px] text-center leading-tight" style={{ color: 'var(--color-text-muted)' }}>
              {card.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
