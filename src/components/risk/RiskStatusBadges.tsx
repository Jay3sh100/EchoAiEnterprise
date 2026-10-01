// ── Risk Status Badges ────────────────────────────────────────────────────────
import type { RiskSeverity, RiskProbability, RiskStatus, RiskType, RiskSource } from '../../types/risks';

const SEV_COLORS: Record<RiskSeverity, { bg: string; text: string }> = {
  Critical: { bg: '#ef444420', text: '#ef4444' },
  High:     { bg: '#f9731620', text: '#f97316' },
  Medium:   { bg: '#f59e0b20', text: '#f59e0b' },
  Low:      { bg: '#22c55e20', text: '#22c55e' },
};

const STAT_COLORS: Record<RiskStatus, { bg: string; text: string }> = {
  Open:       { bg: '#ef444420', text: '#ef4444' },
  Monitoring: { bg: '#f59e0b20', text: '#f59e0b' },
  Mitigating: { bg: '#6366f120', text: '#6366f1' },
  Resolved:   { bg: '#22c55e20', text: '#22c55e' },
  Closed:     { bg: 'rgba(255,255,255,0.06)', text: 'var(--color-text-muted)' },
};

export function SeverityBadge({ severity }: { severity: RiskSeverity }) {
  const c = SEV_COLORS[severity];
  return (
    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full" style={{ background: c.bg, color: c.text }}>
      {severity}
    </span>
  );
}

export function StatusBadge({ status }: { status: RiskStatus }) {
  const c = STAT_COLORS[status];
  return (
    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full" style={{ background: c.bg, color: c.text }}>
      {status}
    </span>
  );
}

export function TypeBadge({ type }: { type: RiskType }) {
  return (
    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-muted)' }}>
      {type}
    </span>
  );
}

export function SourceBadge({ source }: { source: RiskSource }) {
  const isAI = source === 'AI';
  return (
    <span
      className="text-[11px] font-medium px-2 py-0.5 rounded-full"
      style={{
        background: isAI ? '#14b8a620' : 'rgba(255,255,255,0.06)',
        color: isAI ? '#14b8a6' : 'var(--color-text-muted)',
      }}
    >
      {isAI ? '🤖 AI' : source}
    </span>
  );
}

export function ProbabilityBadge({ probability }: { probability: RiskProbability }) {
  const colors: Record<RiskProbability, { bg: string; text: string }> = {
    'Very High': { bg: '#ef444420', text: '#ef4444' },
    High:        { bg: '#f9731620', text: '#f97316' },
    Medium:      { bg: '#f59e0b20', text: '#f59e0b' },
    Low:         { bg: '#22c55e20', text: '#22c55e' },
  };
  const c = colors[probability];
  return (
    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full" style={{ background: c.bg, color: c.text }}>
      {probability}
    </span>
  );
}
