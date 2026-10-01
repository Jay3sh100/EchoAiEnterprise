// ── Resource Capacity Chart ───────────────────────────────────────────────────
import { Users, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { ResourceCapacity } from '../../types/executive';

interface ResourceCapacityChartProps {
  resources: ResourceCapacity[];
}

export default function ResourceCapacityChart({ resources }: ResourceCapacityChartProps) {
  return (
    <div className="space-y-4">
      {resources.map(res => (
        <div key={res.teamId} className="rounded-xl border p-4 bg-black/20 border-white/10">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Users size={16} className="text-gray-400" />
              {res.teamName}
            </h4>
            <div className="text-xs font-black" style={{ color: res.utilization > 100 ? '#ef4444' : res.utilization > 85 ? '#f97316' : '#22c55e' }}>
              {res.utilization}% Utilized
            </div>
          </div>
          
          <div className="h-2 rounded-full bg-white/5 overflow-hidden mb-3">
            <div 
              className="h-full rounded-full transition-all"
              style={{ 
                width: `${Math.min(100, res.utilization)}%`, 
                background: res.utilization > 100 ? '#ef4444' : res.utilization > 85 ? '#f97316' : '#22c55e' 
              }} 
            />
          </div>

          <div className="flex items-center justify-between text-[10px]">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-gray-400">
                <Clock size={12} /> {res.meetingLoad}
              </span>
              <span className="flex items-center gap-1" style={{ color: res.burnoutRisk === 'High' ? '#ef4444' : res.burnoutRisk === 'Medium' ? '#f59e0b' : '#22c55e' }}>
                {res.burnoutRisk === 'High' ? <AlertTriangle size={12} /> : <CheckCircle2 size={12} />} 
                {res.burnoutRisk} Burnout Risk
              </span>
            </div>
            <div className="text-gray-300 font-semibold">{res.availability}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
