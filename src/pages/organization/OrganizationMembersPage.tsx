// ── Organization Members Management Page ─────────────────────────────────────
// Route: /organization/members

import { useEffect, useState, useCallback } from 'react';
import {
  Users,
  Search,
  UserPlus,
  Download,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Edit2,
  Trash2,
  Power,
  RotateCcw,
  Filter,
} from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import InviteMemberModal from '../../components/organization/InviteMemberModal';

import { useAppData } from '../../hooks/useAppData';
import {
  getMembers,
  inviteMember,
  updateMember,
  deleteMember,
  toggleMemberStatus,
  resetInvitation,
  type ListMembersFilters,
} from '../../api/members';
import type { Member, MemberRole } from '../../types/members';

// ── Determinstic Avatar initials generator ──
function MemberAvatar({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  const hue = name.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360;

  return (
    <div
      className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0"
      style={{ background: `hsl(${hue}, 60%, 25%)`, color: `hsl(${hue}, 80%, 75%)` }}
    >
      {initials}
    </div>
  );
}

// ── Role custom styles ──
const ROLE_COLORS: Record<MemberRole, string> = {
  'Super Admin': 'var(--color-error)',
  Admin: 'var(--color-accent-violet)',
  'Product Manager': '#F59E0B',
  'Business Analyst': '#3B82F6',
  Developer: 'var(--color-accent-teal)',
  QA: '#EC4899',
  Client: '#10B981',
};

// ── Status badge ──
function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, { bg: string; text: string; dot: string }> = {
    Active: { bg: 'var(--color-success)/12', text: 'var(--color-success)', dot: 'var(--color-success)' },
    Pending: { bg: 'var(--color-warning)/12', text: 'var(--color-warning)', dot: 'var(--color-warning)' },
    Deactivated: { bg: 'var(--color-text-muted)/12', text: 'var(--color-text-muted)', dot: 'var(--color-text-muted)' },
  };
  const s = styles[status] ?? styles.Active;
  return (
    <span
      className="inline-flex items-center gap-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-full"
      style={{ background: s.bg, color: s.text }}
    >
      <span className="w-1 h-1 rounded-full" style={{ background: s.dot }} />
      {status}
    </span>
  );
}

