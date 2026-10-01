// ── Role & Permission Types ──────────────────────────────────────────────────

export type PermissionAction = 'Delete' | 'Edit' | 'View' | 'Export' | 'Approve';

export type PermissionResource =
  | 'Projects'
  | 'Meetings'
  | 'Documents'
  | 'AI Chat'
  | 'Analytics'
  | 'Billing'
  | 'Users'
  | 'Settings';

export interface Role {
  id: string;
  name: string;
  description: string;
  isCustom: boolean;
  permissions: Record<PermissionResource, Record<PermissionAction, boolean>>;
}

export interface CreateRolePayload {
  name: string;
  description: string;
  baseRoleId?: string; // Optional role ID to copy permissions from (Duplication)
}
