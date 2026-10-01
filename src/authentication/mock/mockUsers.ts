import type { AuthUser, AuthOrganization } from '../types/auth';

const echoAiOrg: AuthOrganization = {
  id: 'org_echoai',
  name: 'EchoAI',
  role: 'Organization Owner' // Overridden per user
};

export const MOCK_USERS: AuthUser[] = [
  {
    id: 'u_admin',
    email: 'admin@echoai.ai',
    name: 'Super Admin',
    organizations: [{ ...echoAiOrg, role: 'Super Admin' }],
    currentOrganization: { ...echoAiOrg, role: 'Super Admin' },
    permissions: ['all'],
    assignedProjects: []
  },
  {
    id: 'u_1',
    email: 'owner@echoai.demo',
    name: 'Organization Owner',
    organizations: [{ ...echoAiOrg, role: 'Organization Owner' }],
    currentOrganization: { ...echoAiOrg, role: 'Organization Owner' },
    permissions: ['all'],
    assignedProjects: ['prj_001', 'prj_002', 'prj_003']
  },
  {
    id: 'u_ba',
    email: 'ba@echoai.demo',
    name: 'Business Analyst',
    organizations: [{ ...echoAiOrg, role: 'Business Analyst' }],
    currentOrganization: { ...echoAiOrg, role: 'Business Analyst' },
    permissions: ['read', 'write'],
    assignedProjects: ['prj_001']
  },
  {
    id: 'u_pm',
    email: 'pm@echoai.demo',
    name: 'Project Manager',
    organizations: [{ ...echoAiOrg, role: 'Project Manager' }],
    currentOrganization: { ...echoAiOrg, role: 'Project Manager' },
    permissions: ['read', 'write', 'admin'],
    assignedProjects: ['prj_001', 'prj_002']
  },
  {
    id: 'u_product',
    email: 'product@echoai.demo',
    name: 'Product Manager',
    organizations: [{ ...echoAiOrg, role: 'Product Manager' }],
    currentOrganization: { ...echoAiOrg, role: 'Product Manager' },
    permissions: ['read', 'write', 'admin'],
    assignedProjects: ['prj_001']
  },
  {
    id: 'u_dev',
    email: 'developer@echoai.demo',
    name: 'Developer',
    organizations: [{ ...echoAiOrg, role: 'Developer' }],
    currentOrganization: { ...echoAiOrg, role: 'Developer' },
    permissions: ['read', 'write'],
    assignedProjects: ['prj_001']
  },
  {
    id: 'u_qa',
    email: 'qa@echoai.demo',
    name: 'QA Engineer',
    organizations: [{ ...echoAiOrg, role: 'QA Engineer' }],
    currentOrganization: { ...echoAiOrg, role: 'QA Engineer' },
    permissions: ['read', 'write'],
    assignedProjects: ['prj_001']
  },
  {
    id: 'u_exec',
    email: 'executive@echoai.demo',
    name: 'Executive',
    organizations: [{ ...echoAiOrg, role: 'Executive' }],
    currentOrganization: { ...echoAiOrg, role: 'Executive' },
    permissions: ['read'],
    assignedProjects: ['prj_001', 'prj_002', 'prj_003']
  },
  {
    id: 'u_client',
    email: 'client@echoai.demo',
    name: 'Client Contact',
    organizations: [{ ...echoAiOrg, role: 'Client' }],
    currentOrganization: { ...echoAiOrg, role: 'Client' },
    permissions: ['read'],
    assignedProjects: ['prj_001']
  },
  {
    id: 'u_1',
    email: 'owner@echoai.com',
    name: 'Sarah Owner',
    organizations: [{ ...echoAiOrg, role: 'Organization Owner' }],
    currentOrganization: { ...echoAiOrg, role: 'Organization Owner' },
    permissions: ['all'],
    assignedProjects: ['prj_001']
  },
  {
    id: 'u_2',
    email: 'executive@echoai.com',
    name: 'Tom Executive',
    organizations: [{ ...echoAiOrg, role: 'Executive' }],
    currentOrganization: { ...echoAiOrg, role: 'Executive' },
    permissions: ['read:reports', 'read:health'],
    assignedProjects: ['prj_all']
  },
  {
    id: 'u_ceo',
    email: 'ceo@echoai.com',
    name: 'Sarah CEO',
    organizations: [{ ...echoAiOrg, role: 'CEO' }],
    currentOrganization: { ...echoAiOrg, role: 'CEO' },
    permissions: ['all'],
    assignedProjects: ['prj_all']
  },
  {
    id: 'u_3',
    email: 'pm@echoai.com',
    name: 'Jessica PM',
    organizations: [{ ...echoAiOrg, role: 'Project Manager' }],
    currentOrganization: { ...echoAiOrg, role: 'Project Manager' },
    permissions: ['read:projects', 'write:projects'],
    assignedProjects: ['prj_001']
  },
  {
    id: 'u_4',
    email: 'product@echoai.com',
    name: 'David Product',
    organizations: [{ ...echoAiOrg, role: 'Product Manager' }],
    currentOrganization: { ...echoAiOrg, role: 'Product Manager' },
    permissions: ['read:requirements', 'write:requirements', 'read:roadmap'],
    assignedProjects: ['prj_001']
  },
  {
    id: 'u_5',
    email: 'dev@echoai.com',
    name: 'Mike Dev',
    organizations: [{ ...echoAiOrg, role: 'Developer' }],
    currentOrganization: { ...echoAiOrg, role: 'Developer' },
    permissions: ['read:code', 'write:code', 'read:requirements'],
    assignedProjects: ['prj_001']
  },
  {
    id: 'u_6',
    email: 'qa@echoai.com',
    name: 'Lisa QA',
    organizations: [{ ...echoAiOrg, role: 'QA Engineer' }],
    currentOrganization: { ...echoAiOrg, role: 'QA Engineer' },
    permissions: ['read:requirements', 'write:tests'],
    assignedProjects: ['prj_001']
  },
  {
    id: 'u_7',
    email: 'client@echoai.com',
    name: 'Client Contact',
    organizations: [{ ...echoAiOrg, role: 'Client' }],
    currentOrganization: { ...echoAiOrg, role: 'Client' },
    permissions: ['read:deliverables'],
    assignedProjects: ['prj_001']
  },
  {
    id: 'u_8',
    email: 'ba@echoai.com',
    name: 'Sarah BA',
    organizations: [{ ...echoAiOrg, role: 'Business Analyst' }],
    currentOrganization: { ...echoAiOrg, role: 'Business Analyst' },
    permissions: ['read:requirements', 'write:requirements', 'read:meetings'],
    assignedProjects: ['prj_001']
  }
];

export const MOCK_PASSWORD = 'Password@123';
