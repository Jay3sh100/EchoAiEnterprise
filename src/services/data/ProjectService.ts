import { ApiClient } from '../api/apiClient';
import { MOCK_ORG_DATA } from '../../pages/organization/mockOrganizationData';
import { MockDatabase } from './MockDatabase';

export interface ProjectModel {
  id: string;
  code: string;
  name: string;
  description?: string;
  client: string;
  status: string;
  health: number;
  progress: number;
  members: number;
  sprint: string;
  lastUpdated: string;
  organizationId?: string;
}

export class ProjectService {
  public static async getAllProjects(organizationId?: string): Promise<ProjectModel[]> {
    try {
      const endpoint = organizationId ? `/projects?organizationId=${organizationId}` : '/projects';
      return await ApiClient.get<ProjectModel[]>(endpoint);
    } catch {
      // API fallback
      const projects = MockDatabase.getProjects();
      return projects.map(p => ({ ...p, organizationId: organizationId || 'org_echoai' }));
    }
  }

  public static async getProjectById(projectId: string): Promise<ProjectModel> {
    try {
      return await ApiClient.get<ProjectModel>(`/projects/${projectId}`);
    } catch {
      const project = MockDatabase.getProjects().find(p => p.id === projectId) || MOCK_ORG_DATA.projects.find(p => p.id === projectId);
      if (!project) throw new Error(`Project not found: ${projectId}`);
      return project;
    }
  }

  public static async createProject(payload: Partial<ProjectModel>): Promise<ProjectModel> {
    try {
      return await ApiClient.post<ProjectModel>('/projects', payload);
    } catch {
      return MockDatabase.createProject(payload);
    }
  }
}
