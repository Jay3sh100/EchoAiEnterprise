// ── ProjectCard Component ────────────────────────────────────────────────────
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MoreVertical,
  Edit2,
  Archive,
  Trash2,
  Users,
  Layers,
  ShieldAlert,
  Flag,
  User,
} from 'lucide-react';
import type { Project } from '../../types/projects';
import HealthBadge from './HealthBadge';
import ProgressCard from './ProgressCard';

interface ProjectCardProps {
  project: Project;
  onArchive: (id: string) => void;
  onDelete: (id: string) => void;
}

const PRIORITY_BORDER_COLORS = {
  Low: 'var(--color-border)',
  Medium: '#3B82F6',
  High: '#F59E0B',
  Critical: '#EF4444',
};

export default function ProjectCard({ project, onArchive, onDelete }: ProjectCardProps) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu on click outside
  useEffect(() => {
    const handleClose = () => setMenuOpen(false);
    window.addEventListener('click', handleClose);
    return () => window.removeEventListener('click', handleClose);
  }, []);

  const accentColor = project.color || 'var(--color-accent-teal)';

  return (
    <div
      id={`project-card-${project.id}`}
      className="relative rounded-[var(--radius-lg)] border p-5 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl group"
      style={{
        background: 'var(--color-bg-card)',
        borderColor: 'var(--color-border)',
      }}
    >
      {/* Priority accent top boundary */}
      <div
        className="absolute top-0 left-0 right-0 h-[3px] rounded-t-[var(--radius-lg)]"
        style={{ background: PRIORITY_BORDER_COLORS[project.priority] || 'var(--color-border)' }}
        title={`${project.priority} Priority`}
      />

      {/* Decorative corner glow */}
      <div
        className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-[0.05] blur-xl transition-all duration-300 group-hover:opacity-[0.09]"
        style={{ background: accentColor }}
        aria-hidden="true"
      />

      {/* Header Info */}
      <div className="flex items-start justify-between gap-3 pt-1">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <h3
              onClick={() => navigate(`/projects/${project.id}`)}
              className="text-sm font-bold tracking-tight hover:underline cursor-pointer truncate"
              style={{ color: 'var(--color-text-primary)' }}
            >
              {project.name}
            </h3>
            <span
              className="text-[9px] font-semibold px-1.5 py-0.2 rounded uppercase tracking-wider"
              style={{ background: 'var(--color-bg-secondary)', color: 'var(--color-text-secondary)', border: '1px solid var(--color-border)' }}
            >
              {project.code}
            </span>
          </div>

          <p className="text-[10px] mt-1" style={{ color: 'var(--color-text-muted)' }}>
            Client: <strong style={{ color: 'var(--color-text-secondary)' }}>{project.clientName}</strong>
          </p>
        </div>

        {/* Dropdown Options */}
        <div className="relative">
          <button
            type="button"
            className="p-1 rounded transition-colors hover:bg-[var(--color-bg-card-hover)] cursor-pointer"
            style={{ color: 'var(--color-text-muted)' }}
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen(!menuOpen);
            }}
            aria-label="Actions"
          >
            <MoreVertical size={16} />
          </button>

          {menuOpen && (
            <div
              className="absolute right-0 top-7 z-30 w-36 rounded-[var(--radius-sm)] border py-1.5 shadow-xl animate-fadeIn text-left"
              style={{
                background: 'var(--color-bg-card)',
                borderColor: 'var(--color-border)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold transition-colors hover:bg-[var(--color-bg-card-hover)]"
                style={{ color: 'var(--color-text-primary)' }}
                onClick={() => {
                  navigate(`/projects/${project.id}/settings`);
                  setMenuOpen(false);
                }}
              >
                <Edit2 size={12} />
                Edit Project
              </button>

              <button
                type="button"
                className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold transition-colors hover:bg-[var(--color-bg-card-hover)]"
                style={{ color: 'var(--color-text-primary)' }}
                onClick={() => {
                  onArchive(project.id);
                  setMenuOpen(false);
                }}
              >
                <Archive size={12} />
                {project.status === 'Archived' ? 'Restore' : 'Archive'}
              </button>

              <div className="h-px my-1" style={{ background: 'var(--color-border)' }} />

              <button
                type="button"
                className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold transition-colors hover:bg-[var(--color-bg-card-hover)]"
                style={{ color: 'var(--color-error)' }}
                onClick={() => {
                  onDelete(project.id);
                  setMenuOpen(false);
                }}
              >
                <Trash2 size={12} />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Health Badge & Description */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <HealthBadge health={project.health} />
          <span
            className="text-[9px] font-bold px-1.5 py-0.5 rounded"
            style={{
              background: `${accentColor}10`,
              color: accentColor,
              border: `1px solid ${accentColor}22`,
            }}
          >
            {project.projectType}
          </span>
        </div>

        <p className="text-xs leading-normal line-clamp-2" style={{ color: 'var(--color-text-muted)' }}>
          {project.description}
        </p>
      </div>

      {/* Stakeholders & Sprint Info */}
      <div className="grid grid-cols-2 gap-2 text-[10px] p-2.5 rounded bg-[var(--color-bg-secondary)] border border-[var(--color-border)]">
        <div>
          <span style={{ color: 'var(--color-text-muted)' }}>Manager:</span>
          <p className="font-semibold truncate flex items-center gap-1 mt-0.5" style={{ color: 'var(--color-text-primary)' }}>
            <User size={10} />
            {project.projectManager}
          </p>
        </div>
        <div>
          <span style={{ color: 'var(--color-text-muted)' }}>BA:</span>
          <p className="font-semibold truncate flex items-center gap-1 mt-0.5" style={{ color: 'var(--color-text-primary)' }}>
            <User size={10} />
            {project.businessAnalyst}
          </p>
        </div>
        <div className="col-span-2 mt-1.5 border-t pt-1.5 flex items-center gap-1.5" style={{ borderColor: 'var(--color-border)' }}>
          <Layers size={10} style={{ color: 'var(--color-text-muted)' }} />
          <span style={{ color: 'var(--color-text-muted)' }}>Sprint:</span>
          <span className="font-semibold truncate" style={{ color: 'var(--color-text-secondary)' }}>
            {project.currentSprint}
          </span>
        </div>
      </div>

      {/* Progress & Statistics */}
      <ProgressCard progress={project.progress} color={accentColor} />

      {/* Upcoming milestone & Risks */}
      <div className="flex flex-col gap-2 text-[10px]">
        {project.upcomingMilestone && (
          <div className="flex items-center gap-1.5 truncate">
            <Flag size={10} style={{ color: 'var(--color-accent-teal)' }} />
            <span style={{ color: 'var(--color-text-muted)' }}>Milestone:</span>
            <span className="font-semibold truncate" style={{ color: 'var(--color-text-secondary)' }} title={project.upcomingMilestone}>
              {project.upcomingMilestone}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-[10px]" style={{ color: project.openRisksCount > 0 ? 'var(--color-warning)' : 'var(--color-text-muted)' }}>
            <ShieldAlert size={10} />
            <span>{project.openRisksCount} Open Risks</span>
          </div>
          
          <div className="flex items-center gap-1 text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
            <Users size={10} />
            <span>{project.teamSize} Team Members</span>
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div
        className="pt-3 border-t flex items-center justify-between"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <span className="text-[9px]" style={{ color: 'var(--color-text-muted)' }}>
          Updated {new Date(project.updatedAt).toLocaleDateString()}
        </span>

        <button
          id={`btn-open-project-${project.id}`}
          type="button"
          onClick={() => navigate(`/projects/${project.id}`)}
          className="text-xs font-bold transition-colors hover:text-[var(--color-accent-teal)] cursor-pointer"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          Open Project &rarr;
        </button>
      </div>
    </div>
  );
}
