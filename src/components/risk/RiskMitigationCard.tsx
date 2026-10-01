// ── Risk Mitigation Card ──────────────────────────────────────────────────────
import { CheckCircle, Clock, AlertCircle, Lock, User, Calendar, TrendingUp } from 'lucide-react';
import type { RiskMitigationStep } from '../../types/risks';

interface RiskMitigationCardProps {
  step: RiskMitigationStep;
  onStatusChange?: (stepId: string, newStatus: RiskMitigationStep['status']) => void;
}

const STATUS_CONFIG = {
  Pending:       { icon: Clock, color: '#f59e0b', bg: '#f59e0b15' },
  'In Progress': { icon: AlertCircle, color: '#6366f1', bg: '#6366f115' },
  Completed:     { icon: CheckCircle, color: '#22c55e', bg: '#22c55e15' },
  Blocked:       { icon: Lock, color: '#ef4444', bg: '#ef444415' },
};

const PRIORITY_COLORS = {
  Critical: '#ef4444',
  High: '#f97316',
  Medium: '#f59e0b',
  Low: '#22c55e',
};

export default function RiskMitigationCard({ step, onStatusChange }: RiskMitigationCardProps) {
  const config = STATUS_CONFIG[step.status];
  const Icon = config.icon;
  const priorityColor = PRIORITY_COLORS[step.priority];

  return (
    <div
      className="rounded-xl border p-4 transition-all hover:border-opacity-60"
      style={{ background: 'var(--color-bg-secondary)', borderColor: `${config.color}30` }}
    >
      <div className="flex items-start gap-3">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: config.bg }}
        >
          <Icon size={17} color={config.color} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h4 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
              {step.title}
            </h4>
            <span
              className="text-[11px] font-semibold px-2 py-0.5 rounded-full shrink-0"
              style={{ background: `${priorityColor}20`, color: priorityColor }}
            >
              {step.priority}
            </span>
          </div>
          <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            {step.description}
          </p>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 mt-3 text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
            <div className="flex items-center gap-1">
              <User size={11} />
              <span>{step.owner}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={11} />
              <span>ETA: {new Date(step.estimatedResolution).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-1" style={{ color: '#22c55e' }}>
              <TrendingUp size={11} />
              <span>+{step.expectedHealthImprovement}% health</span>
            </div>
          </div>

          {/* Dependencies */}
          {step.dependencies.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {step.dependencies.map((dep) => (
                <span
                  key={dep}
                  className="text-[10px] px-1.5 py-0.5 rounded font-medium"
                  style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-muted)' }}
                >
                  🔗 {dep}
                </span>
              ))}
            </div>
          )}

          {/* Action buttons */}
          <div className="flex gap-2 mt-3">
            {step.status === 'Pending' && (
              <>
                <button
                  type="button"
                  onClick={() => onStatusChange?.(step.id, 'In Progress')}
                  className="text-[11px] font-semibold px-3 py-1.5 rounded-lg transition-colors"
                  style={{ background: '#6366f120', color: '#6366f1' }}
                >
                  Start
                </button>
                <button
                  type="button"
                  className="text-[11px] font-semibold px-3 py-1.5 rounded-lg transition-colors"
                  style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-muted)' }}
                >
                  Assign
                </button>
              </>
            )}
            {step.status === 'In Progress' && (
              <>
                <button
                  type="button"
                  onClick={() => onStatusChange?.(step.id, 'Completed')}
                  className="text-[11px] font-semibold px-3 py-1.5 rounded-lg transition-colors"
                  style={{ background: '#22c55e20', color: '#22c55e' }}
                >
                  Resolve
                </button>
                <button
                  type="button"
                  className="text-[11px] font-semibold px-3 py-1.5 rounded-lg transition-colors"
                  style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-muted)' }}
                >
                  Track Progress
                </button>
              </>
            )}
            {step.status === 'Completed' && step.completedAt && (
              <span className="text-[11px]" style={{ color: '#22c55e' }}>
                ✓ Completed {new Date(step.completedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
