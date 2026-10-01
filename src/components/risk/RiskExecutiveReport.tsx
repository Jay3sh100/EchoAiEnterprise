// ── Risk Executive Report ─────────────────────────────────────────────────────
import { Download, Share2, Mail, AlertTriangle, CheckCircle, TrendingUp, Clock, Shield, Target } from 'lucide-react';
import type { RiskExecutiveReport as ReportType } from '../../types/risks';

interface RiskExecutiveReportProps {
  report: ReportType;
}

export default function RiskExecutiveReport({ report }: RiskExecutiveReportProps) {
  const generated = new Date(report.generatedAt).toLocaleString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit',
  });

  const scoreColor = report.overallRiskScore >= 70 ? '#ef4444' : report.overallRiskScore >= 50 ? '#f59e0b' : '#22c55e';

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="rounded-xl border p-5" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-lg font-black" style={{ color: 'var(--color-text-primary)' }}>
              AI Risk Executive Report
            </h2>
            <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
              Generated: {generated}
            </p>
          </div>
          <div className="flex gap-2">
            <button type="button" className="flex items-center gap-1.5 text-[11px] px-3 py-2 rounded-lg font-semibold" style={{ background: '#14b8a620', color: '#14b8a6' }}>
              <Download size={13} /> Export PDF
            </button>
            <button type="button" className="flex items-center gap-1.5 text-[11px] px-3 py-2 rounded-lg font-semibold" style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-muted)' }}>
              <Share2 size={13} /> Share
            </button>
            <button type="button" className="flex items-center gap-1.5 text-[11px] px-3 py-2 rounded-lg font-semibold" style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-muted)' }}>
              <Mail size={13} /> Email
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
          {[
            { label: 'Total Risks', value: report.totalRisks, color: '#6366f1' },
            { label: 'Critical', value: report.criticalCount, color: '#ef4444' },
            { label: 'Resolved This Sprint', value: report.resolvedThisSprint, color: '#22c55e' },
            { label: 'Risk Score', value: report.overallRiskScore, color: scoreColor },
          ].map((card) => (
            <div key={card.label} className="rounded-lg p-3 text-center" style={{ background: `${card.color}10` }}>
              <div className="text-2xl font-black" style={{ color: card.color }}>{card.value}</div>
              <div className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>{card.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Risks */}
      <div className="rounded-xl border p-5" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
        <h3 className="text-sm font-semibold flex items-center gap-2 mb-3" style={{ color: '#ef4444' }}>
          <AlertTriangle size={15} /> Top Risks
        </h3>
        <div className="space-y-2">
          {report.topRisks.map((risk) => (
            <div key={risk.id} className="flex items-center gap-3 p-2.5 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)' }}>
              <span className="font-mono text-[11px] font-bold" style={{ color: '#14b8a6' }}>{risk.id}</span>
              <span className="flex-1 text-xs" style={{ color: 'var(--color-text-secondary)' }}>{risk.title}</span>
              <span className="text-[11px] px-2 py-0.5 rounded-full" style={{ background: risk.severity === 'Critical' ? '#ef444420' : '#f9731620', color: risk.severity === 'Critical' ? '#ef4444' : '#f97316' }}>
                {risk.severity}
              </span>
              <span className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>{risk.probability}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Critical Issues */}
        <div className="rounded-xl border p-5" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
          <h3 className="text-sm font-semibold flex items-center gap-2 mb-3" style={{ color: '#ef4444' }}>
            <Shield size={15} /> Critical Issues
          </h3>
          <div className="space-y-3">
            {report.criticalIssues.map((issue, i) => (
              <div key={i}>
                <h4 className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>{issue.title}</h4>
                <p className="text-[11px] mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{issue.detail}</p>
                <span className="text-[10px] flex items-center gap-1 mt-1" style={{ color: '#f59e0b' }}>
                  <Clock size={10} /> Deadline: {new Date(issue.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Risks */}
        <div className="rounded-xl border p-5" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
          <h3 className="text-sm font-semibold flex items-center gap-2 mb-3" style={{ color: '#f59e0b' }}>
            <TrendingUp size={15} /> Upcoming Risks
          </h3>
          <div className="space-y-3">
            {report.upcomingRisks.map((risk, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="flex-1">
                  <h4 className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>{risk.title}</h4>
                  <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
                    Expected: {new Date(risk.expectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                </div>
                <span className="text-xs font-bold" style={{ color: '#f59e0b' }}>{risk.probability}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mitigation Progress */}
      <div className="rounded-xl border p-5" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
        <h3 className="text-sm font-semibold flex items-center gap-2 mb-3" style={{ color: 'var(--color-text-primary)' }}>
          <Target size={15} /> Mitigation Progress
        </h3>
        {report.mitigationProgress.map((p, i) => (
          <div key={i} className="flex items-center gap-6">
            <div className="flex-1">
              <div className="w-full h-3 rounded-full flex overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <div style={{ width: `${(p.completed / p.total) * 100}%`, background: '#22c55e' }} />
                <div style={{ width: `${(p.inProgress / p.total) * 100}%`, background: '#6366f1' }} />
                <div style={{ width: `${(p.pending / p.total) * 100}%`, background: '#f59e0b' }} />
              </div>
            </div>
            <div className="flex gap-4 text-[11px]">
              <span style={{ color: '#22c55e' }}>{p.completed} done</span>
              <span style={{ color: '#6366f1' }}>{p.inProgress} active</span>
              <span style={{ color: '#f59e0b' }}>{p.pending} pending</span>
            </div>
          </div>
        ))}
      </div>

      {/* Executive Recommendations */}
      <div className="rounded-xl border p-5" style={{ background: 'var(--color-bg-secondary)', borderColor: '#14b8a625' }}>
        <h3 className="text-sm font-semibold flex items-center gap-2 mb-3" style={{ color: '#14b8a6' }}>
          <CheckCircle size={15} /> Executive Recommendations
        </h3>
        <div className="space-y-2">
          {report.executiveRecommendations.map((rec, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)' }}>
              <span
                className="text-[11px] font-semibold px-2 py-0.5 rounded-full shrink-0 mt-0.5"
                style={{
                  background: rec.priority === 'Critical' ? '#ef444420' : rec.priority === 'High' ? '#f9731620' : '#f59e0b20',
                  color: rec.priority === 'Critical' ? '#ef4444' : rec.priority === 'High' ? '#f97316' : '#f59e0b',
                }}
              >
                {rec.priority}
              </span>
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>{rec.action}</h4>
                <div className="flex items-center gap-3 mt-1 text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
                  <span style={{ color: '#22c55e' }}>Impact: {rec.expectedImpact}</span>
                  <span>By: {new Date(rec.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Delivery Impact */}
        <div className="mt-4 p-3 rounded-lg text-xs" style={{ background: '#6366f108', color: 'var(--color-text-secondary)' }}>
          <span className="font-semibold" style={{ color: '#6366f1' }}>Expected Delivery Impact: </span>
          {report.expectedDeliveryImpact}
        </div>
      </div>
    </div>
  );
}
