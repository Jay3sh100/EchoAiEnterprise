// ── Learning Dashboard ────────────────────────────────────────────────────────
import { TrendingUp, Link2, Search, BrainCircuit } from 'lucide-react';
import type { LearningHistoryEvent } from '../../types/intelligence';

interface LearningDashboardProps {
  events: LearningHistoryEvent[];
}

export default function LearningDashboard({ events }: LearningDashboardProps) {
  return (
    <div className="space-y-6">
      
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Knowledge Growth', val: '+12.4%', icon: TrendingUp, color: '#10b981' },
          { label: 'New Connections', val: '842', icon: Link2, color: '#3b82f6' },
          { label: 'Duplicates Detected', val: '14', icon: Search, color: '#f59e0b' },
          { label: 'Prediction Accuracy', val: '89.2%', icon: BrainCircuit, color: '#8b5cf6' },
        ].map((m, i) => (
          <div key={i} className="rounded-xl border p-4 flex items-center gap-4" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
            <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: `${m.color}20`, color: m.color }}>
              <m.icon size={18} />
            </div>
            <div>
              <div className="text-xl font-black" style={{ color: 'var(--color-text-primary)' }}>{m.val}</div>
              <div className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>{m.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* History List */}
      <div className="rounded-xl border p-5" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
        <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--color-text-primary)' }}>Recent AI Learnings</h3>
        <div className="space-y-3">
          {events.map((ev) => (
            <div key={ev.id} className="flex items-center gap-4 p-3 rounded-lg border group transition-colors hover:bg-white/[0.02]" style={{ background: 'rgba(255,255,255,0.01)', borderColor: 'rgba(255,255,255,0.05)' }}>
              <div className="w-20 text-[10px] font-semibold" style={{ color: 'var(--color-text-muted)' }}>
                {ev.date}
              </div>
              <div className="w-32">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--color-text-secondary)' }}>
                  {ev.type}
                </span>
              </div>
              <div className="flex-1 text-xs" style={{ color: 'var(--color-text-primary)' }}>
                {ev.description}
              </div>
              <div className="text-[10px] font-mono px-2 py-1 rounded bg-black/20" style={{ color: '#14b8a6' }}>
                {ev.impact}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
