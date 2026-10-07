import { ApiClient } from '../api/apiClient';

export interface RequirementModel {
  id: string;
  code: string;
  projectId: string;
  organizationId: string;
  title: string;
  description: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  status: 'Draft' | 'In Review' | 'Approved' | 'Implemented';
  type: string;
  owner: string;
  updatedAt: string;
}

let mockRequirementsStore: RequirementModel[] = [
  {
    id: 'req_101',
    code: 'REQ-101',
    projectId: 'prj_001',
    organizationId: 'org_echoai',
    title: 'Refund API Idempotency & Validation',
    description: 'Ensure all partial and full refund requests use unique idempotency keys to prevent duplicate billing.',
    priority: 'Critical',
    status: 'Approved',
    type: 'Functional',
    owner: 'Sarah BA',
    updatedAt: 'Today',
  },
  {
    id: 'req_102',
    code: 'REQ-102',
    projectId: 'prj_001',
    organizationId: 'org_echoai',
    title: 'Stripe API 2024-04-10 Upgrade',
    description: 'Migrate legacy payment webhooks to the modern Stripe SDK events.',
    priority: 'High',
    status: 'In Review',
    type: 'Technical',
    owner: 'Mike Dev',
    updatedAt: 'Yesterday',
  },
];

export class RequirementService {
  public static async getRequirements(projectId?: string): Promise<RequirementModel[]> {
    try {
      const query = projectId ? `?projectId=${projectId}` : '';
      return await ApiClient.get<RequirementModel[]>(`/requirements${query}`);
    } catch {
      if (projectId) {
        return mockRequirementsStore.filter(r => r.projectId === projectId);
      }
      return mockRequirementsStore;
    }
  }

  public static async createRequirement(payload: Partial<RequirementModel>): Promise<RequirementModel> {
    try {
      return await ApiClient.post<RequirementModel>('/requirements', payload);
    } catch {
      const newReq: RequirementModel = {
        id: `req_${Date.now()}`,
        code: payload.code || `REQ-${Math.floor(100 + Math.random() * 900)}`,
        projectId: payload.projectId || 'prj_001',
        organizationId: payload.organizationId || 'org_echoai',
        title: payload.title || 'New Requirement',
        description: payload.description || '',
        priority: payload.priority || 'Medium',
        status: payload.status || 'Draft',
        type: payload.type || 'Functional',
        owner: payload.owner || 'System BA',
        updatedAt: 'Just now',
      };
      mockRequirementsStore.unshift(newReq);
      return newReq;
    }
  }
}
