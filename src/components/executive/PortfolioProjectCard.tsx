// ── Portfolio Project Card ────────────────────────────────────────────────────
import { AlertCircle, TrendingUp, Users, Target, CircleUser } from 'lucide-react';
import type { PortfolioProject } from '../../types/executive';
import HelpIcon from '../help/HelpIcon';

interface PortfolioProjectCardProps {
  project: PortfolioProject;
  onClick?: () => void;
}

export default function PortfolioProjectCard({ project, onClick }: PortfolioProjectCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'On Track': return '#22c55e';
      case 'At Risk': return '#f59e0b';
      case 'Critical': return '#ef4444';
      case 'Completed': return '#14b8a6';
      default: return '#6b7280';
    }
  };

  const statusColor = getStatusColor(project.status);

  return (
    <div 
      onClick={onClick}
      className="rounded-xl border p-5 hover:bg-white/[0.02] cursor-pointer transition-colors flex flex-col" 
      style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-white">{project.name}</h3>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-2 h-2 rounded-full" style={{ background: statusColor }} />
            <span className="text-[10px] uppercase font-bold" style={{ color: statusColor }}>{project.status}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-black" style={{ color: statusColor }}>{project.healthScore}</div>
          <div className="text-[9px] uppercase text-gray-400 font-semibold flex items-center justify-end gap-1">
            Health Score
            <HelpIcon topicId="project-health" context={{ projectName: project.name, currentValue: project.healthScore }} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-y-3 mb-4">
        <div>
          <div className="text-[10px] text-gray-400 mb-0.5 flex items-center gap-1">
            Delivery Confidence
            <HelpIcon topicId="delivery-confidence" context={{ projectName: project.name, currentValue: project.deliveryConfidence }} />
          </div>
          <div className="text-xs font-semibold flex items-center gap-1 text-white">
            <Target size={12} style={{ color: '#3b82f6' }} /> {project.deliveryConfidence}%
          </div>
        </div>
        <div>
          <div className="text-[10px] text-gray-400 mb-0.5 flex items-center gap-1">
            Risk Level
            <HelpIcon topicId="risk-level" context={{ projectName: project.name, currentValue: project.riskLevel }} />
          </div>
          <div className="text-xs font-semibold flex items-center gap-1" style={{ color: project.riskLevel === 'Critical' ? '#ef4444' : project.riskLevel === 'High' ? '#f59e0b' : '#22c55e' }}>
            <AlertCircle size={12} /> {project.riskLevel}
          </div>
        </div>
        <div>
          <div className="text-[10px] text-gray-400 mb-0.5">Budget Status</div>
          <div className="text-xs font-semibold flex items-center gap-1 text-white">
            <TrendingUp size={12} style={{ color: project.budgetStatus === 'Over' ? '#ef4444' : '#22c55e' }} /> {project.budgetStatus}
          </div>
        </div>
        <div>
          <div className="text-[10px] text-gray-400 mb-0.5">Team Capacity</div>
          <div className="text-xs font-semibold flex items-center gap-1 text-white">
            <Users size={12} style={{ color: project.teamCapacity > 100 ? '#ef4444' : '#10b981' }} /> {project.teamCapacity}%
          </div>
        </div>
      </div>

      <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
        <div className="flex-1 mr-4">
          <div className="flex justify-between text-[10px] mb-1">
            <span className="text-gray-400">{project.currentSprint}</span>
            <span className="text-gray-300 font-bold">{project.progress}%</span>
          </div>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full rounded-full" style={{ width: `${project.progress}%`, background: '#8b5cf6' }} />
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {project.avatarUrl ? (
            <img src={project.avatarUrl} alt={project.owner} className="w-5 h-5 rounded-full object-cover" />
          ) : (
            <CircleUser size={20} className="text-gray-500" />
          )}
        </div>
      </div>
    </div>
  );
}
