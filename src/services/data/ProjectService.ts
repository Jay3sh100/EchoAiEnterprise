import { MOCK_ORG_DATA } from '../../pages/organization/mockOrganizationData';
import { MockApiSimulator } from './MockApiSimulator';

export class ProjectService {
  public static async getAllProjects() {
    return MockApiSimulator.delay(MOCK_ORG_DATA.projects);
  }

  public static async getProjectById(projectId: string) {
    const project = MOCK_ORG_DATA.projects.find(p => p.id === projectId);
    if (!project) throw new Error(`Project not found: ${projectId}`);
    return MockApiSimulator.delay(project);
  }

  public static async getProjectsByWorkspace(workspaceId: string) {
    // In our mock, workspace mapping isn't perfect, so we'll just return all for demo
    // Ideally: return MOCK_ORG_DATA.projects.filter(p => p.workspaceId === workspaceId);
    return MockApiSimulator.delay(MOCK_ORG_DATA.projects);
  }
}
