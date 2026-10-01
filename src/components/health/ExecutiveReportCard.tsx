// ── Executive Report Card ─────────────────────────────────────────────────────
import { FileDown, Share2, Mail, CheckCircle, AlertTriangle, Flag, Clock, Link2, Zap } from 'lucide-react';
import type { ExecutiveSummary } from '../../types/health';
import CircularHealthMeter from './CircularHealthMeter';

interface ExecutiveReportCardProps {
  summary: ExecutiveSummary;
}

const SEVERITY_COLORS: Record<string, { text: string; bg: string }> = {
  Critical: { text: '#ef4444', bg: '#ef444415' },
  High:     { text: '#f97316', bg: '#f9731615' },
  Medium:   { text: '#f59e0b', bg: '#f59e0b15' },
};
const MILESTONE_COLORS: Record<string, { text: string; bg: string }> = {
  at_risk:  { text: '#f59e0b', bg: '#f59e0b15' },
  on_track: { text: '#22c55e', bg: '#22c55e15' },
  delayed:  { text: '#ef4444', bg: '#ef444415' },
};

export default function ExecutiveReportCard({ summary }: ExecutiveReportCardProps) {
  const generatedDate = new Date(summary.generatedAt).toLocaleString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit',
  });

  return (
    <div className="space-y-6">
      {/* Report header */}
      <div
        className="rounded-xl border p-6"
        style={{ background: 'var(--color-bg-secondary)', borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <div className="flex items-start gap-6 flex-wrap">
          <CircularHealthMeter
            score={summary.overallHealth}
            grade={summary.grade}
            size={140}
            animated={false}
            showLabel
          />
          <div className="flex-1 min-w-[240px]">
            <div className="flex items-center gap-3 mb-2">
              <span
                className="text-xs font-semibold px-2 py-0.5 rounded-full"
                style={{ background: '#14b8a615', color: '#14b8a6' }}
              >
                AI-Generated Executive Report
              </span>
              <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                {generatedDate}
              </span>
            </div>
            <h2 className="text-base font-bold leading-snug mb-3" style={{ color: 'var(--color-text-primary)' }}>
              Project Health Executive Summary
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
              {summary.headline}
            </p>
            <div className="flex gap-2 mt-4">
              <button
                type="button"
                className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-semibold transition-all hover:opacity-90"
                style={{ background: '#14b8a620', color: '#14b8a6', border: '1px solid #14b8a630' }}
              >
                <FileDown size={13} /> Export PDF
              </button>
              <button
                type="button"
                className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-semibold transition-all hover:opacity-90"
                style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-secondary)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <Share2 size={13} /> Share
              </button>
              <button
                type="button"
                className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-semibold transition-all hover:opacity-90"
                style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-secondary)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <Mail size={13} /> Email
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Major Wins */}
        <div className="rounded-xl border p-4 space-y-3" style={{ background: 'var(--color-bg-secondary)', borderColor: '#22c55e20' }}>
          <div className="flex items-center gap-2">
            <CheckCircle size={15} color="#22c55e" />
            <h3 className="text-sm font-semibold" style={{ color: '#22c55e' }}>Major Wins</h3>
          </div>
          {summary.majorWins.map((w, i) => (
            <div key={i} className="pl-3 border-l-2" style={{ borderColor: '#22c55e40' }}>
              <p className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>{w.title}</p>
              <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{w.detail}</p>
            </div>
          ))}
        </div>

        {/* Major Concerns */}
        <div className="rounded-xl border p-4 space-y-3" style={{ background: 'var(--color-bg-secondary)', borderColor: '#ef444420' }}>
          <div className="flex items-center gap-2">
            <AlertTriangle size={15} color="#ef4444" />
            <h3 className="text-sm font-semibold" style={{ color: '#ef4444' }}>Major Concerns</h3>
          </div>
          {summary.majorConcerns.map((c, i) => {
            const sc = SEVERITY_COLORS[c.severity] || SEVERITY_COLORS['Medium'];
            return (
              <div key={i} className="pl-3 border-l-2" style={{ borderColor: sc.text + '40' }}>
                <div className="flex items-center gap-2">
                  <p className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>{c.title}</p>
                  <span className="text-[11px] px-1.5 py-0.5 rounded font-semibold" style={{ background: sc.bg, color: sc.text }}>{c.severity}</span>
                </div>
                <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{c.detail}</p>
              </div>
            );
          })}
        </div>

        {/* Top Risks */}
        <div className="rounded-xl border p-4 space-y-3" style={{ background: 'var(--color-bg-secondary)', borderColor: 'rgba(255,255,255,0.06)' }}>
          <div className="flex items-center gap-2">
            <Flag size={15} color="#f97316" />
            <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>Top Risks</h3>
          </div>
          {summary.topRisks.map((r, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ background: '#ef444415', color: '#ef4444' }}>{i + 1}</span>
              <div>
                <p className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>{r.title}</p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
                  Prob: <span style={{ color: '#ef4444' }}>{r.probability}</span> · Impact: {r.impact}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Pending Decisions */}
        <div className="rounded-xl border p-4 space-y-3" style={{ background: 'var(--color-bg-secondary)', borderColor: 'rgba(255,255,255,0.06)' }}>
          <div className="flex items-center gap-2">
            <Clock size={15} color="#f59e0b" />
            <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>Pending Decisions</h3>
          </div>
          {summary.pendingDecisions.map((d, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="text-xs font-bold px-1.5 py-0.5 rounded shrink-0" style={{ background: '#f59e0b15', color: '#f59e0b' }}>
                {d.daysOpen}d
              </span>
              <div>
                <p className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>{d.title}</p>
                <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{d.priority} priority</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Milestones */}
      <div className="rounded-xl border p-4" style={{ background: 'var(--color-bg-secondary)', borderColor: 'rgba(255,255,255,0.06)' }}>
        <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--color-text-primary)' }}>Upcoming Milestones</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {summary.upcomingMilestones.map((m, i) => {
            const mc = MILESTONE_COLORS[m.status] || MILESTONE_COLORS['on_track'];
            return (
              <div key={i} className="rounded-lg p-3 text-center" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <p className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>{m.title}</p>
                <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                  {new Date(m.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </p>
                <span className="text-[11px] font-semibold mt-1 inline-block px-1.5 py-0.5 rounded" style={{ background: mc.bg, color: mc.text }}>
                  {m.status === 'at_risk' ? 'At Risk' : m.status === 'on_track' ? 'On Track' : 'Delayed'}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Critical Dependencies */}
      <div className="rounded-xl border p-4" style={{ background: 'var(--color-bg-secondary)', borderColor: '#f9731620' }}>
        <div className="flex items-center gap-2 mb-3">
          <Link2 size={15} color="#f97316" />
          <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>Critical Dependencies</h3>
        </div>
        <div className="space-y-2">
          {summary.criticalDependencies.map((d, i) => (
            <div key={i} className="flex items-center justify-between text-xs py-2 border-b last:border-0" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
              <span style={{ color: 'var(--color-text-secondary)' }}>{d.title}</span>
              <div className="flex items-center gap-3">
                <span style={{ color: 'var(--color-text-muted)' }}>{d.owner}</span>
                <span style={{ color: '#ef4444' }}>{d.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Executive Actions */}
      <div className="rounded-xl border p-4" style={{ background: 'var(--color-bg-secondary)', borderColor: '#14b8a620' }}>
        <div className="flex items-center gap-2 mb-3">
          <Zap size={15} color="#14b8a6" />
          <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>Recommended Executive Actions</h3>
        </div>
        <div className="space-y-2">
          {summary.recommendedActions.map((a, i) => (
            <div key={i} className="flex items-center gap-3 text-xs py-2 border-b last:border-0" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
              <span className="font-bold w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ background: '#14b8a615', color: '#14b8a6' }}>{i + 1}</span>
              <span className="flex-1" style={{ color: 'var(--color-text-secondary)' }}>{a.action}</span>
              <span className="font-semibold shrink-0" style={{ color: '#22c55e' }}>{a.expectedImpact}</span>
              <span className="shrink-0" style={{ color: 'var(--color-text-muted)' }}>Due {new Date(a.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
