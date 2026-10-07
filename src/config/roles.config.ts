/**
 * Centralized Role Constants and Role Normalization Service
 */

export const ROLES = {
  SUPER_ADMIN: 'Super Admin',
  ORGANIZATION_OWNER: 'Organization Owner',
  ORGANIZATION_ADMIN: 'Organization Admin',
  EXECUTIVE: 'Executive',
  PROJECT_MANAGER: 'Project Manager',
  PRODUCT_MANAGER: 'Product Manager',
  BUSINESS_ANALYST: 'Business Analyst',
  DEVELOPER: 'Developer',
  QA: 'QA',
  CLIENT: 'Client',
} as const;

export type NormalizedRole = typeof ROLES[keyof typeof ROLES];

// Organization Level Roles
export const ORGANIZATION_ROLES: string[] = [
  ROLES.ORGANIZATION_OWNER,
  ROLES.ORGANIZATION_ADMIN,
  ROLES.EXECUTIVE,
];

// Project Level Roles
export const PROJECT_ROLES: string[] = [
  ROLES.PROJECT_MANAGER,
  ROLES.PRODUCT_MANAGER,
  ROLES.BUSINESS_ANALYST,
  ROLES.DEVELOPER,
  ROLES.QA,
  ROLES.CLIENT,
];

// Platform Level Roles
export const PLATFORM_ROLES: string[] = [
  ROLES.SUPER_ADMIN,
];

/**
 * Normalizes any role input (string, alias, variant, code) into a canonical ROLES constant.
 */
export function normalizeRole(roleInput?: string | null): NormalizedRole {
  if (!roleInput) return ROLES.BUSINESS_ANALYST;

  const clean = roleInput.trim().toLowerCase().replace(/[\s_\-]+/g, '');

  // Super Admin
  if (clean === 'superadmin' || clean === 'admin@echoai.ai' || clean === 'platformadmin') {
    return ROLES.SUPER_ADMIN;
  }

  // Organization Owner
  if (clean === 'organizationowner' || clean === 'orgowner' || clean === 'owner') {
    return ROLES.ORGANIZATION_OWNER;
  }

  // Organization Admin
  if (clean === 'organizationadmin' || clean === 'orgadmin' || clean === 'admin') {
    return ROLES.ORGANIZATION_ADMIN;
  }

  // Executive aliases (CEO, CTO, COO, VP, Directors, Executive)
  if (
    clean === 'executive' ||
    clean === 'exec' ||
    clean === 'ceo' ||
    clean === 'chiefexecutiveofficer' ||
    clean === 'cto' ||
    clean === 'coo' ||
    clean === 'vpengineering' ||
    clean === 'pmodirector' ||
    clean === 'deliverydirector'
  ) {
    return ROLES.EXECUTIVE;
  }

  // Project Manager
  if (clean === 'projectmanager' || clean === 'pm' || clean === 'pmo') {
    return ROLES.PROJECT_MANAGER;
  }

  // Product Manager
  if (clean === 'productmanager' || clean === 'product' || clean === 'prodmgr') {
    return ROLES.PRODUCT_MANAGER;
  }

  // Business Analyst
  if (clean === 'businessanalyst' || clean === 'ba' || clean === 'leadba' || clean === 'seniorba') {
    return ROLES.BUSINESS_ANALYST;
  }

  // Developer
  if (clean === 'developer' || clean === 'dev' || clean === 'softwareengineer' || clean === 'frontend' || clean === 'backend') {
    return ROLES.DEVELOPER;
  }

  // QA Variants
  if (clean === 'qa' || clean === 'qaengineer' || clean === 'qalead' || clean === 'seniorqaengineer' || clean === 'tester') {
    return ROLES.QA;
  }

  // Client
  if (clean === 'client' || clean === 'clientcontact' || clean === 'customer') {
    return ROLES.CLIENT;
  }

  // Direct match fallback
  const exactMatch = (Object.values(ROLES) as string[]).find(
    r => r.toLowerCase().replace(/[\s_\-]+/g, '') === clean
  );
  if (exactMatch) {
    return exactMatch as NormalizedRole;
  }

  return ROLES.BUSINESS_ANALYST;
}

/**
 * Resolves a user's active role from their user object, checking current organization,
 * project role, organization role, or assigned roles list.
 */
export function resolveUserRole(user?: any | null): NormalizedRole {
  if (!user) return ROLES.BUSINESS_ANALYST;

  const rawRole =
    user.currentOrganization?.role ||
    user.projectRole ||
    user.organizationRole ||
    user.role ||
    (Array.isArray(user.organizations) && user.organizations[0]?.role) ||
    (Array.isArray(user.roles) && user.roles[0]) ||
    '';

  return normalizeRole(rawRole);
}
