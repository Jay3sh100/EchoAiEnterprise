import { PermissionAction, RolePermissionsMatrix } from '../../config/permission.config';

export class PermissionEngine {
  /**
   * Evaluates if a given role has permission to perform an action.
   */
  public static hasPermission(role: string | undefined, action: PermissionAction): boolean {
    if (!role) return false;
    
    // Normalize roles just in case there are aliases
    const normalizedRole = this.normalizeRole(role);
    const permissions = RolePermissionsMatrix[normalizedRole] || [];
    
    return permissions.includes(action);
  }

  /**
   * Evaluates if a given role has ANY of the provided permissions.
   */
  public static hasAnyPermission(role: string | undefined, actions: PermissionAction[]): boolean {
    return actions.some(action => this.hasPermission(role, action));
  }

  /**
   * Evaluates if a given role has ALL of the provided permissions.
   */
  public static hasAllPermissions(role: string | undefined, actions: PermissionAction[]): boolean {
    return actions.every(action => this.hasPermission(role, action));
  }

  public static normalizeRole(role: string): string {
    if (!role) return '';

    // Map common executive aliases to 'Executive'
    const execAliases = ['CEO', 'Chief Executive Officer', 'CTO', 'COO', 'VP Engineering', 'PMO Director', 'Delivery Director'];
    if (execAliases.includes(role)) return 'Executive';
    
    // Map QA aliases to 'QA'
    const qaAliases = ['QA Engineer', 'QA Lead', 'Senior QA Engineer', 'QA'];
    if (qaAliases.includes(role)) return 'QA';

    return role;
  }
}
