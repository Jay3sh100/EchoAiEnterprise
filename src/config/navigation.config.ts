import { PermissionAction } from './permission.config';

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  href: string;
  requiredPermission: PermissionAction;
}

export const DYNAMIC_NAV_ITEMS: NavItem[] = [
  { id: 'nav-dashboard', label: 'Dashboard', icon: 'LayoutDashboard', href: '/dashboard', requiredPermission: 'view_dashboard' },
  { id: 'nav-executive', label: 'Mission Control', icon: 'Globe', href: '/executive', requiredPermission: 'manage_organization' },
  { id: 'nav-projects', label: 'Projects', icon: 'FolderKanban', href: '/projects', requiredPermission: 'view_all_projects' },
  { id: 'nav-requirements', label: 'Requirements', icon: 'Compass', href: '/requirements', requiredPermission: 'view_documents' },
  { id: 'nav-decisions', label: 'Decisions', icon: 'ShieldCheck', href: '/decisions', requiredPermission: 'view_documents' },
  { id: 'nav-meetings', label: 'Meetings', icon: 'Video', href: '/meetings', requiredPermission: 'view_dashboard' },
  { id: 'nav-documents', label: 'Documents', icon: 'FileText', href: '/documents', requiredPermission: 'view_documents' },
  { id: 'nav-health', label: 'Project Health', icon: 'Activity', href: '/health', requiredPermission: 'view_reports' },
  { id: 'nav-risks', label: 'Risk Intelligence', icon: 'ShieldAlert', href: '/risks', requiredPermission: 'view_reports' },
  { id: 'nav-teams', label: 'Teams', icon: 'Users', href: '/teams', requiredPermission: 'manage_team' },
  { id: 'nav-ai-platform', label: 'AI Platform', icon: 'BrainCircuit', href: '/settings/ai-platform', requiredPermission: 'manage_ai_platform' },
  { id: 'nav-analytics', label: 'Analytics', icon: 'BarChart3', href: '/analytics', requiredPermission: 'view_reports' },
  { id: 'nav-settings', label: 'Settings', icon: 'Settings', href: '/settings', requiredPermission: 'manage_organization' },
];

export const CLIENT_PORTAL_NAV: NavItem[] = [
  { id: 'client-dashboard', label: 'Client Dashboard', icon: 'LayoutDashboard', href: '/dashboard/client', requiredPermission: 'view_dashboard' },
  { id: 'client-projects', label: 'My Projects', icon: 'Briefcase', href: '/dashboard/client/projects', requiredPermission: 'view_dashboard' },
  { id: 'client-meetings', label: 'Meetings', icon: 'Calendar', href: '/dashboard/client/meetings', requiredPermission: 'view_dashboard' },
  { id: 'client-documents', label: 'Documents', icon: 'FileText', href: '/dashboard/client/documents', requiredPermission: 'view_documents' },
  { id: 'client-approvals', label: 'Approvals', icon: 'CheckSquare', href: '/dashboard/client/approvals', requiredPermission: 'view_dashboard' },
];
