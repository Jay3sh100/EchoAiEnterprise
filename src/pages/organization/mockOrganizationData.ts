// ── Organization Workspace Mock Data ──────────────────────────────────────────
// Centralized mock data for all Organization Owner pages.

export const MOCK_ORG_DATA = {
  organization: {
    id: 'org_001',
    slug: 'acme',
    name: 'Acme Technologies',
    logo: undefined,
    plan: 'Enterprise' as any,
    renewalDate: '2027-01-15',
    healthScore: 91,
    industry: 'Software',
    size: '100-500',
    employees: 62,
    activeUsers: 48,
  },

  projects: [
    { id: 'prj_001', code: 'PAY-001', name: 'Payment Gateway', client: 'Internal', pm: 'Sarah Connor', status: 'Active', health: 92, progress: 68, sprint: 'Sprint 4', members: 8, lastUpdated: '2h ago', methodology: 'Agile' },
    { id: 'prj_002', code: 'CRM-002', name: 'CRM Integration', client: 'Salesforce', pm: 'Diana Prince', status: 'Active', health: 85, progress: 45, sprint: 'Sprint 2', members: 5, lastUpdated: '5h ago', methodology: 'Scrum' },
    { id: 'prj_003', code: 'INV-003', name: 'Inventory System', client: 'Global Logistics', pm: 'Bruce Wayne', status: 'At Risk', health: 65, progress: 30, sprint: 'Sprint 8', members: 12, lastUpdated: '1d ago', methodology: 'Waterfall' },
    { id: 'prj_004', code: 'MOB-004', name: 'Mobile App v3', client: 'Consumer Dept', pm: 'Steve Rogers', status: 'Active', health: 96, progress: 85, sprint: 'Sprint 12', members: 14, lastUpdated: '3h ago', methodology: 'Agile' },
    { id: 'prj_005', code: 'SEC-005', name: 'Security Audit', client: 'Compliance', pm: 'Natasha Romanoff', status: 'Planning', health: 100, progress: 10, sprint: 'Sprint 1', members: 3, lastUpdated: '2d ago', methodology: 'Kanban' },
    { id: 'prj_006', code: 'HR-006', name: 'HR Portal', client: 'Internal', pm: 'Peter Parker', status: 'Completed', health: 100, progress: 100, sprint: 'Completed', members: 6, lastUpdated: '1w ago', methodology: 'Scrum' },
    { id: 'prj_007', code: 'AI-007', name: 'AI Platform', client: 'R&D', pm: 'Tony Stark', status: 'Active', health: 88, progress: 55, sprint: 'Sprint 5', members: 10, lastUpdated: '1h ago', methodology: 'Agile' },
    { id: 'prj_008', code: 'DATA-008', name: 'Data Warehouse', client: 'Analytics', pm: 'Bruce Banner', status: 'Delayed', health: 45, progress: 20, sprint: 'Sprint 3', members: 8, lastUpdated: '3d ago', methodology: 'Waterfall' },
    { id: 'prj_009', code: 'WEB-009', name: 'Website Redesign', client: 'Marketing', pm: 'Wanda Maximoff', status: 'Active', health: 95, progress: 75, sprint: 'Sprint 6', members: 5, lastUpdated: '4h ago', methodology: 'Kanban' },
    { id: 'prj_010', code: 'API-010', name: 'Public API v2', client: 'External', pm: 'Stephen Strange', status: 'Planning', health: 90, progress: 5, sprint: 'Sprint 1', members: 4, lastUpdated: '5d ago', methodology: 'Scrum' },
    { id: 'prj_011', code: 'B2B-011', name: 'B2B Portal', client: 'Enterprise', pm: 'Carol Danvers', status: 'Active', health: 82, progress: 40, sprint: 'Sprint 4', members: 7, lastUpdated: '6h ago', methodology: 'Agile' },
    { id: 'prj_012', code: 'MIG-012', name: 'Cloud Migration', client: 'DevOps', pm: 'Sam Wilson', status: 'At Risk', health: 55, progress: 60, sprint: 'Sprint 10', members: 15, lastUpdated: '2h ago', methodology: 'Scrum' },
    { id: 'prj_013', code: 'ANL-013', name: 'Analytics Dashboard', client: 'Internal', pm: 'TChalla', status: 'Completed', health: 100, progress: 100, sprint: 'Completed', members: 4, lastUpdated: '2w ago', methodology: 'Kanban' },
    { id: 'prj_014', code: 'SUP-014', name: 'Support System', client: 'Customer Success', pm: 'Scott Lang', status: 'Active', health: 98, progress: 90, sprint: 'Sprint 8', members: 6, lastUpdated: '1h ago', methodology: 'Agile' },
    { id: 'prj_015', code: 'QA-015', name: 'Automated Testing', client: 'Engineering', pm: 'Hope van Dyne', status: 'Planning', health: 100, progress: 0, sprint: 'Sprint 0', members: 3, lastUpdated: '1d ago', methodology: 'Scrum' },
  ],

  teamMembers: [
    { id: 'u_01', name: 'Marcus Webb', email: 'marcus@acme.com', department: 'Product', role: 'Business Analyst', projects: 3, status: 'Online', lastLogin: 'Just now', avatar: null },
    { id: 'u_02', name: 'Sarah Connor', email: 'sarah@acme.com', department: 'Engineering', role: 'Project Manager', projects: 2, status: 'Online', lastLogin: '5m ago', avatar: null },
    { id: 'u_03', name: 'Tony Stark', email: 'tony@acme.com', department: 'Engineering', role: 'Developer', projects: 4, status: 'Offline', lastLogin: '2h ago', avatar: null },
    { id: 'u_04', name: 'Diana Prince', email: 'diana@acme.com', department: 'Product', role: 'Project Manager', projects: 1, status: 'Online', lastLogin: '10m ago', avatar: null },
    { id: 'u_05', name: 'Bruce Wayne', email: 'bruce@acme.com', department: 'Operations', role: 'Executive', projects: 15, status: 'Away', lastLogin: '1h ago', avatar: null },
    { id: 'u_06', name: 'Natasha Romanoff', email: 'natasha@acme.com', department: 'Security', role: 'QA Engineer', projects: 2, status: 'Online', lastLogin: '1m ago', avatar: null },
    { id: 'u_07', name: 'Steve Rogers', email: 'steve@acme.com', department: 'Product', role: 'Product Manager', projects: 3, status: 'Online', lastLogin: '15m ago', avatar: null },
    { id: 'u_08', name: 'Clark Kent', email: 'clark@client.com', department: 'External', role: 'Client', projects: 1, status: 'Offline', lastLogin: '1d ago', avatar: null },
    { id: 'u_09', name: 'Barry Allen', email: 'barry@acme.com', department: 'Engineering', role: 'Developer', projects: 5, status: 'Online', lastLogin: 'Just now', avatar: null },
    { id: 'u_10', name: 'Arthur Curry', email: 'arthur@acme.com', department: 'Design', role: 'Designer', projects: 2, status: 'Away', lastLogin: '3h ago', avatar: null },
  ],

  workspaces: [
    { id: 'ws_01', name: 'Engineering', members: 32, projects: 8, owner: 'Tony Stark', status: 'Active' },
    { id: 'ws_02', name: 'Product', members: 12, projects: 5, owner: 'Steve Rogers', status: 'Active' },
    { id: 'ws_03', name: 'Technology', members: 45, projects: 12, owner: 'Bruce Wayne', status: 'Active' },
    { id: 'ws_04', name: 'Marketing', members: 8, projects: 2, owner: 'Wanda Maximoff', status: 'Active' },
    { id: 'ws_05', name: 'Operations', members: 15, projects: 4, owner: 'Natasha Romanoff', status: 'Active' },
  ],

  aiIntelligence: {
    meetingsProcessed: 1254,
    documentsGenerated: 3421,
    requirementsGenerated: 890,
    aiCost: 450.25,
    hoursSaved: 1205,
    recentActivity: [
      { id: 'ai_1', text: 'Generated PRD for Payment Gateway', time: '10m ago' },
      { id: 'ai_2', text: 'Transcribed Weekly Sync', time: '1h ago' },
      { id: 'ai_3', text: 'Identified Risk in CRM Integration', time: '2h ago' },
    ],
    providerUsage: {
      openai: 65,
      anthropic: 25,
      google: 10,
    }
  },

  integrations: [
    { id: 'int_01', name: 'Google Meet', type: 'Communication', status: 'Connected', lastSync: '10m ago' },
    { id: 'int_02', name: 'Microsoft Teams', type: 'Communication', status: 'Disconnected', lastSync: '-' },
    { id: 'int_03', name: 'Zoom', type: 'Communication', status: 'Connected', lastSync: '1h ago' },
    { id: 'int_04', name: 'Slack', type: 'Chat', status: 'Connected', lastSync: 'Just now' },
    { id: 'int_05', name: 'GitHub', type: 'Repository', status: 'Connected', lastSync: '5m ago' },
    { id: 'int_06', name: 'Azure DevOps', type: 'CI/CD', status: 'Disconnected', lastSync: '-' },
    { id: 'int_07', name: 'Jira', type: 'Project Management', status: 'Connected', lastSync: '1h ago' },
    { id: 'int_08', name: 'Notion', type: 'Documentation', status: 'Connected', lastSync: '2h ago' },
    { id: 'int_09', name: 'Confluence', type: 'Documentation', status: 'Disconnected', lastSync: '-' },
  ],

  billing: {
    currentPlan: 'Enterprise Tier',
    users: 62,
    maxUsers: 100,
    aiTokensUsed: 4250000,
    renewalDate: 'Jan 15, 2027',
    invoices: [
      { id: 'inv_101', date: 'Jan 15, 2026', amount: 12500.00, status: 'Paid' },
      { id: 'inv_100', date: 'Jan 15, 2025', amount: 12500.00, status: 'Paid' },
    ]
  }
};
