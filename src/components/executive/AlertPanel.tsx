// ── Alert Panel ───────────────────────────────────────────────────────────────
import { AlertTriangle, ChevronRight, Zap } from 'lucide-react';
import type { AIAlert } from '../../types/executive';

interface AlertPanelProps {
  alerts: AIAlert[];
}

export default function AlertPanel({ alerts }: AlertPanelProps) {
  return (
    <div className="rounded-xl border bg-[#ef444405] border-[#ef444420] p-5 h-full flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
        <h3 className="text-sm font-bold text-red-500">Live AI Alerts</h3>
        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-red-500/20 text-red-500 ml-auto">
          {alerts.length} Critical
        </span>
      </div>

      <div className="space-y-3 flex-1 overflow-y-auto custom-scrollbar pr-2">
        {alerts.map((alert) => (
          <div key={alert.id} className="p-3 rounded-lg border border-red-500/20 bg-black/20 group relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full" style={{ background: alert.priority === 'Critical' ? '#ef4444' : alert.priority === 'High' ? '#f97316' : '#eab308' }} />
            <div className="pl-2">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold uppercase" style={{ color: alert.priority === 'Critical' ? '#ef4444' : alert.priority === 'High' ? '#f97316' : '#eab308' }}>
                  {alert.priority} • {alert.affectedProject}
                </span>
                <span className="text-[9px] text-gray-500">{alert.timestamp}</span>
              </div>
              <h4 className="text-xs font-bold text-white mb-2 leading-snug">{alert.title}</h4>
              <div className="text-[10px] text-gray-400 mb-2 border-l-2 border-white/10 pl-2">
                {alert.evidence}
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#14b8a6] bg-[#14b8a610] p-1.5 rounded">
                <Zap size={12} /> Action: {alert.suggestedAction}
              </div>
            </div>
          </div>
        ))}
        {alerts.length === 0 && (
          <div className="text-center py-8 text-xs text-gray-500">
            No active critical alerts.
          </div>
        )}
      </div>
    </div>
  );
}
