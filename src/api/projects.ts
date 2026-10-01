// ── Mock API — Project Management ────────────────────────────────────────────
import type {
  Project,
  CreateProjectPayload,
} from '../types/projects';

let projectsStore: Project[] = [];

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export interface ListProjectsFilters {
  search?: string;
  status?: string;
  priority?: string;
  projectType?: string;
  sortBy?: 'name' | 'code' | 'progress' | 'createdAt' | 'updatedAt';
  sortOrder?: 'asc' | 'desc';
}

// ── GET PROJECTS ──
export async function getProjects(filters: ListProjectsFilters = {}): Promise<Project[]> {
  await delay(300);

  let filtered = [...projectsStore];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.clientName.toLowerCase().includes(q) ||
        p.projectManager.toLowerCase().includes(q),
    );
  }

  if (filters.status) {
    filtered = filtered.filter((p) => p.status === filters.status);
  }

  if (filters.priority) {
    filtered = filtered.filter((p) => p.priority === filters.priority);
  }

  if (filters.projectType) {
    filtered = filtered.filter((p) => p.projectType === filters.projectType);
  }

  if (filters.sortBy) {
    const field = filters.sortBy;
    const isAsc = filters.sortOrder !== 'desc';
    filtered.sort((a, b) => {
      let valA = a[field];
      let valB = b[field];

      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();

      if (valA < valB) return isAsc ? -1 : 1;
      if (valA > valB) return isAsc ? 1 : -1;
      return 0;
    });
  }

  return filtered;
}

// ── GET PROJECT BY ID ──
export async function getProjectById(id: string): Promise<Project | null> {
  await delay(200);
  const found = projectsStore.find((p) => p.id === id);
  return found ? JSON.parse(JSON.stringify(found)) : null;
}

// ── CREATE PROJECT ──
export async function createProject(payload: CreateProjectPayload): Promise<Project> {
  await delay(600);

  const codeExists = projectsStore.some((p) => p.code.toLowerCase() === payload.code.toLowerCase());
  if (codeExists) throw new Error('PROJECT_CODE_EXISTS');

  const now = new Date().toISOString();
  const newProject: Project = {
    id: `prj_${Date.now()}`,
    name: payload.name,
    code: payload.code,
    description: payload.description,
    clientName: payload.clientName || 'Internal Client',
    projectType: payload.projectType,
    priority: payload.priority,
    startDate: payload.startDate,
    expectedEndDate: payload.expectedEndDate,
    projectManager: payload.projectManager || 'System PM',
    businessAnalyst: payload.businessAnalyst || 'System BA',
    technologyStack: payload.technologyStack,
    tags: payload.tags,
    color: payload.color || '#18D2D1',
    logo: payload.logo,
    status: 'Planning',
    health: 'On Track',
    healthDetail: {
      timeline: 100,
      scope: 100,
      quality: 100,
      budget: 100,
      resources: 100,
      dependencies: 100,
      overall: 100,
    },
    progress: 0,
    openRisksCount: 0,
    upcomingMilestone: 'Kickoff Call',
    teamSize: 2,
    createdAt: now,
    updatedAt: now,
    currentSprint: 'Sprint 1 - Setup & Kickoff',
    milestones: [
      { id: `ms_${Date.now()}_1`, title: 'Kickoff Call', dueDate: payload.startDate, status: 'In Progress' },
    ],
    teamMembers: [
      { id: 'usr_pm', name: payload.projectManager || 'System PM', role: 'Product Manager' },
      { id: 'usr_ba', name: payload.businessAnalyst || 'System BA', role: 'Business Analyst' },
    ],
    risks: [],
    decisions: [],
    activities: [
      { id: `act_${Date.now()}`, type: 'sprint', message: 'Project initialized & pre-planning started', timestamp: 'Just now' },
    ],
  };

  projectsStore.unshift(newProject);
  return newProject;
}

// ── UPDATE PROJECT ──
export async function updateProject(id: string, payload: Partial<Project>): Promise<Project> {
  await delay(400);
  const idx = projectsStore.findIndex((p) => p.id === id);
  if (idx === -1) throw new Error('PROJECT_NOT_FOUND');

  projectsStore[idx] = {
    ...projectsStore[idx],
    ...payload,
    updatedAt: new Date().toISOString(),
  };

  return projectsStore[idx];
}

// ── DELETE PROJECT ──
export async function deleteProject(id: string): Promise<void> {
  await delay(400);
  projectsStore = projectsStore.filter((p) => p.id !== id);
}
