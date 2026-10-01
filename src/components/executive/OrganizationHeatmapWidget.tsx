// ── Organization Heatmap Widget ───────────────────────────────────────────────
import { useState } from 'react';
import type { PortfolioProject } from '../../types/executive';

interface OrganizationHeatmapWidgetProps {
  projects: PortfolioProject[];
}

export default function OrganizationHeatmapWidget({ projects }: OrganizationHeatmapWidgetProps) {
  const dimensions = [
    'Timeline', 'Scope', 'Budget', 'Quality', 'Resources', 'Docs', 'Alignment', 'Testing', 'Dependencies', 'Risks'
  ];

  // Randomize health for the demo based on the project's overall healthScore
  const getCellColor = (score: number, row: number, col: number) => {
    // deterministic pseudo-random variance based on row, col, and base score
    const variance = ((row * 7 + col * 13) % 40) - 20; 
    const cellScore = Math.max(0, Math.min(100, score + variance));
    
    if (cellScore >= 85) return '#22c55e'; // Excellent
    if (cellScore >= 70) return '#10b981'; // Healthy
    if (cellScore >= 50) return '#f59e0b'; // Warning
    return '#ef4444'; // Critical
  };

  const [hoveredCell, setHoveredCell] = useState<{p: string, d: string} | null>(null);

  return (
    <div className="w-full overflow-x-auto custom-scrollbar">
      <div className="min-w-[800px] border rounded-xl overflow-hidden border-white/10 bg-[#111]">
        
        {/* Header Row */}
        <div className="flex border-b border-white/10 bg-black/40">
          <div className="w-48 p-3 text-[10px] font-bold text-gray-500 uppercase tracking-widest shrink-0 border-r border-white/10">
            Project
          </div>
          {dimensions.map(dim => (
            <div key={dim} className="flex-1 p-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center border-r border-white/5 last:border-0">
              {dim}
            </div>
          ))}
        </div>

        {/* Project Rows */}
        {projects.map((project, rIdx) => (
          <div key={project.id} className="flex border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors">
            <div className="w-48 p-3 text-xs font-bold text-white shrink-0 border-r border-white/10 flex items-center">
              <span className="truncate">{project.name}</span>
            </div>
            {dimensions.map((dim, cIdx) => {
              const color = getCellColor(project.healthScore, rIdx, cIdx);
              const isHovered = hoveredCell?.p === project.id && hoveredCell?.d === dim;
              return (
                <div 
                  key={dim} 
                  className="flex-1 p-1 border-r border-white/5 last:border-0 relative cursor-pointer"
                  onMouseEnter={() => setHoveredCell({p: project.id, d: dim})}
                  onMouseLeave={() => setHoveredCell(null)}
                >
                  <div 
                    className="w-full h-8 rounded transition-all" 
                    style={{ background: color, opacity: isHovered ? 1 : 0.6, transform: isHovered ? 'scale(1.05)' : 'scale(1)' }} 
                  />
                  {isHovered && (
                    <div className="absolute z-10 bottom-full left-1/2 -translate-x-1/2 mb-1 bg-black/90 border border-white/10 text-white text-[10px] py-1 px-2 rounded whitespace-nowrap pointer-events-none">
                      {project.name} - {dim}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
