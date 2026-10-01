export const MOCK_ADMIN_DATA = {
  header: {
    status: 'All Systems Operational',
    revenueToday: '$14,250',
    totalOrgs: 1245,
    activeUsers: '84.2k'
  },
  
  kpis: {
    totalOrgs: 1245,
    activeOrgs: 1120,
    trialOrgs: 85,
    paidOrgs: 1035,
    enterpriseCustomers: 42,
    mrr: '$845,000',
    arr: '$10.14M',
    totalUsers: '145.2k',
    dau: '84.2k',
    wau: '112.5k',
    mau: '135.8k',
    aiRequestsToday: '2.4M',
    aiTokensUsed: '4.8B',
    apiCalls: '14.2M',
    avgResponseTime: '124ms',
    uptime: '99.99%',
    openTickets: 124,
    resolvedTickets: 45
  },

  organizations: [
    { id: 'ORG-01', logo: 'A', name: 'Acme Corp', owner: 'Sarah Owner', plan: 'Enterprise', projects: 42, users: 156, aiUsage: '8.4M', storage: '412GB', status: 'Active', created: 'Jan 15, 2026', renewal: 'Jan 15, 2027', health: 'Excellent' },
    { id: 'ORG-02', logo: 'G', name: 'Global Tech', owner: 'Mike Global', plan: 'Growth', projects: 12, users: 45, aiUsage: '2.1M', storage: '85GB', status: 'Active', created: 'Mar 12, 2026', renewal: 'Mar 12, 2027', health: 'Healthy' },
    { id: 'ORG-03', logo: 'N', name: 'Nexus Innovations', owner: 'Lisa Tech', plan: 'Business', projects: 8, users: 24, aiUsage: '1.2M', storage: '45GB', status: 'Suspended', created: 'Jun 05, 2026', renewal: 'Jun 05, 2027', health: 'Critical' },
    { id: 'ORG-04', logo: 'S', name: 'Stark Industries', owner: 'Tony Stark', plan: 'Enterprise', projects: 156, users: 489, aiUsage: '45.2M', storage: '2.1TB', status: 'Active', created: 'Sep 01, 2025', renewal: 'Sep 01, 2026', health: 'Healthy' },
  ],

  revenueData: {
    monthly: [420000, 480000, 510000, 590000, 680000, 750000, 845000],
    growth: '+12.4%',
    customers: '+45'
  },

  platformHealth: [
    { name: 'API Gateway', status: 'Healthy', latency: '45ms', uptime: '99.99%', errors: '0.01%' },
    { name: 'Database (Primary)', status: 'Healthy', latency: '12ms', uptime: '100%', errors: '0%' },
    { name: 'Storage Cluster', status: 'Healthy', latency: '85ms', uptime: '99.95%', errors: '0.05%' },
    { name: 'Authentication', status: 'Healthy', latency: '65ms', uptime: '99.99%', errors: '0.02%' },
    { name: 'Message Queue', status: 'Warning', latency: '145ms', uptime: '99.90%', errors: '0.15%' },
    { name: 'Webhook Deliveries', status: 'Healthy', latency: '110ms', uptime: '99.99%', errors: '0.05%' },
    { name: 'Background Workers', status: 'Healthy', latency: 'N/A', uptime: '100%', errors: '0%' },
    { name: 'Redis Cache', status: 'Critical', latency: '450ms', uptime: '98.50%', errors: '2.4%' }
  ],

  aiPlatform: [
    { provider: 'Google Gemini', status: 'Healthy', requests: '1.2M', latency: '850ms', cost: '$4,200', failures: '0.1%' },
    { provider: 'Anthropic Claude', status: 'Warning', requests: '850k', latency: '1.2s', cost: '$3,800', failures: '1.2%' },
    { provider: 'OpenAI GPT-4', status: 'Healthy', requests: '450k', latency: '950ms', cost: '$5,100', failures: '0.05%' },
    { provider: 'Deepgram Whisper', status: 'Healthy', requests: '12k hrs', latency: '2.4s', cost: '$1,200', failures: '0.2%' }
  ],

  subscriptions: {
    trial: 85,
    starter: 450,
    growth: 320,
    business: 220,
    enterprise: 42,
    expired: 12,
    cancelled: 8
  },

  customerSuccess: [
    { org: 'Nexus Innovations', issue: 'Failed Payment', severity: 'High' },
    { org: 'Delta Logistics', issue: 'Inactive for 14 days', severity: 'Medium' },
    { org: 'Acme Corp', issue: 'Approaching Storage Limit', severity: 'Low' },
    { org: 'Stark Industries', issue: 'High Support Escalations', severity: 'High' }
  ],

  supportTickets: [
    { id: 'TKT-1042', org: 'Stark Industries', priority: 'High', assigned: 'Alex S.', status: 'Open', category: 'Platform Outage', created: '2 hrs ago' },
    { id: 'TKT-1041', org: 'Acme Corp', priority: 'Medium', assigned: 'Maria G.', status: 'In Progress', category: 'Billing', created: '5 hrs ago' },
    { id: 'TKT-1040', org: 'Global Tech', priority: 'Low', assigned: 'Unassigned', status: 'Open', category: 'Feature Request', created: '1 day ago' }
  ],

  featureFlags: [
    { feature: 'AI Agents v2', enabled: true, beta: true, rollout: '45%', status: 'Rolling Out' },
    { feature: 'Workflow Automation', enabled: true, beta: false, rollout: '100%', status: 'GA' },
    { feature: 'Risk Intelligence', enabled: false, beta: true, rollout: '5%', status: 'Internal Testing' },
    { feature: 'Live Transcription', enabled: true, beta: false, rollout: '100%', status: 'GA' }
  ],

  securityEvents: {
    failedLogins: 1450,
    blockedUsers: 12,
    apiAbuse: 4,
    rateLimits: 8520,
    recentEvents: [
      { event: 'Multiple Failed Logins', org: 'Global Tech', time: '10 mins ago', severity: 'Medium' },
      { event: 'API Rate Limit Exceeded', org: 'Acme Corp', time: '1 hour ago', severity: 'Low' },
      { event: 'Suspicious IP Blocked', org: 'Unknown', time: '2 hours ago', severity: 'High' }
    ]
  },

  recentActivities: [
    { type: 'Subscription Purchased', detail: 'Acme Corp upgraded to Enterprise', time: '15 mins ago' },
    { type: 'Organization Created', detail: 'New Org: Omega Systems', time: '45 mins ago' },
    { type: 'Support Ticket Created', detail: 'TKT-1042 opened by Stark Industries', time: '2 hrs ago' },
    { type: 'AI Provider Failed', detail: 'Redis Cache latency spike detected', time: '3 hrs ago' },
    { type: 'Feature Enabled', detail: 'AI Agents v2 rollout increased to 45%', time: '5 hrs ago' }
  ]
};
