export const MOCK_SUPER_ADMIN_DATA = {
  user: {
    name: 'Super Admin',
    role: 'Super Admin',
    company: 'EchoAI Root',
    avatar: 'SA'
  },
  
  platformStats: {
    totalOrganizations: 142,
    activeOrganizations: 128,
    totalRevenue: '$2.4M',
    mrr: '$205K',
    activeUsers: 8450,
    globalAiTokensUsed: '4.2 Billion',
    growthRate: '+15%'
  },

  organizations: [
    { id: 'org_1', name: 'Acme Corp', plan: 'Enterprise', users: 1200, status: 'Active', mrr: '$15,000', joinDate: 'Jan 2023' },
    { id: 'org_2', name: 'TechFlow', plan: 'Pro', users: 450, status: 'Active', mrr: '$4,500', joinDate: 'Mar 2023' },
    { id: 'org_3', name: 'Global Industries', plan: 'Enterprise', users: 3200, status: 'Active', mrr: '$42,000', joinDate: 'Nov 2022' },
    { id: 'org_4', name: 'Stark Labs', plan: 'Starter', users: 50, status: 'At Risk', mrr: '$500', joinDate: 'Aug 2023' },
    { id: 'org_5', name: 'Wayne Enterprises', plan: 'Enterprise', users: 5000, status: 'Active', mrr: '$65,000', joinDate: 'Feb 2022' },
  ],

  systemHealth: {
    overall: 'Operational',
    uptime: '99.99%',
    services: [
      { name: 'Core API', status: 'Operational', latency: '45ms' },
      { name: 'Database Clusters', status: 'Operational', latency: '12ms' },
      { name: 'OpenAI Gateway', status: 'Degraded', latency: '450ms' },
      { name: 'Anthropic Gateway', status: 'Operational', latency: '120ms' },
      { name: 'WebSockets', status: 'Operational', latency: '25ms' },
    ]
  },

  recentAlerts: [
    { id: 1, type: 'warning', message: 'High latency detected on OpenAI API gateway.', time: '10 mins ago' },
    { id: 2, type: 'success', message: 'Database backup completed successfully (US-East).', time: '1 hour ago' },
    { id: 3, type: 'info', message: 'New Enterprise organization registered: Globex Corp.', time: '3 hours ago' },
  ]
};
