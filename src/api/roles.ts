// ── Mock API — Role Management ────────────────────────────────────────────────
import type {
  Role,
  PermissionAction,
  PermissionResource,
  CreateRolePayload,
} from '../types/roles';

const RESOURCES: PermissionResource[] = [
  'Projects',
  'Meetings',
  'Documents',
  'AI Chat',
  'Analytics',
  'Billing',
  'Users',
  'Settings',
];

const ACTIONS: PermissionAction[] = ['Delete', 'Edit', 'View', 'Export', 'Approve'];

// Helper to create all permissions with a single default value
function buildAllPermissions(defaultValue: boolean): Record<PermissionResource, Record<PermissionAction, boolean>> {
  const perm = {} as Record<PermissionResource, Record<PermissionAction, boolean>>;
  RESOURCES.forEach((r) => {
    perm[r] = {} as Record<PermissionAction, boolean>;
    ACTIONS.forEach((a) => {
      perm[r][a] = defaultValue;
    });
  });
  return perm;
}

// Initial Roles Store
let rolesStore: Role[] = [];

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ── GET ALL ROLES ──
export async function getRoles(): Promise<Role[]> {
  await delay(300);
  return [];
}

// ── CREATE / DUPLICATE ROLE ──
export async function createRole(payload: CreateRolePayload): Promise<Role> {
  await delay(500);

  // Uniqueness check
  const exists = rolesStore.some((r) => r.name.toLowerCase() === payload.name.toLowerCase());
  if (exists) throw new Error('ROLE_EXISTS');

  let permissions = buildAllPermissions(false);

  // If baseRoleId is passed, duplicate its permissions
  if (payload.baseRoleId) {
    const baseRole = rolesStore.find((r) => r.id === payload.baseRoleId);
    if (baseRole) {
      permissions = JSON.parse(JSON.stringify(baseRole.permissions));
    }
  }

  const newRole: Role = {
    id: `role_custom_${Date.now()}`,
    name: payload.name,
    description: payload.description || 'Custom organization role.',
    isCustom: true,
    permissions,
  };

  rolesStore.push(newRole);
  return newRole;
}

// ── UPDATE ROLE PERMISSIONS ──
export async function updateRolePermissions(
  roleId: string,
  permissions: Record<PermissionResource, Record<PermissionAction, boolean>>,
): Promise<Role> {
  await delay(400);
  const idx = rolesStore.findIndex((r) => r.id === roleId);
  if (idx === -1) throw new Error('ROLE_NOT_FOUND');

  // Prevent modifying Super Admin permissions if desired, or allow edits
  rolesStore[idx] = {
    ...rolesStore[idx],
    permissions: JSON.parse(JSON.stringify(permissions)),
  };

  return rolesStore[idx];
}

// ── DELETE ROLE ──
export async function deleteRole(roleId: string): Promise<void> {
  await delay(400);
  rolesStore = rolesStore.filter((r) => r.id !== roleId);
}
