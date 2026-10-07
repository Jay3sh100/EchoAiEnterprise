import { MOCK_ORG_DATA } from '../../pages/organization/mockOrganizationData';
import { MOCK_ORG_OWNER_DATA } from '../../pages/organization/mockOrgOwnerData';
import { MOCK_CLIENT_DATA } from '../../pages/dashboard/client/mockClientData';
import { MOCK_SUPER_ADMIN_DATA } from '../../pages/dashboard/super-admin/mockSuperAdminData';
import { MOCK_DEV_DATA } from '../../pages/dashboard/developer/mockDeveloperData';
import { MOCK_EXEC_DATA } from '../../pages/dashboard/executive/mockExecutiveData';
import { MOCK_PM_DATA } from '../../pages/dashboard/product-manager/mockPMData';
import { MOCK_PROJECT_MANAGER_DATA } from '../../pages/dashboard/project-manager/mockProjectManagerData';
import { MOCK_QA_DATA } from '../../pages/dashboard/qa/mockQAData';
import { MOCK_BA_DATA } from '../../pages/dashboard/business-analyst/mockBAData';
import { MockApiSimulator } from './MockApiSimulator';
import { MockDatabase } from './MockDatabase';
import { PermissionEngine } from '../auth/PermissionEngine';

export class DashboardDataService {
  public static async getDashboardData(role: string, currentUser?: any) {
    let data;
    const normalizedRole = PermissionEngine.normalizeRole(role);
    switch (normalizedRole) {
      case 'Super Admin': data = MOCK_SUPER_ADMIN_DATA; break;
      case 'Organization Owner': data = { ...MOCK_ORG_DATA, ...MOCK_ORG_OWNER_DATA }; break;
      case 'Client': data = MOCK_CLIENT_DATA; break;
      case 'Developer': data = MOCK_DEV_DATA; break;
      case 'Executive': data = MOCK_EXEC_DATA; break;
      case 'Product Manager': data = MOCK_PM_DATA; break;
      case 'Project Manager': data = MOCK_PROJECT_MANAGER_DATA; break;
      case 'QA': data = MOCK_QA_DATA; break;
      case 'Business Analyst': data = MOCK_BA_DATA; break;
      default: data = {};
    }
    
    // Inject filtered global mock projects
    if (currentUser) {
      const allowedProjects = MockDatabase.getProjectsForUser(currentUser.id, normalizedRole);
      
      const enrichedProjects = allowedProjects.map(p => ({
        ...p,
        confidence: p.health > 80 ? 'High' : 'Medium',
        phase: 'Implementation',
        nextMilestone: 'Sprint Review',
        expectedDelivery: 'Next week',
        pm: 'Jessica PM',
        ba: 'Sarah BA'
      }));
      
      if (normalizedRole === 'Organization Owner' || normalizedRole === 'Executive' || normalizedRole === 'Client') {
        data = { ...data, projects: enrichedProjects };
      }
      
      // For Developer and QA, inject the first allowed project name into their dashboard user header
      if (normalizedRole === 'Developer' || normalizedRole === 'QA') {
        if (allowedProjects.length > 0) {
          data = { 
            ...data, 
            user: { ...(data as any).user, project: allowedProjects[0].name } 
          };
        } else {
          data = { 
            ...data, 
            user: { ...(data as any).user, project: 'No Active Projects' },
            sprintBoard: { columns: [], tasks: [] },
            todayFocus: []
          };
        }
      }
    }

    return MockApiSimulator.delay(data, 1000);
  }
}
