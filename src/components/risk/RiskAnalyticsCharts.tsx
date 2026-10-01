// ── Risk Analytics Charts ─────────────────────────────────────────────────────
import { Sparkles } from 'lucide-react';
import type { RiskAnalytics } from '../../types/risks';

interface RiskAnalyticsChartsProps {
  analytics: RiskAnalytics;
}

function BarChart({ data, labelKey, valueKey, color }: { data: Record<string, unknown>[]; labelKey: string; valueKey: string; color: string }) {
  const max = Math.max(...data.map((d) => Number(d[valueKey])), 1);
  return (
    <div className="space-y-2">
      {data.map((item, i) => (
        <div key={i} className="flex items-center gap-3">
          <span className="text-[11px] w-20 truncate text-right" style={{ color: 'var(--color-text-muted)' }}>
            {String(item[labelKey])}
          </span>
          <div className="flex-1 h-5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${(Number(item[valueKey]) / max) * 100}%`, background: color }}
            />
          </div>
          <span className="text-[11px] font-bold w-8 text-right" style={{ color }}>
            {String(item[valueKey])}
          </span>
        </div>
      ))}
    </div>
  );
}

function StackedBarChart({ data }: { data: RiskAnalytics['riskBySprint'] }) {
  return (
    <div className="flex items-end gap-2 h-32">
      {data.map((item) => {
        const total = item.critical + item.high + item.medium + item.low;
        const max = 12;
        return (
          <div key={item.sprint} className="flex-1 flex flex-col items-center gap-1">
            <div className="w-full flex flex-col-reverse rounded-t-md overflow-hidden" style={{ height: `${(total / max) * 100}%`, minHeight: 4 }}>
              {item.low > 0 && <div style={{ height: `${(item.low / total) * 100}%`, background: '#22c55e' }} />}
              {item.medium > 0 && <div style={{ height: `${(item.medium / total) * 100}%`, background: '#f59e0b' }} />}
              {item.high > 0 && <div style={{ height: `${(item.high / total) * 100}%`, background: '#f97316' }} />}
              {item.critical > 0 && <div style={{ height: `${(item.critical / total) * 100}%`, background: '#ef4444' }} />}
            </div>
            <span className="text-[9px]" style={{ color: 'var(--color-text-muted)' }}>{item.sprint.replace('Sprint ', 'S')}</span>
          </div>
        );
      })}
    </div>
  );
}

