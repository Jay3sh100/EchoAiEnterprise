import { MOCK_ORG_DATA } from '../../pages/organization/mockOrganizationData';
import { MockApiSimulator } from './MockApiSimulator';

export class OrganizationService {
  public static async getOrganizationDetails() {
    return MockApiSimulator.delay(MOCK_ORG_DATA.organization);
  }

  public static async getWorkspaces() {
    return MockApiSimulator.delay(MOCK_ORG_DATA.workspaces);
  }

  public static async getTeamMembers() {
    return MockApiSimulator.delay(MOCK_ORG_DATA.teamMembers);
  }

  public static async getSubscriptionDetails() {
    return MockApiSimulator.delay({
      plan: 'Enterprise',
      status: 'Active',
      renewalDate: '2027-01-01',
      features: {
        maxUsers: 1000,
        maxProjects: -1,
        aiEnabled: true,
        customBranding: true
      }
    });
  }
}
