// ── Projects List Page ────────────────────────────────────────────────────────
// Route: /projects

import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FolderKanban,
  Search,
  Plus,
  Filter,
} from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import ProjectCard from '../../components/project/ProjectCard';

import { useAppData } from '../../hooks/useAppData';
import { getProjects, updateProject, deleteProject } from '../../api/projects';
import type { Project, ProjectStatus } from '../../types/projects';

export default function ProjectsListPage() {
  const { org: MOCK_ORG } = useAppData();

  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);

  // Filters State
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<string>('');
  const [priority, setPriority] = useState<string>('');
  const [projectType, setProjectType] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Load Projects
  const fetchProjects = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getProjects({
        search,
        status: status || undefined,
        priority: priority || undefined,
        projectType: projectType || undefined,
        sortBy: sortBy as any,
        sortOrder,
      });
      setProjects(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [search, status, priority, projectType, sortBy, sortOrder]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  // Archive toggle
  const handleArchive = async (id: string) => {
    const found = projects.find((p) => p.id === id);
    if (!found) return;
    const nextStatus: ProjectStatus = found.status === 'Archived' ? 'Active' : 'Archived';
    await updateProject(id, { status: nextStatus });
    fetchProjects();
  };

  // Delete project
  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to permanently delete this project?')) {
      await deleteProject(id);
      fetchProjects();
    }
  };

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}
    >
      <Sidebar org={MOCK_ORG} />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />

        <main className="flex-1 p-6 flex flex-col gap-6 max-w-7xl w-full mx-auto animate-fadeIn">
          {/* Title Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <FolderKanban size={20} style={{ color: 'var(--color-accent-teal)' }} />
                Projects
              </h2>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Overview of organization campaigns, research, and platform modules.
              </p>
            </div>

            <Button
              id="btn-create-project-trigger"
              variant="primary"
              size="md"
              icon={<Plus size={14} />}
              onClick={() => navigate('/projects/create')}
            >
              Create Project
            </Button>
          </div>

          {/* Filtering Controls */}
          <div
            className="p-4 rounded-[var(--radius-md)] border flex flex-col xl:flex-row items-center gap-4"
            style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
          >
            {/* Search */}
            <div className="relative w-full xl:flex-1">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--color-text-muted)' }}
              />
              <input
                id="project-search-input"
                type="text"
                placeholder="Search projects by name, code, manager..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm rounded-[var(--radius-sm)] border outline-none transition-all"
                style={{
                  background: 'var(--color-bg-secondary)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-primary)',
                }}
              />
            </div>

            {/* Filter Dropdowns */}
            <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
              <div className="w-[120px]">
                <Select
                  id="filter-proj-status"
                  options={[
                    { value: 'Active', label: 'Active' },
                    { value: 'Planning', label: 'Planning' },
                    { value: 'Completed', label: 'Completed' },
                    { value: 'Archived', label: 'Archived' },
                  ]}
                  placeholder="All Statuses"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                />
              </div>

              <div className="w-[120px]">
                <Select
                  id="filter-proj-priority"
                  options={[
                    { value: 'Low', label: 'Low' },
                    { value: 'Medium', label: 'Medium' },
                    { value: 'High', label: 'High' },
                    { value: 'Critical', label: 'Critical' },
                  ]}
                  placeholder="All Priorities"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                />
              </div>

              <div className="w-[130px]">
                <Select
                  id="filter-proj-type"
                  options={[
                    { value: 'Internal', label: 'Internal' },
                    { value: 'Client', label: 'Client' },
                    { value: 'Research', label: 'Research' },
                    { value: 'Maintenance', label: 'Maintenance' },
                  ]}
                  placeholder="All Types"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                />
              </div>

              <div className="w-[140px]">
                <Select
                  id="filter-proj-sort"
                  options={[
                    { value: 'name', label: 'Name' },
                    { value: 'code', label: 'Code' },
                    { value: 'progress', label: 'Progress' },
                    { value: 'updatedAt', label: 'Last Updated' },
                  ]}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                />
              </div>

              <button
                type="button"
                className="p-2 rounded border hover:bg-[var(--color-bg-card-hover)] transition-colors cursor-pointer"
                style={{ borderColor: 'var(--color-border)' }}
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              >
                <Filter
                  size={16}
                  style={{
                    color: sortOrder === 'desc' ? 'var(--color-accent-teal)' : 'var(--color-text-muted)',
                  }}
                />
              </button>
            </div>
          </div>

          {/* Project Cards Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, idx) => (
                <div key={idx} className="h-64 rounded-[var(--radius-lg)] skeleton opacity-65" />
              ))}
            </div>
          ) : projects.length === 0 ? (
            <div className="text-center p-16 border rounded-[var(--radius-lg)]" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
              <FolderKanban size={40} className="mx-auto mb-3 opacity-30" />
              <p className="font-semibold text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                No projects found
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Try adjusting filters, search criteria, or create a new project.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onArchive={handleArchive}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