function DonutChart({ data }: { data: RiskAnalytics['riskByCategory'] }) {
  const total = data.reduce((sum, d) => sum + d.count, 0);
  let currentAngle = 0;

  return (
    <div className="flex items-center gap-6">
      <svg viewBox="0 0 100 100" className="w-28 h-28 shrink-0">
        {data.map((item) => {
          const angle = (item.count / total) * 360;
          const startAngle = currentAngle;
          currentAngle += angle;
          const endAngle = currentAngle;
          const largeArc = angle > 180 ? 1 : 0;
          const sr = (Math.PI / 180) * startAngle;
          const er = (Math.PI / 180) * endAngle;
          const x1 = 50 + 40 * Math.cos(sr);
          const y1 = 50 + 40 * Math.sin(sr);
          const x2 = 50 + 40 * Math.cos(er);
          const y2 = 50 + 40 * Math.sin(er);
          const ix1 = 50 + 25 * Math.cos(er);
          const iy1 = 50 + 25 * Math.sin(er);
          const ix2 = 50 + 25 * Math.cos(sr);
          const iy2 = 50 + 25 * Math.sin(sr);

          return (
            <path
              key={item.category}
              d={`M ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} L ${ix1} ${iy1} A 25 25 0 ${largeArc} 0 ${ix2} ${iy2} Z`}
              fill={item.color}
              opacity={0.8}
              stroke="var(--color-bg-secondary)"
              strokeWidth={1}
            />
          );
        })}
        <text x="50" y="48" textAnchor="middle" fill="var(--color-text-primary)" fontSize="14" fontWeight="800">{total}</text>
        <text x="50" y="60" textAnchor="middle" fill="var(--color-text-muted)" fontSize="7">Total</text>
      </svg>
      <div className="space-y-1">
        {data.map((item) => (
          <div key={item.category} className="flex items-center gap-2 text-[11px]">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: item.color }} />
            <span style={{ color: 'var(--color-text-secondary)' }}>{item.category}</span>
            <span className="font-bold" style={{ color: item.color }}>{item.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function RiskAnalyticsCharts({ analytics }: RiskAnalyticsChartsProps) {
  const cards = [
    {
      title: 'Risk Trend',
      content: (
        <BarChart data={analytics.riskTrend as unknown as Record<string, unknown>[]} labelKey="period" valueKey="count" color="#6366f1" />
      ),
    },
    {
      title: 'Risk Categories',
      content: <DonutChart data={analytics.riskByCategory} />,
    },
    {
      title: 'Risk Sources',
      content: (
        <BarChart data={analytics.riskBySources as unknown as Record<string, unknown>[]} labelKey="source" valueKey="count" color="#14b8a6" />
      ),
    },
    {
      title: 'Risk by Sprint',
      content: (
        <div>
          <StackedBarChart data={analytics.riskBySprint} />
          <div className="flex items-center gap-3 mt-2 text-[10px] justify-center" style={{ color: 'var(--color-text-muted)' }}>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm" style={{ background: '#ef4444' }} /> Critical</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm" style={{ background: '#f97316' }} /> High</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm" style={{ background: '#f59e0b' }} /> Medium</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm" style={{ background: '#22c55e' }} /> Low</span>
          </div>
        </div>
      ),
    },
    {
      title: 'Top Risk Owners',
      content: (
        <div className="space-y-2">
          {analytics.topOwners.map((o) => (
            <div key={o.owner} className="flex items-center justify-between">
              <span className="text-[11px]" style={{ color: 'var(--color-text-secondary)' }}>{o.owner}</span>
              <div className="flex gap-2">
                <span className="text-[11px] font-bold" style={{ color: '#ef4444' }}>{o.openRisks} open</span>
                <span className="text-[11px] font-bold" style={{ color: '#22c55e' }}>{o.resolvedRisks} resolved</span>
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'Open vs Closed',
      content: (
        <div className="flex items-end gap-3 h-28">
          {analytics.openVsClosed.map((m) => (
            <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full flex gap-0.5 justify-center" style={{ height: '100%' }}>
                <div className="w-1/3 flex flex-col justify-end">
                  <div className="rounded-t-sm" style={{ height: `${(m.opened / 10) * 100}%`, background: '#ef4444', minHeight: 2 }} />
                </div>
                <div className="w-1/3 flex flex-col justify-end">
                  <div className="rounded-t-sm" style={{ height: `${(m.closed / 10) * 100}%`, background: '#22c55e', minHeight: 2 }} />
                </div>
              </div>
              <span className="text-[9px]" style={{ color: 'var(--color-text-muted)' }}>{m.month}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'Risk by Release',
      content: (
        <div className="space-y-3">
          {analytics.riskByRelease.map((r) => (
            <div key={r.release}>
              <div className="flex justify-between text-[11px] mb-1">
                <span style={{ color: 'var(--color-text-secondary)' }}>{r.release}</span>
                <span style={{ color: 'var(--color-text-muted)' }}>{r.resolved}/{r.total} resolved</span>
              </div>
              <div className="w-full h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <div className="h-full rounded-full" style={{ width: `${(r.resolved / r.total) * 100}%`, background: '#22c55e' }} />
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'AI Detection Accuracy',
      content: (
        <div className="flex flex-col items-center gap-2 py-4">
          <div className="relative w-24 h-24">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
              <circle
                cx="50" cy="50" r="42" fill="none"
                stroke="#14b8a6"
                strokeWidth="8"
                strokeDasharray={`${analytics.aiDetectionAccuracy * 2.64} 264`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xl font-black" style={{ color: '#14b8a6' }}>{analytics.aiDetectionAccuracy}%</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs" style={{ color: '#14b8a6' }}>
            <Sparkles size={12} />
            <span className="font-semibold">AI Accuracy</span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className="rounded-xl border p-4"
          style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}
        >
          <h4 className="text-xs font-semibold mb-4" style={{ color: 'var(--color-text-muted)' }}>
            {card.title}
          </h4>
          {card.content}
        </div>
      ))}
    </div>
  );
}
