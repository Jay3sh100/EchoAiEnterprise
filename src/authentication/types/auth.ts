export type Role =
  | 'Super Admin'
  | 'Organization Owner'
  | 'Executive'
  | 'Project Manager'
  | 'Product Manager'
  | 'Business Analyst'
  | 'Developer'
  | 'QA Engineer'
  | 'Client' | 'CEO' | 'Chief Executive Officer' | 'CTO' | 'COO' | 'VP Engineering' | 'PMO Director' | 'Delivery Director' | 'QA Lead' | 'Senior QA Engineer';

export interface AuthOrganization {
  id: string;
  name: string;
  role: Role;
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  organizations: AuthOrganization[];
  // Active context
  currentOrganization: AuthOrganization | null;
  permissions: string[];
  assignedProjects: string[];
}
