import React from 'react';
import { Users, UserCheck, Briefcase } from 'lucide-react';
import { cn } from '../../utils/helpers';

interface TeamRole {
  role: string;
  total: number;
  online: number;
  assignedProjects: number;
}

interface TeamSummaryCardProps {
  teams: TeamRole[];
}

export default function TeamSummaryCard({ teams }: TeamSummaryCardProps) {
  return (
    <div className="w-full flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] overflow-hidden">
      <div className="flex items-center justify-between p-5 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        <div>
          <h3 className="text-sm font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <Users size={16} className="text-[var(--color-accent-teal)]" />
            Team Overview
          </h3>
          <p className="text-xs text-[var(--color-text-muted)] mt-1">Resource allocation by department</p>
        </div>
      </div>
      
      <div className="flex flex-col">
        {teams.map((team, idx) => (
          <div 
            key={team.role}
            className={cn(
              "flex items-center justify-between p-4 transition-colors hover:bg-[var(--color-bg-card-hover)]",
              idx !== teams.length - 1 && "border-b border-[var(--color-border)]/50"
            )}
          >
            <div className="flex-1">
              <h4 className="text-xs font-semibold text-[var(--color-text-primary)]">{team.role}</h4>
            </div>
            
            <div className="flex items-center gap-6 text-[11px] font-medium text-[var(--color-text-secondary)]">
              <div className="flex items-center gap-1.5 w-16" title="Total Members">
                <Users size={14} className="text-[var(--color-text-muted)]" />
                <span>{team.total}</span>
              </div>
              
              <div className="flex items-center gap-1.5 w-16" title="Online Now">
                <UserCheck size={14} className="text-[var(--color-success)]" />
                <span>{team.online}</span>
              </div>
              
              <div className="flex items-center gap-1.5 w-16" title="Assigned Projects">
                <Briefcase size={14} className="text-[var(--color-accent-violet)]" />
                <span>{team.assignedProjects}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
