// ── Organization Roles & Permissions Page ─────────────────────────────────────
// Route: /organization/roles

import { useEffect, useState, useCallback } from 'react';
import {
  Shield,
  Plus,
  Copy,
  Trash2,
  Lock,
  Save,
  CheckCircle2,
  Info,
} from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';
import PermissionTable from '../../components/organization/PermissionTable';
import CreateRoleModal from '../../components/organization/CreateRoleModal';

import { useAppData } from '../../hooks/useAppData';
import {
  getRoles,
  createRole,
  updateRolePermissions,
  deleteRole,
} from '../../api/roles';
import type { Role, PermissionAction, PermissionResource } from '../../types/roles';
import { cn } from '../../utils/helpers';

export default function OrganizationRolesPage() {
  const { org: MOCK_ORG } = useAppData();

  const [loading, setLoading] = useState(true);
  const [roles, setRoles] = useState<Role[]>([]);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);

  // States for changes
  const [editedPermissions, setEditedPermissions] = useState<Record<
    PermissionResource,
    Record<PermissionAction, boolean>
  > | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [duplicateBaseId, setDuplicateBaseId] = useState<string | null>(null);

  // ── Fetch Roles ──
  const fetchRoles = useCallback(async (selectId?: string) => {
    setLoading(true);
    try {
      const allRoles = await getRoles();
      setRoles(allRoles);

      // Restore selection or select first
      if (selectId) {
        const found = allRoles.find((r) => r.id === selectId);
        if (found) {
          setSelectedRole(found);
          setEditedPermissions(JSON.parse(JSON.stringify(found.permissions)));
          return;
        }
      }

      if (allRoles.length > 0) {
        setSelectedRole(allRoles[0]);
        setEditedPermissions(JSON.parse(JSON.stringify(allRoles[0].permissions)));
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRoles();
  }, [fetchRoles]);

  // ── Select a role ──
  const handleSelectRole = (role: Role) => {
    setSelectedRole(role);
    setEditedPermissions(JSON.parse(JSON.stringify(role.permissions)));
    setSaveSuccess(false);
  };

  // ── Handle Permission Matrix Change ──
  const handlePermissionChange = (
    newPermissions: Record<PermissionResource, Record<PermissionAction, boolean>>,
  ) => {
    setEditedPermissions(newPermissions);
  };

  // ── Save permissions ──
  const handleSavePermissions = async () => {
    if (!selectedRole || !editedPermissions) return;
    setSaving(true);
    try {
      await updateRolePermissions(selectedRole.id, editedPermissions);
      setSaveSuccess(true);
      // Reload roles list to sync
      await fetchRoles(selectedRole.id);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  // ── Create Role ──
  const handleCreateRole = async (payload: { name: string; description: string; baseRoleId?: string }) => {
    const newRole = await createRole(payload);
    await fetchRoles(newRole.id);
  };

  // ── Delete Role ──
  const handleDeleteRole = async (roleId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent selecting role before deleting
    if (confirm('Are you sure you want to delete this custom role? This will revoke access for all members currently assigned to it.')) {
      await deleteRole(roleId);
      // Select the first role after deletion
      await fetchRoles();
    }
  };

  const isPermissionsDirty =
    selectedRole &&
    editedPermissions &&
    JSON.stringify(selectedRole.permissions) !== JSON.stringify(editedPermissions);

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}
    >
      <Sidebar org={MOCK_ORG} />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />

        <main className="flex-1 p-6 flex flex-col gap-6 max-w-7xl w-full mx-auto animate-fadeIn">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <Shield size={20} style={{ color: 'var(--color-accent-teal)' }} />
                Roles & Permissions
              </h2>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Configure fine-grained resource permissions for default system roles or create custom organization roles.
              </p>
            </div>

            <Button
              id="btn-create-role-trigger"
              variant="primary"
              size="md"
              icon={<Plus size={14} />}
              onClick={() => {
                setDuplicateBaseId(null);
                setIsModalOpen(true);
              }}
            >
              Create Custom Role
            </Button>
          </div>

          {/* Success Save Banner */}
          {saveSuccess && (
            <div
              className="flex items-center gap-2 rounded-[var(--radius-sm)] px-4 py-3 text-sm border animate-fadeIn"
              style={{
                background: 'var(--color-success)/10',
                borderColor: 'var(--color-success)/30',
                color: 'var(--color-success)',
              }}
            >
              <CheckCircle2 size={16} />
              Role permissions updated successfully.
            </div>
          )}

          {/* Grid Layout (Left Roles List, Right Matrix) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {/* ── ROLES SIDEBAR LIST ── */}
            <div className="flex flex-col gap-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider px-1" style={{ color: 'var(--color-text-muted)' }}>
                Roles List
              </h3>
              
              <div className="flex flex-col gap-2">
                {loading && roles.length === 0 ? (
                  Array.from({ length: 5 }).map((_, idx) => (
                    <div key={idx} className="h-16 rounded-[var(--radius-md)] skeleton" />
                  ))
                ) : (
                  roles.map((role) => {
                    const isSelected = selectedRole?.id === role.id;
                    return (
                      <div
                        key={role.id}
                        id={`role-item-${role.id}`}
                        role="button"
                        onClick={() => handleSelectRole(role)}
                        className={cn(
                          'p-4 rounded-[var(--radius-md)] border text-left cursor-pointer transition-all duration-150',
                          isSelected
                            ? 'bg-[var(--color-accent-teal)]/10 border-[var(--color-accent-teal)]'
                            : 'bg-[var(--color-bg-card)] border-[var(--color-border)] hover:bg-[var(--color-bg-card-hover)]',
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-sm" style={{ color: isSelected ? 'var(--color-accent-teal)' : 'var(--color-text-primary)' }}>
                            {role.name}
                          </h4>
                          
                          {/* Badges and Actions */}
                          <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                            {role.isCustom ? (
                              <span
                                className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full"
                                style={{ background: 'var(--color-accent-violet)/15', color: 'var(--color-accent-violet)' }}
                              >
                                Custom
                              </span>
                            ) : (
                              <span
                                className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full flex items-center gap-0.5"
                                style={{ background: 'var(--color-bg-secondary)', color: 'var(--color-text-muted)' }}
                              >
                                <Lock size={8} />
                                System
                              </span>
                            )}

                            {/* Duplicate Action */}
                            <button
                              id={`btn-duplicate-role-${role.id}`}
                              type="button"
                              onClick={() => {
                                setDuplicateBaseId(role.id);
                                setIsModalOpen(true);
                              }}
                              className="p-1 rounded transition-colors hover:bg-[var(--color-bg-card-hover)]"
                              style={{ color: 'var(--color-text-muted)' }}
                              title="Duplicate Role"
                            >
                              <Copy size={11} />
                            </button>

                            {/* Custom Role Delete Action */}
                            {role.isCustom && (
                              <button
                                id={`btn-delete-role-${role.id}`}
                                type="button"
                                onClick={(e) => handleDeleteRole(role.id, e)}
                                className="p-1 rounded transition-colors hover:bg-[var(--color-error)]/10"
                                style={{ color: 'var(--color-error)' }}
                                title="Delete Role"
                              >
                                <Trash2 size={11} />
                              </button>
                            )}
                          </div>
                        </div>
                        <p className="text-[11px] mt-1.5 leading-normal line-clamp-2" style={{ color: 'var(--color-text-muted)' }}>
                          {role.description}
                        </p>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* ── PERMISSION MATRIX PANEL ── */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              {selectedRole && editedPermissions ? (
                <div
                  className="rounded-[var(--radius-lg)] border p-6 flex flex-col gap-6"
                  style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
                >
                  {/* Selected Role Header Info */}
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-base" style={{ color: 'var(--color-text-primary)' }}>
                        {selectedRole.name} Permissions
                      </h3>
                      {!selectedRole.isCustom && (
                        <span
                          className="text-[9px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-0.5 border"
                          style={{
                            background: 'var(--color-bg-secondary)',
                            borderColor: 'var(--color-border)',
                            color: 'var(--color-text-muted)',
                          }}
                        >
                          <Lock size={8} /> Read Only System Role
                        </span>
                      )}
                    </div>
                    <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                      {selectedRole.description}
                    </p>
                  </div>

                  {/* Read-Only Info Info box for System Roles */}
                  {!selectedRole.isCustom && (
                    <div
                      className="p-3 rounded-[var(--radius-sm)] border flex gap-2 text-xs leading-normal"
                      style={{ background: 'var(--color-accent-teal)/5', borderColor: 'var(--color-accent-teal)/20' }}
                    >
                      <Info size={14} className="shrink-0 mt-0.5" style={{ color: 'var(--color-accent-teal)' }} />
                      <p style={{ color: 'var(--color-text-secondary)' }}>
                        System roles cannot be modified. To customize these permissions, click the duplicate button (
                        <Copy size={10} className="inline mx-0.5" />) on the left sidebar to create an editable custom role base.
                      </p>
                    </div>
                  )}

                  {/* Permissions table matrix */}
                  <PermissionTable
                    role={{ ...selectedRole, permissions: editedPermissions }}
                    onChange={handlePermissionChange}
                    disabled={!selectedRole.isCustom}
                  />

                  {/* Save button panel */}
                  {selectedRole.isCustom && (
                    <div
                      className="flex items-center justify-between pt-4 border-t"
                      style={{ borderColor: 'var(--color-border)' }}
                    >
                      <span className="text-[11px]" style={{ color: isPermissionsDirty ? 'var(--color-accent-teal)' : 'var(--color-text-muted)' }}>
                        {isPermissionsDirty ? '● Unsaved changes detected' : '✓ Permissions are up-to-date'}
                      </span>
                      
                      <Button
                        id="btn-save-role-permissions"
                        variant="primary"
                        onClick={handleSavePermissions}
                        disabled={!isPermissionsDirty}
                        loading={saving}
                        icon={<Save size={14} />}
                      >
                        Save Permissions
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <div
                  className="rounded-[var(--radius-lg)] border p-12 text-center"
                  style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
                >
                  <Shield size={36} className="mx-auto mb-3 opacity-30" />
                  <p className="font-semibold" style={{ color: 'var(--color-text-secondary)' }}>
                    No Role Selected
                  </p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Create Custom Role modal */}
      <CreateRoleModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setDuplicateBaseId(null);
        }}
        onSave={handleCreateRole}
        existingRoles={roles}
        defaultBaseRoleId={duplicateBaseId}
      />
    </div>
  );
}