export default function OrganizationMembersPage() {
  const { org: MOCK_ORG } = useAppData();

  const [loading, setLoading] = useState(true);
  const [members, setMembers] = useState<Member[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);

  // Filters State
  const [filters, setFilters] = useState<ListMembersFilters>({
    search: '',
    role: '',
    status: '',
    sortBy: 'name',
    sortOrder: 'asc',
    pageSize: 5,
  });

  // ── Load Members ──
  const fetchMembers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getMembers({
        ...filters,
        page: currentPage,
      });
      setMembers(res.members);
      setTotalCount(res.totalCount);
      setTotalPages(res.totalPages);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [filters, currentPage]);

  useEffect(() => {
    fetchMembers();
  }, [fetchMembers]);

  // Reset page when filters change
  const handleFilterChange = (key: keyof ListMembersFilters, val: string | number) => {
    setFilters((prev) => ({ ...prev, [key]: val }));
    setCurrentPage(1);
  };

  // Close active dropdown menu when clicking anywhere else
  useEffect(() => {
    const handleOutsideClick = () => setActiveMenuId(null);
    window.addEventListener('click', handleOutsideClick);
    return () => window.removeEventListener('click', handleOutsideClick);
  }, []);

  // ── Handle Member Save (Invite / Edit) ──
  const handleSaveMember = async (payload: { name: string; email: string; role: MemberRole; department: string }) => {
    if (editingMember) {
      await updateMember(editingMember.id, {
        name: payload.name,
        role: payload.role,
        department: payload.department,
      });
    } else {
      await inviteMember({
        name: payload.name,
        email: payload.email,
        role: payload.role,
        department: payload.department,
      });
    }
    fetchMembers();
  };

  // ── Actions handlers ──
  const handleToggleDeactivate = async (id: string) => {
    await toggleMemberStatus(id);
    fetchMembers();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this member?')) {
      await deleteMember(id);
      fetchMembers();
    }
  };

  const handleResetInvitation = async (id: string) => {
    await resetInvitation(id);
    alert('Invitation reset successfully!');
    fetchMembers();
  };

  const handleExport = () => {
    const headers = 'Name,Email,Department,Role,Status,Last Active\n';
    const csvRows = members.map(
      (m) =>
        `"${m.name}","${m.email}","${m.department}","${m.role}","${m.status}","${m.lastActive}"`,
    );
    const blob = new Blob([headers + csvRows.join('\n')], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', `members-${MOCK_ORG.slug}.csv`);
    a.click();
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
          {/* Header title */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <Users size={20} style={{ color: 'var(--color-accent-teal)' }} />
                Organization Members
              </h2>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Invite, manage, and assign roles & departments to your organization members.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto mt-4 sm:mt-0">
              <Button
                id="btn-export-members"
                variant="secondary"
                size="md"
                icon={<Download size={14} />}
                onClick={handleExport}
                className="w-full sm:w-auto min-h-[44px] sm:min-h-0"
              >
                Export Members
              </Button>
              <Button
                id="btn-invite-member-trigger"
                variant="primary"
                size="md"
                icon={<UserPlus size={14} />}
                onClick={() => {
                  setEditingMember(null);
                  setIsModalOpen(true);
                }}
                className="w-full sm:w-auto min-h-[44px] sm:min-h-0"
              >
                Invite Member
              </Button>
            </div>
          </div>

          {/* Filtering & Sorting Controls */}
          <div
            className="p-4 rounded-[var(--radius-md)] border flex flex-col md:flex-row items-center gap-4"
            style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
          >
            {/* Search */}
            <div className="relative w-full md:flex-1">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--color-text-muted)' }}
              />
              <input
                id="member-search-input"
                type="text"
                placeholder="Search by name, email, or department..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm rounded-[var(--radius-sm)] border outline-none transition-all"
                style={{
                  background: 'var(--color-bg-secondary)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-primary)',
                }}
              />
            </div>

            {/* Filter controls */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full lg:w-auto">
              <div className="w-full sm:w-[140px]">
                <Select
                  id="filter-role"
                  options={[
                    { value: 'Super Admin', label: 'Super Admin' },
                    { value: 'Admin', label: 'Admin' },
                    { value: 'Product Manager', label: 'Product Manager' },
                    { value: 'Business Analyst', label: 'Business Analyst' },
                    { value: 'Developer', label: 'Developer' },
                    { value: 'QA', label: 'QA' },
                    { value: 'Client', label: 'Client' },
                  ]}
                  placeholder="All Roles"
                  value={filters.role || ''}
                  onChange={(e) => handleFilterChange('role', e.target.value)}
                />
              </div>

              <div className="w-full sm:w-[130px]">
                <Select
                  id="filter-status"
                  options={[
                    { value: 'Active', label: 'Active' },
                    { value: 'Pending', label: 'Pending' },
                    { value: 'Deactivated', label: 'Deactivated' },
                  ]}
                  placeholder="All Statuses"
                  value={filters.status || ''}
                  onChange={(e) => handleFilterChange('status', e.target.value)}
                />
              </div>

              <div className="flex gap-3 w-full sm:w-auto">
                <div className="flex-1 sm:w-[150px]">
                  <Select
                    id="filter-sort"
                    options={[
                      { value: 'name', label: 'Sort by Name' },
                      { value: 'email', label: 'Sort by Email' },
                      { value: 'role', label: 'Sort by Role' },
                      { value: 'status', label: 'Sort by Status' },
                      { value: 'lastActive', label: 'Sort by Activity' },
                    ]}
                    value={filters.sortBy || 'name'}
                    onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                  />
                </div>

              <button
                type="button"
                className="p-2 rounded border hover:bg-[var(--color-bg-card-hover)] transition-colors"
                style={{ borderColor: 'var(--color-border)' }}
                onClick={() =>
                  handleFilterChange(
                    'sortOrder',
                    filters.sortOrder === 'asc' ? 'desc' : 'asc',
                  )
                }
              >
                <Filter
                  size={16}
                  style={{
                    color: filters.sortOrder === 'desc' ? 'var(--color-accent-teal)' : 'var(--color-text-muted)',
                  }}
                />
              </button>
            </div>
            </div>
          </div>

          {/* Members Table */}
          <div
            className="border rounded-[var(--radius-md)] overflow-hidden shadow-xl"
            style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm block md:table">
                <thead className="hidden md:table-header-group">
                  <tr
                    className="border-b"
                    style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}
                  >
                    <th className="p-4 font-semibold text-[var(--color-text-secondary)]">Member</th>
                    <th className="p-4 font-semibold text-[var(--color-text-secondary)]">Department</th>
                    <th className="p-4 font-semibold text-[var(--color-text-secondary)]">Role</th>
                    <th className="p-4 font-semibold text-[var(--color-text-secondary)]">Status</th>
                    <th className="p-4 font-semibold text-[var(--color-text-secondary)]">Last Active</th>
                    <th className="p-4 font-semibold text-[var(--color-text-secondary)] text-right">Actions</th>
                  </tr>
                </thead>

                <tbody className="block md:table-row-group space-y-4 md:space-y-0 p-4 md:p-0 divide-y-0 md:divide-y" style={{ borderColor: 'var(--color-border)' }}>
                  {loading ? (
                    // Skeleton Rows
                    Array.from({ length: filters.pageSize || 5 }).map((_, idx) => (
                      <tr key={idx} className="block md:table-row skeleton-row opacity-60 border border-[var(--color-border)] md:border-none rounded-[var(--radius-md)] md:rounded-none">
                        <td className="block md:table-cell p-4 border-b border-[var(--color-border)]/50 md:border-none">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full skeleton" />
                            <div className="flex flex-col gap-1.5">
                              <div className="w-24 h-3 rounded skeleton" />
                              <div className="w-32 h-2.5 rounded skeleton" />
                            </div>
                          </div>
                        </td>
                        <td className="block md:table-cell p-4 border-b border-[var(--color-border)]/50 md:border-none">
                          <div className="w-16 h-3 rounded skeleton" />
                        </td>
                        <td className="block md:table-cell p-4 border-b border-[var(--color-border)]/50 md:border-none">
                          <div className="w-20 h-3 rounded skeleton" />
                        </td>
                        <td className="block md:table-cell p-4 border-b border-[var(--color-border)]/50 md:border-none">
                          <div className="w-12 h-4 rounded-full skeleton" />
                        </td>
                        <td className="block md:table-cell p-4 border-b border-[var(--color-border)]/50 md:border-none">
                          <div className="w-16 h-3 rounded skeleton" />
                        </td>
                        <td className="block md:table-cell p-4 text-right">
                          <div className="w-6 h-6 rounded skeleton md:ml-auto" />
                        </td>
                      </tr>
                    ))
                  ) : members.length === 0 ? (
                    // Empty State
                    <tr>
                      <td colSpan={6} className="p-12 text-center">
                        <Users size={36} className="mx-auto mb-3 opacity-30" />
                        <p className="font-semibold" style={{ color: 'var(--color-text-secondary)' }}>
                          No members found
                        </p>
                        <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                          Try adjusting your search query or filters.
                        </p>
                      </td>
                    </tr>
                  ) : (
                    members.map((member) => (
                      <tr
                        key={member.id}
                        className="block md:table-row transition-colors hover:bg-[var(--color-bg-card-hover)] border border-[var(--color-border)] md:border-none rounded-[var(--radius-md)] md:rounded-none overflow-hidden"
                      >
                        {/* Member Column */}
                        <td className="flex justify-between items-center md:table-cell p-4 border-b border-[var(--color-border)]/50 md:border-none">
                          <span className="md:hidden text-xs font-semibold text-[var(--color-text-muted)] uppercase">Member</span>
                          <div className="flex items-center gap-3">
                            <MemberAvatar name={member.name} />
                            <div className="min-w-0 text-right md:text-left">
                              <p
                                className="font-medium text-sm truncate"
                                style={{ color: 'var(--color-text-primary)' }}
                              >
                                {member.name}
                              </p>
                              <p className="text-xs truncate" style={{ color: 'var(--color-text-muted)' }}>
                                {member.email}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Department */}
                        <td className="flex justify-between items-center md:table-cell p-4 border-b border-[var(--color-border)]/50 md:border-none" style={{ color: 'var(--color-text-secondary)' }}>
                          <span className="md:hidden text-xs font-semibold text-[var(--color-text-muted)] uppercase">Department</span>
                          <span>{member.department}</span>
                        </td>

                        {/* Role */}
                        <td className="flex justify-between items-center md:table-cell p-4 border-b border-[var(--color-border)]/50 md:border-none">
                          <span className="md:hidden text-xs font-semibold text-[var(--color-text-muted)] uppercase">Role</span>
                          <span
                            className="font-medium"
                            style={{ color: ROLE_COLORS[member.role] || 'var(--color-text-muted)' }}
                          >
                            {member.role}
                          </span>
                        </td>

                        {/* Status */}
                        <td className="flex justify-between items-center md:table-cell p-4 border-b border-[var(--color-border)]/50 md:border-none">
                           <span className="md:hidden text-xs font-semibold text-[var(--color-text-muted)] uppercase">Status</span>
                          <StatusBadge status={member.status} />
                        </td>

                        {/* Last Active */}
                        <td className="flex justify-between items-center md:table-cell p-4 border-b border-[var(--color-border)]/50 md:border-none" style={{ color: 'var(--color-text-muted)' }}>
                           <span className="md:hidden text-xs font-semibold text-[var(--color-text-muted)] uppercase">Last Active</span>
                          <span>{member.lastActive}</span>
                        </td>

                        {/* Actions */}
                        <td className="flex justify-between items-center md:table-cell p-4 md:text-right relative">
                           <span className="md:hidden text-xs font-semibold text-[var(--color-text-muted)] uppercase">Actions</span>
                          <button
                            type="button"
                            className="p-1.5 rounded-[var(--radius-sm)] transition-colors hover:bg-[var(--color-bg-card-hover)] min-h-[44px] min-w-[44px] flex items-center justify-center md:min-h-0 md:min-w-0 md:inline-flex"
                            style={{ color: 'var(--color-text-muted)' }}
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveMenuId(activeMenuId === member.id ? null : member.id);
                            }}
                          >
                            <MoreVertical size={16} />
                          </button>

                          {/* Dropdown Menu */}
                          {activeMenuId === member.id && (
                            <div
                              className="absolute right-4 top-12 md:top-10 z-30 w-44 rounded-[var(--radius-sm)] border py-1.5 shadow-xl animate-fadeIn text-left"
                              style={{
                                background: 'var(--color-bg-card)',
                                borderColor: 'var(--color-border)',
                              }}
                              onClick={(e) => e.stopPropagation()}
                            >
                              <button
                                type="button"
                                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium transition-colors hover:bg-[var(--color-bg-card-hover)]"
                                style={{ color: 'var(--color-text-primary)' }}
                                onClick={() => {
                                  setEditingMember(member);
                                  setIsModalOpen(true);
                                  setActiveMenuId(null);
                                }}
                              >
                                <Edit2 size={13} />
                                Edit
                              </button>

                              <button
                                type="button"
                                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium transition-colors hover:bg-[var(--color-bg-card-hover)]"
                                style={{ color: 'var(--color-text-primary)' }}
                                onClick={() => {
                                  handleToggleDeactivate(member.id);
                                  setActiveMenuId(null);
                                }}
                              >
                                <Power size={13} />
                                {member.status === 'Active' ? 'Deactivate' : 'Activate'}
                              </button>

                              {member.status === 'Pending' && (
                                <button
                                  type="button"
                                  className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium transition-colors hover:bg-[var(--color-bg-card-hover)]"
                                  style={{ color: 'var(--color-text-primary)' }}
                                  onClick={() => {
                                    handleResetInvitation(member.id);
                                    setActiveMenuId(null);
                                  }}
                                >
                                  <RotateCcw size={13} />
                                  Reset Invitation
                                </button>
                              )}

                              <div className="h-px my-1" style={{ background: 'var(--color-border)' }} />

                              <button
                                type="button"
                                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium transition-colors hover:bg-[var(--color-bg-card-hover)]"
                                style={{ color: 'var(--color-error)' }}
                                onClick={() => {
                                  handleDelete(member.id);
                                  setActiveMenuId(null);
                                }}
                              >
                                <Trash2 size={13} />
                                Delete
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination footer */}
            <div
              className="flex flex-col sm:flex-row items-center justify-between p-4 border-t gap-4"
              style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}
            >
              <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                Showing{' '}
                <strong style={{ color: 'var(--color-text-primary)' }}>
                  {members.length}
                </strong>{' '}
                of{' '}
                <strong style={{ color: 'var(--color-text-primary)' }}>{totalCount}</strong>{' '}
                members
              </span>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
                <Button
                  id="btn-page-prev"
                  variant="secondary"
                  size="sm"
                  disabled={currentPage === 1 || loading}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  icon={<ChevronLeft size={14} />}
                  className="min-h-[44px] sm:min-h-0"
                />
                <span className="text-xs font-semibold px-2">
                  Page {currentPage} of {totalPages}
                </span>
                <Button
                  id="btn-page-next"
                  variant="secondary"
                  size="sm"
                  disabled={currentPage === totalPages || loading}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  icon={<ChevronRight size={14} />}
                  iconPosition="right"
                  className="min-h-[44px] sm:min-h-0"
                />
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Invite/Edit modal */}
      <InviteMemberModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingMember(null);
        }}
        onSave={handleSaveMember}
        member={editingMember}
      />
    </div>
  );
}
