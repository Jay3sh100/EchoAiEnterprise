// ── Local Mock Data for Organization Owner Dashboard ───────────────────────────
// This provides localized mock data explicitly for the Organization Owner Dashboard 
// layout without polluting the clean global API layer.

export const MOCK_OWNER_DATA = {
  organization: {
    name: 'Acme Technologies',
    logo: undefined,
    plan: 'Enterprise' as any,
    renewalDate: '2027-01-15',
    healthScore: 89,
    industry: 'Software',
    size: '100-500',
  },
  
  overviewStats: {
    totalProjects: 15,
    activeProjects: 9,
    completedProjects: 4,
    archivedProjects: 2,
    totalEmployees: 62,
    activeUsersToday: 48,
    pendingInvitations: 3,
  },

  projects: [
    { id: 'prj_001', name: 'Payment Gateway', client: 'Internal', pm: 'Sarah Connor', status: 'Active', health: 92, progress: 68, teamSize: 8, lastUpdated: '2h ago' },
    { id: 'prj_002', name: 'CRM Integration', client: 'Salesforce', pm: 'Diana Prince', status: 'Active', health: 85, progress: 45, teamSize: 5, lastUpdated: '5h ago' },
    { id: 'prj_003', name: 'Inventory System', client: 'Global Logistics', pm: 'Bruce Wayne', status: 'At Risk', health: 65, progress: 30, teamSize: 12, lastUpdated: '1d ago' },
    { id: 'prj_004', name: 'Mobile App v3', client: 'Consumer Dept', pm: 'Steve Rogers', status: 'Active', health: 96, progress: 85, teamSize: 14, lastUpdated: '3h ago' },
    { id: 'prj_005', name: 'Security Audit', client: 'Compliance', pm: 'Natasha Romanoff', status: 'Planning', health: 100, progress: 10, teamSize: 3, lastUpdated: '2d ago' },
  ],

  recentActivity: [
    { id: 'act_1', user: 'Marcus Webb (BA)', action: 'created BRD for CRM Integration', type: 'document', time: '1h ago', icon: 'FileText', color: '#0ea5e9' },
    { id: 'act_2', user: 'Tony Stark (Dev)', action: 'completed Sprint 4 in Payment Gateway', type: 'sprint', time: '3h ago', icon: 'CheckCircle', color: '#10b981' },
    { id: 'act_3', user: 'System Agent', action: 'detected API Risk in Inventory System', type: 'risk', time: '5h ago', icon: 'ShieldAlert', color: '#ef4444' },
    { id: 'act_4', user: 'AI Assistant', action: 'generated PRD for Mobile App v3', type: 'ai', time: '1d ago', icon: 'Sparkles', color: '#8b5cf6' },
    { id: 'act_5', user: 'Sarah Connor (PM)', action: 'invited 2 new users', type: 'user', time: '1d ago', icon: 'UserPlus', color: '#f59e0b' },
  ],

  teamOverview: [
    { role: 'Business Analysts', total: 3, online: 2, assignedProjects: 5 },
    { role: 'Product Managers', total: 2, online: 2, assignedProjects: 4 },
    { role: 'Project Managers', total: 4, online: 3, assignedProjects: 8 },
    { role: 'Developers', total: 24, online: 19, assignedProjects: 12 },
    { role: 'QA Engineers', total: 12, online: 10, assignedProjects: 10 },
    { role: 'Executives', total: 5, online: 3, assignedProjects: 15 },
    { role: 'Clients', total: 12, online: 4, assignedProjects: 8 },
  ],

  aiUsage: {
    documentsGenerated: 142,
    meetingsProcessed: 87,
    requirementsGenerated: 315,
    tokensUsed: 4250000,
    estimatedCost: 127.50,
    savedHours: 412,
  },

  pendingActions: [
    { id: 'pa_1', title: 'Pending Invitations', description: '3 users awaiting approval', type: 'user' },
    { id: 'pa_2', title: 'Projects Without PM', description: 'Inventory System needs a PM', type: 'project' },
    { id: 'pa_3', title: 'Security Recommendations', description: 'Enable 2FA for 12 users', type: 'security' },
  ],

  announcements: [
    { id: 'an_1', title: 'EchoAI v2.4 Released', date: 'Today', type: 'Release Notes' },
    { id: 'an_2', title: 'Scheduled Maintenance', date: 'Tomorrow, 2:00 AM UTC', type: 'System Update' },
  ],

  rightPanel: {
    upcomingMeetings: [
      { id: 'mtg_1', title: 'Weekly Executive Sync', time: '10:00 AM', attendees: 5 },
      { id: 'mtg_2', title: 'CRM Demo', time: '2:30 PM', attendees: 8 },
    ],
    deadlines: [
      { id: 'dl_1', title: 'Payment Gateway Phase 1', due: 'Today' },
      { id: 'dl_2', title: 'Q3 Security Audit', due: 'Tomorrow' },
    ],
    notifications: [
      { id: 'not_1', text: 'Bruce Wayne commented on Inventory System risk.', time: '10m ago' },
      { id: 'not_2', text: 'Stripe integration keys updated.', time: '1h ago' },
    ],
  },
};
