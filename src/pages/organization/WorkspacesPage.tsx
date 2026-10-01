// ── Workspaces Management Page ────────────────────────────────────────────────
// Route: /workspaces

import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  Search,
  Plus,
  Layout,
  Code,
  Palette,
  Briefcase,
  Megaphone,
  Shield,
  Folder,
  Eye,
  EyeOff,
  MoreVertical,
  ExternalLink,
  Edit2,
  Archive,
  ArchiveRestore,
  Trash2,
  FolderKanban,
  Users,
} from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';
import WorkspaceModal from '../../components/organization/WorkspaceModal';

import { useAppData } from '../../hooks/useAppData';
import {
  getWorkspaces,
  createWorkspace,
  updateWorkspace,
  deleteWorkspace,
  toggleWorkspaceArchive,
} from '../../api/workspaces';
import type { Workspace, WorkspaceVisibility } from '../../types/workspaces';
import { cn } from '../../utils/helpers';

// ── Icon Mapping ──
const ICON_MAP: Record<string, React.ReactNode> = {
  layout: <Layout size={18} />,
  code: <Code size={18} />,
  palette: <Palette size={18} />,
  briefcase: <Briefcase size={18} />,
  megaphone: <Megaphone size={18} />,
  shield: <Shield size={18} />,
  folder: <Folder size={18} />,
};

const ICON_BG_COLORS: Record<string, string> = {
  layout: '#18D2D1',
  code: 'var(--color-accent-violet)',
  palette: '#EC4899',
  briefcase: '#F59E0B',
  megaphone: '#3B82F6',
  shield: '#10B981',
  folder: 'var(--color-text-muted)',
};

