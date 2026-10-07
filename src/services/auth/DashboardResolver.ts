import { resolveUserRole, normalizeRole, ROLES, NormalizedRole } from '../../config/roles.config';

/**
 * Single source of truth for resolving target dashboard routes per user/role.
 */
export class DashboardResolver {
  /**
   * Resolves the primary dashboard route for a user object or role string.
   */
  public static getDashboardRoute(userOrRole?: any | string | null): string {
    if (!userOrRole) return '/projects';

    const role: NormalizedRole = typeof userOrRole === 'string'
      ? normalizeRole(userOrRole)
      : resolveUserRole(userOrRole);

    switch (role) {
      case ROLES.SUPER_ADMIN:
        return '/admin';
      case ROLES.ORGANIZATION_OWNER:
        return '/dashboard/organization-owner';
      case ROLES.ORGANIZATION_ADMIN:
        return '/organization/dashboard';
      case ROLES.EXECUTIVE:
        return '/dashboard/executive';
      case ROLES.PROJECT_MANAGER:
        return '/dashboard/project-manager';
      case ROLES.PRODUCT_MANAGER:
        return '/dashboard/product-manager';
      case ROLES.BUSINESS_ANALYST:
        return '/dashboard/business-analyst';
      case ROLES.DEVELOPER:
        return '/developer';
      case ROLES.QA:
        return '/dashboard/qa';
      case ROLES.CLIENT:
        return '/dashboard/client';
      default:
        return '/projects';
    }
  }
}

export function getDashboardRoute(userOrRole?: any | string | null): string {
  return DashboardResolver.getDashboardRoute(userOrRole);
}
