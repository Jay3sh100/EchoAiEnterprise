import type { AgentActivity } from '../../types/agents';

interface ActivityTimelineProps {
  activities: AgentActivity[];
}

export default function ActivityTimeline({ activities }: ActivityTimelineProps) {
  return (
    <div className="relative pl-4 border-l border-white/10 space-y-6">
      {activities.map(act => (
        <div key={act.id} className="relative">
          <div 
            className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full ring-4 ring-[#0a0a0a]"
            style={{ backgroundColor: act.color }}
          />
          <div className="pl-4">
            <div className="flex items-center gap-2 mb-1 text-xs">
              <span className="font-bold" style={{ color: act.color }}>{act.agentName}</span>
              <span className="text-gray-400">{act.action}</span>
              <span className="text-gray-500 ml-auto text-[10px]">{act.timestamp}</span>
            </div>
            <p className="text-xs text-gray-300">{act.details}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