export default function WorkspacesPage() {
  const { org: MOCK_ORG } = useAppData();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  
  // Search & Filter
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'Active' | 'Archived'>('Active');
  
  // Modal Control
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingWorkspace, setEditingWorkspace] = useState<Workspace | null>(null);

  // Dropdown Action Menu
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  // ── Load Workspaces ──
  const fetchWorkspaces = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getWorkspaces();
      setWorkspaces(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWorkspaces();
  }, [fetchWorkspaces]);

  // Close menus on click outside
  useEffect(() => {
    const handleOutsideClick = () => setActiveMenuId(null);
    window.addEventListener('click', handleOutsideClick);
    return () => window.removeEventListener('click', handleOutsideClick);
  }, []);

  // ── Save Workspace (Create / Update) ──
  const handleSaveWorkspace = async (payload: {
    name: string;
    description: string;
    icon: string;
    visibility: WorkspaceVisibility;
  }) => {
    if (editingWorkspace) {
      await updateWorkspace(editingWorkspace.id, payload);
    } else {
      await createWorkspace(payload);
    }
    fetchWorkspaces();
  };

  // ── Archive toggle ──
  const handleToggleArchive = async (id: string) => {
    await toggleWorkspaceArchive(id);
    fetchWorkspaces();
  };

  // ── Delete Workspace ──
  const handleDeleteWorkspace = async (id: string) => {
    if (confirm('Are you sure you want to delete this workspace? This action is permanent.')) {
      await deleteWorkspace(id);
      fetchWorkspaces();
    }
  };

  // ── Filtered list ──
  const filteredWorkspaces = workspaces.filter((ws) => {
    const matchesSearch =
      ws.name.toLowerCase().includes(search.toLowerCase()) ||
      ws.description.toLowerCase().includes(search.toLowerCase());
    const matchesTab = ws.status === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}
    >
      <Sidebar org={MOCK_ORG} />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />

        <main className="flex-1 p-6 flex flex-col gap-6 max-w-7xl w-full mx-auto animate-fadeIn">
          {/* Page Title */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <LayoutGrid size={20} style={{ color: 'var(--color-accent-teal)' }} />
                Workspaces
              </h2>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Organize projects, documents, and meetings into isolated workspaces for teams.
              </p>
            </div>

            <Button
              id="btn-create-workspace-trigger"
              variant="primary"
              size="md"
              icon={<Plus size={14} />}
              onClick={() => {
                setEditingWorkspace(null);
                setIsModalOpen(true);
              }}
            >
              Create Workspace
            </Button>
          </div>

          {/* Search & Active/Archived tabs */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b pb-4" style={{ borderColor: 'var(--color-border)' }}>
            {/* Tabs */}
            <div className="flex gap-2 w-full md:w-auto">
              <button
                id="btn-workspace-tab-active"
                type="button"
                onClick={() => setActiveTab('Active')}
                className={cn(
                  'px-4 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer',
                  activeTab === 'Active'
                    ? 'bg-[var(--color-accent-teal)]/10 border-[var(--color-accent-teal)] text-[var(--color-accent-teal)]'
                    : 'bg-transparent border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]',
                )}
              >
                Active Workspaces
              </button>
              <button
                id="btn-workspace-tab-archived"
                type="button"
                onClick={() => setActiveTab('Archived')}
                className={cn(
                  'px-4 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer',
                  activeTab === 'Archived'
                    ? 'bg-[var(--color-accent-teal)]/10 border-[var(--color-accent-teal)] text-[var(--color-accent-teal)]'
                    : 'bg-transparent border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]',
                )}
              >
                Archived ({workspaces.filter((w) => w.status === 'Archived').length})
              </button>
            </div>

            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 animate-fadeIn"
                style={{ color: 'var(--color-text-muted)' }}
              />
              <input
                id="workspace-search-input"
                type="text"
                placeholder="Search workspaces..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs rounded-[var(--radius-sm)] border outline-none transition-all"
                style={{
                  background: 'var(--color-bg-card)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-primary)',
                }}
              />
            </div>
          </div>

          {/* Cards Grid */}
          {loading ? (
            // Skeletons
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, idx) => (
                <div key={idx} className="h-44 rounded-[var(--radius-lg)] skeleton opacity-60" />
              ))}
            </div>
          ) : filteredWorkspaces.length === 0 ? (
            <div className="text-center p-16 border rounded-[var(--radius-lg)]" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
              <LayoutGrid size={40} className="mx-auto mb-3 opacity-30" />
              <p className="font-semibold text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                No workspaces found
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Try adjusting your search query or create a new workspace.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredWorkspaces.map((ws) => {
                const iconColor = ICON_BG_COLORS[ws.icon] || 'var(--color-text-muted)';
                return (
                  <div
                    key={ws.id}
                    id={`workspace-card-${ws.id}`}
                    className="relative rounded-[var(--radius-lg)] border p-5 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl group"
                    style={{
                      background: 'var(--color-bg-card)',
                      borderColor: 'var(--color-border)',
                    }}
                  >
                    {/* Glow Effect */}
                    <div
                      className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-[0.06] blur-xl transition-all duration-300 group-hover:opacity-[0.1]"
                      style={{ background: iconColor }}
                      aria-hidden="true"
                    />

                    {/* Card Top */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex gap-3">
                        {/* Icon */}
                        <div
                          className="w-9 h-9 rounded-[var(--radius-sm)] flex items-center justify-center shrink-0 border"
                          style={{
                            borderColor: `${iconColor}22`,
                            background: `${iconColor}15`,
                            color: iconColor,
                          }}
                        >
                          {ICON_MAP[ws.icon] || <Folder size={18} />}
                        </div>

                        {/* Name and Visibility */}
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h3
                              className="text-sm font-semibold leading-none"
                              style={{ color: 'var(--color-text-primary)' }}
                            >
                              {ws.name}
                            </h3>
                            {ws.visibility === 'Private' ? (
                              <span title="Private">
                                <EyeOff size={10} style={{ color: 'var(--color-text-muted)' }} />
                              </span>
                            ) : (
                              <span title="Public">
                                <Eye size={10} style={{ color: 'var(--color-text-muted)' }} />
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] mt-1 block" style={{ color: 'var(--color-text-muted)' }}>
                            Created {new Date(ws.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      {/* Dropdown Options Trigger */}
                      <div className="relative">
                        <button
                          type="button"
                          className="p-1 rounded transition-colors hover:bg-[var(--color-bg-card-hover)] cursor-pointer"
                          style={{ color: 'var(--color-text-muted)' }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveMenuId(activeMenuId === ws.id ? null : ws.id);
                          }}
                        >
                          <MoreVertical size={15} />
                        </button>

                        {/* Action Menu */}
                        {activeMenuId === ws.id && (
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
                                setEditingWorkspace(ws);
                                setIsModalOpen(true);
                                setActiveMenuId(null);
                              }}
                            >
                              <Edit2 size={12} />
                              Edit Settings
                            </button>

                            <button
                              type="button"
                              className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold transition-colors hover:bg-[var(--color-bg-card-hover)]"
                              style={{ color: 'var(--color-text-primary)' }}
                              onClick={() => {
                                handleToggleArchive(ws.id);
                                setActiveMenuId(null);
                              }}
                            >
                              {ws.status === 'Active' ? (
                                <>
                                  <Archive size={12} />
                                  Archive
                                </>
                              ) : (
                                <>
                                  <ArchiveRestore size={12} />
                                  Restore
                                </>
                              )}
                            </button>

                            <div className="h-px my-1" style={{ background: 'var(--color-border)' }} />

                            <button
                              type="button"
                              className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold transition-colors hover:bg-[var(--color-bg-card-hover)]"
                              style={{ color: 'var(--color-error)' }}
                              onClick={() => {
                                handleDeleteWorkspace(ws.id);
                                setActiveMenuId(null);
                              }}
                            >
                              <Trash2 size={12} />
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    <p
                      className="text-xs leading-normal line-clamp-2"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {ws.description || 'No description provided for this workspace.'}
                    </p>

                    {/* Card Footer Metrics */}
                    <div
                      className="pt-3 border-t flex items-center justify-between"
                      style={{ borderColor: 'var(--color-border)' }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1 text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                          <FolderKanban size={12} />
                          <strong>{ws.projectsCount}</strong> Projects
                        </span>
                        <span className="flex items-center gap-1 text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                          <Users size={12} />
                          <strong>{ws.membersCount}</strong> Members
                        </span>
                      </div>

                      <button
                        id={`btn-open-workspace-${ws.id}`}
                        type="button"
                        className="text-[11px] font-bold flex items-center gap-1 transition-colors hover:text-[var(--color-accent-teal)] cursor-pointer"
                        style={{ color: 'var(--color-text-secondary)' }}
                        onClick={() => navigate('/organization/dashboard')}
                      >
                        Open
                        <ExternalLink size={10} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* Modal */}
      <WorkspaceModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingWorkspace(null);
        }}
        onSave={handleSaveWorkspace}
        workspace={editingWorkspace}
      />
    </div>
  );
}
