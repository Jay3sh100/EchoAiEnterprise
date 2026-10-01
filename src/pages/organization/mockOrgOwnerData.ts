export const MOCK_ORG_OWNER_DATA = {
  orgName: 'Acme Corporation',
  date: new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }),
  healthScore: 91,
  welcomeSummary: "Your organization is operating at 91% health. Three projects require attention. One release is scheduled this week.",
  
  kpis: {
    health: '91%',
    activeProjects: 14,
    employees: 124,
    departments: 6,
    openRisks: 8,
    meetingsThisWeek: 42,
    documentsGenerated: 156,
    aiUsageToday: '12.4k calls',
    storageUsed: '412 GB',
    subscriptionplan: 'Enterprise' as any,
    upcomingRenewals: 2,
    deliveryConfidence: 'High'
  },
  
  healthOverview: [
    { metric: 'Overall Health', status: 'Excellent', score: 91 },
    { metric: 'Project Health', status: 'Warning', score: 76 },
    { metric: 'Requirement Stability', status: 'Healthy', score: 88 },
    { metric: 'Decision Velocity', status: 'Excellent', score: 94 },
    { metric: 'Delivery Confidence', status: 'Healthy', score: 85 },
    { metric: 'Documentation Coverage', status: 'Excellent', score: 98 },
    { metric: 'Risk Exposure', status: 'Warning', score: 65 },
    { metric: 'Meeting Productivity', status: 'Healthy', score: 82 },
    { metric: 'AI Adoption Score', status: 'Excellent', score: 95 }
  ],
  
  projectsTable: [
    { id: 'PRJ-101', name: 'Global Payment Gateway', pm: 'Jessica Miller', health: 'Healthy', sprint: 'Sprint 14', progress: 78, confidence: 'High', risks: 2, decisions: 1, teamSize: 8, releaseDate: 'Oct 24, 2026' },
    { id: 'PRJ-102', name: 'Mobile App Redesign', pm: 'David Chen', health: 'Warning', sprint: 'Sprint 5', progress: 42, confidence: 'Medium', risks: 5, decisions: 3, teamSize: 12, releaseDate: 'Dec 15, 2026' },
    { id: 'PRJ-103', name: 'Cloud Migration', pm: 'Sarah Johnson', health: 'Excellent', sprint: 'Sprint 22', progress: 95, confidence: 'Very High', risks: 0, decisions: 0, teamSize: 15, releaseDate: 'Oct 10, 2026' },
    { id: 'PRJ-104', name: 'AI Analytics Engine', pm: 'Michael Chang', health: 'Critical', sprint: 'Sprint 3', progress: 15, confidence: 'Low', risks: 8, decisions: 5, teamSize: 6, releaseDate: 'Feb 28, 2027' }
  ],
  
  teamOverview: [
    { role: 'Business Analysts', total: 12, available: 2, busy: 9, leave: 1, capacity: '85%' },
    { role: 'Project Managers', total: 8, available: 1, busy: 7, leave: 0, capacity: '90%' },
    { role: 'Product Managers', total: 10, available: 2, busy: 7, leave: 1, capacity: '80%' },
    { role: 'Developers', total: 45, available: 5, busy: 38, leave: 2, capacity: '92%' },
    { role: 'QA Engineers', total: 18, available: 4, busy: 12, leave: 2, capacity: '75%' },
    { role: 'Designers', total: 15, available: 3, busy: 11, leave: 1, capacity: '82%' },
    { role: 'Executives', total: 6, available: 6, busy: 0, leave: 0, capacity: 'N/A' },
    { role: 'Clients', total: 10, available: 10, busy: 0, leave: 0, capacity: 'N/A' }
  ],
  
  aiIntelligence: {
    summary: 'The organization is highly productive, driven by aggressive AI adoption across all departments. Delivery velocity has increased 18% quarter-over-quarter.',
    attention: ['Mobile App Redesign (Scope Creep)', 'AI Analytics Engine (Resource Bottleneck)'],
    risks: ['AWS Server capacity reaching limits for Staging environments.', 'Potential delay in Cloud Migration due to compliance review.'],
    resources: ['Reallocate 2 Devs from Cloud Migration to AI Analytics Engine.', 'QA bandwidth opening up next week; prep UAT tasks.'],
    achievements: ['Successfully launched new User Portal.', 'Achieved 95% AI documentation coverage across all active projects.'],
    deadlines: ['Global Payment Gateway UAT Sign-off (Oct 18)', 'Cloud Migration Final Cutover (Oct 10)'],
    actions: ['Approve budget extension for Mobile App Redesign.', 'Review Q4 hiring plan for QA Engineers.']
  },
  
  recentActivity: [
    { type: 'Release', title: 'User Portal v2.0 Published', user: 'Sarah Owner', time: '2 hours ago' },
    { type: 'Approval', title: 'BRD Approved for Mobile App', user: 'Client Sponsor', time: '5 hours ago' },
    { type: 'Risk', title: 'Critical Risk Detected: API Rate Limits', user: 'AI Project Copilot', time: 'Yesterday' },
    { type: 'Sprint', title: 'Sprint 14 Started (Global Payment)', user: 'Jessica Miller', time: 'Yesterday' },
    { type: 'Document', title: 'AI Generated Architecture Doc', user: 'System', time: '2 days ago' }
  ],
  
  upcomingEvents: [
    { title: 'Executive Sync', type: 'Meeting', time: 'Today, 10:00 AM' },
    { title: 'Sprint Planning', type: 'Sprint', time: 'Today, 2:00 PM' },
    { title: 'Client Review (Nexus)', type: 'Meeting', time: 'Tomorrow, 1:00 PM' },
    { title: 'Cloud Migration Cutover', type: 'Deadline', time: 'Oct 10, 2026' }
  ],
  
  recentDocuments: [
    { name: 'Payment Gateway BRD', type: 'BRD', by: 'System AI', date: 'Oct 05, 2026', project: 'Global Payment Gateway' },
    { name: 'Mobile App Wireframe Specs', type: 'PRD', by: 'David Chen', date: 'Oct 04, 2026', project: 'Mobile App Redesign' },
    { name: 'Q3 Executive Summary', type: 'Report', by: 'System AI', date: 'Oct 01, 2026', project: 'Org-wide' },
    { name: 'Sprint 22 Retrospective', type: 'Meeting Minutes', by: 'Sarah Johnson', date: 'Sep 30, 2026', project: 'Cloud Migration' }
  ],
  
  analytics: {
    projectsByStatus: { active: 14, completed: 42, onHold: 3, planning: 5 },
    aiTrend: [65, 72, 85, 91, 105, 120, 156],
    meetingTrend: [45, 42, 38, 35, 40, 42, 42],
    riskTrend: [12, 10, 8, 14, 11, 9, 8]
  },
  
  subscription: {
    plan: 'Enterprise' as any,
    seatsUsed: 124,
    seatsTotal: 150,
    aiCreditsUsed: '845k',
    aiCreditsTotal: '1M',
    storageUsed: 412,
    storageTotal: 1000,
    renewal: 'Dec 01, 2026',
    billing: '$12,450 / month'
  },
  
  notifications: [
    { type: 'Project', text: 'AI Analytics Engine dropped to Critical health.' },
    { type: 'Approval', text: 'Invoice #4402 requires your approval.' },
    { type: 'System', text: 'Storage usage exceeded 40% of quota.' },
    { type: 'Risk', text: '3 new risks detected across your portfolio.' }
  ],
  
  recentProjects: [
    { name: 'Global Payment Gateway', status: 'Active', progress: 78, members: 8, health: 'Healthy' },
    { name: 'Mobile App Redesign', status: 'Active', progress: 42, members: 12, health: 'Warning' },
    { name: 'Cloud Migration', status: 'Closing', progress: 95, members: 15, health: 'Excellent' }
  ],
  
  recentMembers: [
    { name: 'Alex Thompson', role: 'Developer', dept: 'Engineering', projects: 2, lastActive: '5 mins ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
    { name: 'Maria Garcia', role: 'QA Engineer', dept: 'Quality', projects: 3, lastActive: '12 mins ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria' },
    { name: 'James Wilson', role: 'Business Analyst', dept: 'Product', projects: 1, lastActive: '1 hour ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James' }
  ],
  
  insightsPanel: {
    recommendations: [
      'Delivery confidence has increased by 12% this month.',
      'QA capacity will become available next week.',
      'Payment Gateway project requires executive approval.'
    ],
    criticalRisks: [
      'AI Analytics Engine timeline is severely at risk.',
      'Mobile App Redesign scope creeping past budget.'
    ],
    upcomingReleases: [
      'Cloud Migration - Oct 10',
      'Global Payment Gateway - Oct 24'
    ]
  }
};
