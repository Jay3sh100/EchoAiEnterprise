// ── Mock API — Workspace Management ──────────────────────────────────────────
import type {
  Workspace,
  CreateWorkspacePayload,
  EditWorkspacePayload,
} from '../types/workspaces';

let workspacesStore: Workspace[] = [
  {
    id: 'ws_1',
    name: 'Enterprise Core Platform',
    description: 'Central workspace for core architecture, shared services, and foundational development.',
    icon: 'layout',
    visibility: 'Public',
    status: 'Active',
    projectsCount: 12,
    membersCount: 45,
    createdAt: '2023-11-15T08:00:00.000Z',
  },
  {
    id: 'ws_2',
    name: 'AI & Data Science',
    description: 'Models, training datasets, and telemetry analysis for AI products.',
    icon: 'code',
    visibility: 'Private',
    status: 'Active',
    projectsCount: 8,
    membersCount: 14,
    createdAt: '2024-01-10T09:30:00.000Z',
  },
  {
    id: 'ws_3',
    name: 'Marketing & Brand',
    description: 'Brand assets, campaign planning, and external communications.',
    icon: 'megaphone',
    visibility: 'Public',
    status: 'Active',
    projectsCount: 4,
    membersCount: 22,
    createdAt: '2024-03-22T14:15:00.000Z',
  }
];

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ── GET WORKSPACES ──
export async function getWorkspaces(): Promise<Workspace[]> {
  await delay(300);
  return workspacesStore;
}

// ── CREATE WORKSPACE ──
export async function createWorkspace(payload: CreateWorkspacePayload): Promise<Workspace> {
  await delay(500);

  // Uniqueness check
  const exists = workspacesStore.some((w) => w.name.toLowerCase() === payload.name.toLowerCase());
  if (exists) throw new Error('WORKSPACE_EXISTS');

  const newWorkspace: Workspace = {
    id: `ws_${Date.now()}`,
    name: payload.name,
    description: payload.description,
    icon: payload.icon || 'folder',
    visibility: payload.visibility,
    status: 'Active',
    projectsCount: 0,
    membersCount: 1, // Current user
    createdAt: new Date().toISOString(),
  };

  workspacesStore.unshift(newWorkspace);
  return newWorkspace;
}

// ── EDIT WORKSPACE ──
export async function updateWorkspace(
  id: string,
  payload: EditWorkspacePayload,
): Promise<Workspace> {
  await delay(400);
  const idx = workspacesStore.findIndex((w) => w.id === id);
  if (idx === -1) throw new Error('WORKSPACE_NOT_FOUND');

  workspacesStore[idx] = {
    ...workspacesStore[idx],
    name: payload.name,
    description: payload.description,
    icon: payload.icon,
    visibility: payload.visibility,
  };

  return workspacesStore[idx];
}

// ── TOGGLE ARCHIVE STATUS ──
export async function toggleWorkspaceArchive(id: string): Promise<Workspace> {
  await delay(300);
  const idx = workspacesStore.findIndex((w) => w.id === id);
  if (idx === -1) throw new Error('WORKSPACE_NOT_FOUND');

  const current = workspacesStore[idx].status;
  workspacesStore[idx].status = current === 'Active' ? 'Archived' : 'Active';

  return workspacesStore[idx];
}

// ── DELETE WORKSPACE ──
export async function deleteWorkspace(id: string): Promise<void> {
  await delay(400);
  workspacesStore = workspacesStore.filter((w) => w.id !== id);
}
