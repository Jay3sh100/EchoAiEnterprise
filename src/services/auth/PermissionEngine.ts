import { PermissionAction, RolePermissionsMatrix } from '../../config/permission.config';
import { normalizeRole, resolveUserRole, NormalizedRole } from '../../config/roles.config';

/**
 * Centralized Permission Engine for granular access control.
 */
export class PermissionEngine {
  /**
   * Normalizes dot-notation or alias permissions to standard PermissionAction.
   */
  private static normalizeAction(action: string): PermissionAction {
    const aliasMap: Record<string, PermissionAction> = {
      'requirements.view': 'view_documents',
      'requirements.read': 'view_documents',
      'requirements.edit': 'edit_documents',
      'requirements.approve': 'approve_requirements',
      'documents.view': 'view_documents',
      'documents.edit': 'edit_documents',
      'projects.view': 'view_all_projects',
      'projects.manage': 'create_project',
      'projects.create': 'create_project',
      'projects.edit': 'edit_project',
      'projects.delete': 'delete_project',
      'ai.configure': 'manage_ai_platform',
      'ai.manage': 'manage_ai_platform',
      'billing.manage': 'manage_billing',
      'org.manage': 'manage_organization',
      'organization.manage': 'manage_organization',
      'team.manage': 'manage_team',
      'reports.view': 'view_reports',
      'analytics.view': 'view_reports',
      'dashboard.view': 'view_dashboard',
    };

    return aliasMap[action] || (action as PermissionAction);
  }

  /**
   * Evaluates if a given role or user object has permission to perform an action.
   */
  public static hasPermission(userOrRole: any | string | undefined | null, action: string): boolean {
    if (!userOrRole) return false;

    const normalizedRole: NormalizedRole = typeof userOrRole === 'string'
      ? normalizeRole(userOrRole)
      : resolveUserRole(userOrRole);

    const canonicalAction = this.normalizeAction(action);
    const permissions = RolePermissionsMatrix[normalizedRole] || [];

    return permissions.includes(canonicalAction);
  }

  /**
   * Alias method matching `PermissionEngine.can(user, permission)` syntax.
   */
  public static can(userOrRole: any | string | undefined | null, permission: string): boolean {
    return this.hasPermission(userOrRole, permission);
  }

  /**
   * Evaluates if a given role or user has ANY of the provided permissions.
   */
  public static hasAnyPermission(userOrRole: any | string | undefined | null, actions: string[]): boolean {
    return actions.some(action => this.hasPermission(userOrRole, action));
  }

  /**
   * Evaluates if a given role or user has ALL of the provided permissions.
   */
  public static hasAllPermissions(userOrRole: any | string | undefined | null, actions: string[]): boolean {
    return actions.every(action => this.hasPermission(userOrRole, action));
  }

  /**
   * Public backward-compatible helper for role normalization.
   */
  public static normalizeRole(role: string): string {
    return normalizeRole(role);
  }
}
