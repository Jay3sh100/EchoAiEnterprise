// ── Organization Types ──────────────────────────────────────────────────────

export type OrganizationSize =
  | '1-10'
  | '11-50'
  | '51-100'
  | '101-500'
  | '500+';

export interface Organization {
  id: string;
  name: string;
  slug: string;
  website?: string;
  industry?: string;
  size?: OrganizationSize;
  country?: string;
  timezone?: string;
  description?: string;
  logo?: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}

export interface DefaultWorkspace {
  id: string;
  name: string;
  organizationId: string;
  createdAt: string;
}

export interface CreateOrganizationPayload {
  name: string;
  slug: string;
  website?: string;
  industry?: string;
  size?: OrganizationSize;
  country?: string;
  timezone?: string;
  description?: string;
  logo?: string;
}

export interface CreateOrganizationResponse {
  organization: Organization;
  defaultWorkspace: DefaultWorkspace;
}

export interface FormErrors {
  name?: string;
  slug?: string;
  website?: string;
  general?: string;
}
