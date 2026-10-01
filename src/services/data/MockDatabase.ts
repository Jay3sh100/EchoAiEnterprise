import { MOCK_ORG_DATA } from '../../pages/organization/mockOrganizationData';
import { MOCK_USERS } from '../../authentication/mock/mockUsers';

export interface Project {
  id: string;
  code: string;
  name: string;
  client: string;
  status: string;
  health: number;
  progress: number;
  members: number;
  sprint: string;
  lastUpdated: string;
  teamMembers: string[];
}

export class MockDatabase {
  private static projects: Project[] = [];
  private static isInitialized = false;

  private static init() {
    if (this.isInitialized) return;
    
    // Load initial projects and inject all users as members for the base demo
    const allUserIds = MOCK_USERS.map(u => u.id);
    this.projects = MOCK_ORG_DATA.projects.map(p => ({
      ...p,
      teamMembers: allUserIds
    }));

    // Try load from local storage
    try {
      const stored = localStorage.getItem('echoai_mock_projects');
      if (stored) {
        this.projects = JSON.parse(stored);
      }
    } catch (e) { }
    
    this.isInitialized = true;
  }

  private static save() {
    localStorage.setItem('echoai_mock_projects', JSON.stringify(this.projects));
  }

  public static getProjects() {
    this.init();
    return this.projects;
  }

  public static getProjectsForUser(userId: string, role: string) {
    this.init();
    if (role === 'Organization Owner' || role === 'Executive' || role === 'CEO' || role === 'Super Admin') {
      return this.projects; // Admins see all
    }
    return this.projects.filter(p => p.teamMembers.includes(userId));
  }

  public static createProject(projectData: Partial<Project>) {
    this.init();
    const newProject: Project = {
      id: `prj_${Date.now()}`,
      code: projectData.code || 'PRJ',
      name: projectData.name || 'New Project',
      client: projectData.client || 'Internal',
      status: 'Active',
      health: 100,
      progress: 0,
      members: (projectData.teamMembers || []).length,
      sprint: 'Sprint 1',
      lastUpdated: 'Just now',
      teamMembers: projectData.teamMembers || [],
    };
    this.projects.unshift(newProject);
    this.save();
    return newProject;
  }
}
