// ── Portfolio Timeline Widget ─────────────────────────────────────────────────
import { Flag, Rocket, ShieldAlert } from 'lucide-react';
import type { PortfolioProject } from '../../types/executive';

interface PortfolioTimelineWidgetProps {
  projects: PortfolioProject[];
}

export default function PortfolioTimelineWidget({ projects }: PortfolioTimelineWidgetProps) {
  // Mocking future timeline events based on the projects
  const timelineMonths = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'];

  return (
    <div className="w-full overflow-x-auto custom-scrollbar pb-4">
      <div className="min-w-[800px]">
        {/* Timeline Axis */}
        <div className="flex border-b border-white/10 mb-4 pb-2">
          <div className="w-48 shrink-0" />
          {timelineMonths.map(month => (
            <div key={month} className="flex-1 text-center text-xs font-bold text-gray-500 uppercase">
              {month}
            </div>
          ))}
        </div>

        {/* Project Tracks */}
        <div className="space-y-4">
          {projects.map((project, i) => {
            // Pseudo-random layout for demo
            const startCol = (i % 3);
            const duration = 2 + (i % 3);
            const isAtRisk = project.status === 'At Risk' || project.status === 'Critical';
            
            return (
              <div key={project.id} className="flex items-center group">
                <div className="w-48 shrink-0 pr-4">
                  <div className="text-xs font-bold text-white truncate">{project.name}</div>
                  <div className="text-[10px] text-gray-500">{project.currentSprint}</div>
                </div>
                
                <div className="flex-1 flex relative h-8 bg-white/5 rounded-full">
                  {/* Track Fill */}
                  <div 
                    className="absolute h-full rounded-full flex items-center justify-between px-3 border border-white/10 transition-all cursor-pointer hover:brightness-125"
                    style={{ 
                      left: `${(startCol / 6) * 100}%`, 
                      width: `${(duration / 6) * 100}%`,
                      background: isAtRisk ? '#ef444430' : '#8b5cf630'
                    }}
                  >
                    <Flag size={12} style={{ color: isAtRisk ? '#ef4444' : '#a855f7' }} />
                    {isAtRisk ? <ShieldAlert size={12} color="#ef4444" /> : <Rocket size={12} color="#a855f7" />}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
