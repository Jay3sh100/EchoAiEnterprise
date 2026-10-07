export type PermissionAction = 
  | 'manage_organization'
  | 'manage_billing'
  | 'manage_ai_platform'
  | 'view_dashboard'
  | 'view_all_projects'
  | 'create_project'
  | 'edit_project'
  | 'delete_project'
  | 'manage_team'
  | 'view_reports'
  | 'view_documents'
  | 'edit_documents'
  | 'approve_requirements'
  | 'manage_integrations';

export const RolePermissionsMatrix: Record<string, PermissionAction[]> = {
  'Organization Owner': [
    'manage_organization', 'manage_billing', 'manage_ai_platform', 'view_dashboard', 
    'view_all_projects', 'create_project', 'edit_project', 'delete_project', 
    'manage_team', 'view_reports', 'view_documents', 'edit_documents', 'approve_requirements', 'manage_integrations'
  ],
  'Organization Admin': [
    'manage_organization', 'manage_billing', 'manage_ai_platform', 'view_dashboard', 
    'view_all_projects', 'create_project', 'edit_project', 'delete_project', 
    'manage_team', 'view_reports', 'view_documents', 'edit_documents', 'approve_requirements', 'manage_integrations'
  ],
  'Super Admin': [
    'manage_organization', 'manage_billing', 'manage_ai_platform', 'view_dashboard', 
    'view_all_projects', 'create_project', 'edit_project', 'delete_project', 
    'manage_team', 'view_reports', 'view_documents', 'edit_documents', 'approve_requirements', 'manage_integrations'
  ],
  'Executive': [
    'view_dashboard', 'view_all_projects', 'view_reports', 'view_documents'
  ],
  'Product Manager': [
    'view_dashboard', 'view_all_projects', 'create_project', 'edit_project', 
    'view_reports', 'view_documents', 'edit_documents', 'approve_requirements'
  ],
  'Project Manager': [
    'view_dashboard', 'view_all_projects', 'create_project', 'edit_project', 
    'manage_team', 'view_reports', 'view_documents', 'edit_documents'
  ],
  'Business Analyst': [
    'view_dashboard', 'view_all_projects', 'edit_project', 'view_documents', 'edit_documents', 'view_reports'
  ],
  'Developer': [
    'view_dashboard', 'view_all_projects', 'view_documents', 'view_reports'
  ],
  'QA': [
    'view_dashboard', 'view_all_projects', 'view_documents', 'view_reports'
  ],
  'QA Engineer': [
    'view_dashboard', 'view_all_projects', 'view_documents', 'view_reports'
  ],
  'QA Lead': [
    'view_dashboard', 'view_all_projects', 'view_documents', 'view_reports'
  ],
  'Senior QA Engineer': [
    'view_dashboard', 'view_all_projects', 'view_documents', 'view_reports'
  ],
  'Client': [
    'view_dashboard', 'view_documents'
  ]
};
