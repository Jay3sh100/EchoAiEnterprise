// ── Workspace Types ──────────────────────────────────────────────────────────

export type WorkspaceVisibility = 'Public' | 'Private';

export type WorkspaceStatus = 'Active' | 'Archived';

export interface Workspace {
  id: string;
  name: string;
  description: string;
  icon: string; // E.g., folder name or Lucide icon name
  visibility: WorkspaceVisibility;
  status: WorkspaceStatus;
  projectsCount: number;
  membersCount: number;
  createdAt: string;
}

export interface CreateWorkspacePayload {
  name: string;
  description: string;
  icon: string;
  visibility: WorkspaceVisibility;
}

export interface EditWorkspacePayload {
  name: string;
  description: string;
  icon: string;
  visibility: WorkspaceVisibility;
}
