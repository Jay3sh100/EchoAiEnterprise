// Mock Data for Product Manager Dashboard

export const MOCK_PM_DATA = {
  user: {
    name: 'Sarah Product',
    organization: 'EchoAI Enterprise',
    currentProduct: 'EchoAI Platform',
    currentSprint: 'Sprint 12',
    releaseVersion: 'v2.4',
    daysUntilRelease: 14,
  },
  
  overview: {
    healthScore: 88,
    deliveryConfidence: 91,
    roadmapProgress: 65,
    featuresCompleted: 42,
    featuresInProgress: 18,
    upcomingReleases: 3,
    csat: 4.8,
    aiConfidence: 94
  },

  roadmap: [
    { id: 'RM-1', feature: 'AI Meeting Summaries', priority: 'High', owner: 'Alex', progress: 100, target: 'Q3', status: 'Released' },
    { id: 'RM-2', feature: 'Jira Integration v2', priority: 'Medium', owner: 'Sarah', progress: 60, target: 'Q3', status: 'In Progress', deps: 1 },
    { id: 'RM-3', feature: 'Automated BRD Generation', priority: 'High', owner: 'David', progress: 30, target: 'Q4', status: 'Planned', deps: 2 },
    { id: 'RM-4', feature: 'Custom Analytics Dashboards', priority: 'Low', owner: 'Mike', progress: 0, target: 'Q4', status: 'Backlog', deps: 0 }
  ],

  features: {
    ideas: [
      { id: 'FT-101', name: 'Slack Bot Commands', priority: 'Medium', value: 8, effort: 5, owner: 'Alex', aiSummary: 'High requested feature from 12 enterprise clients.' },
      { id: 'FT-102', name: 'Dark Mode Themes', priority: 'Low', value: 4, effort: 3, owner: 'Sarah', aiSummary: 'Common usability request.' }
    ],
    planned: [
      { id: 'FT-90', name: 'Role-based Access Control', priority: 'High', value: 9, effort: 8, owner: 'David', release: 'v2.5', aiSummary: 'Critical blocker for enterprise adoption.' }
    ],
    inDevelopment: [
      { id: 'FT-85', name: 'Jira Two-Way Sync', priority: 'High', value: 9, effort: 7, owner: 'Sarah', release: 'v2.4', progress: 65, aiSummary: 'On track, resolving minor API rate limit issue.' },
      { id: 'FT-88', name: 'Export to PDF', priority: 'Medium', value: 6, effort: 3, owner: 'Mike', release: 'v2.4', progress: 90, aiSummary: 'Testing phase.' }
    ],
    testing: [
      { id: 'FT-70', name: 'Single Sign-On (SAML)', priority: 'High', value: 10, effort: 6, owner: 'David', release: 'v2.4', progress: 100, aiSummary: 'Awaiting final security audit.' }
    ]
  },

  intelligence: {
    reqCreated: 148,
    reqChanged: 12,
    reqPending: 5,
    stabilityScore: 92,
    completenessScore: 85,
    traceabilityScore: 96,
    risks: 3,
    improvements: [
      { id: 1, text: 'Feature FT-85 missing acceptance criteria for error states.', confidence: 95 },
      { id: 2, text: 'Conflicting requirements detected between RBAC and SSO modules.', confidence: 88 }
    ]
  },

  sprint: {
    goal: 'Complete SSO and Jira Sync core functionality for v2.4 Release',
    velocity: 42,
    storyPoints: { total: 45, completed: 32 },
    completion: 71,
    blocked: 2,
    aiRecs: 'Velocity is trending 5% above average. High confidence in meeting sprint goal. Recommend deferring FT-101 to next sprint to ensure QA buffer.'
  },

  release: {
    version: 'v2.4',
    health: 'Good',
    confidence: 91,
    pendingFeatures: 3,
    pendingTesting: 12,
    pendingApprovals: 2,
    knownRisks: 1,
    readinessScore: 85,
    aiGoNoGo: 'GO - with condition (Complete Security Audit for SSO)'
  },

  customerVoice: {
    topRequests: [
      { id: 1, feature: 'Microsoft Teams Integration', votes: 142, trend: '+12%', sentiment: 'Neutral' },
      { id: 2, feature: 'Custom Document Templates', votes: 89, trend: '+5%', sentiment: 'Positive' },
      { id: 3, feature: 'Advanced Audit Logs', votes: 67, trend: '-2%', sentiment: 'Negative' }
    ],
    aiClustered: '14 recent feedback tickets cluster around "Missing Teams Integration". High priority to address next quarter.'
  },

  decisions: {
    recent: [
      { id: 'DEC-42', title: 'Adopt GraphQL for Analytics API', status: 'Approved', impact: 'High', date: '2 days ago' },
      { id: 'DEC-43', title: 'Delay Mobile App to Q1 2027', status: 'Approved', impact: 'Medium', date: '4 days ago' }
    ],
    pending: [
      { id: 'DEC-44', title: 'Select Payment Gateway Provider', impact: 'High', owner: 'Sarah Product' }
    ],
    aiSummary: 'Recent decision to adopt GraphQL accelerates Feature FT-90 delivery by estimated 2 weeks.'
  },

  productInsights: [
    { type: 'Usage', insight: 'AI Meeting Summaries feature adoption grew 45% WoW.', impact: 'High', confidence: 98, roi: '+$120k ARR retention' },
    { type: 'Risk', insight: 'Roadmap drift detected on Q3 deliverables due to critical bug fixes.', impact: 'Medium', confidence: 85, roi: '-$10k Opportunity Cost' },
    { type: 'Scope', insight: 'Sprint 12 scope increased by 15% mid-sprint. Delivery confidence remains stable.', impact: 'Low', confidence: 92, roi: 'Neutral' }
  ],

  recentMeetings: [
    { id: 1, title: 'Sprint 12 Refinement', type: 'Scrum', date: 'Today, 10:00 AM', actionItems: 4 },
    { id: 2, title: 'Q4 Roadmap Planning', type: 'Workshop', date: 'Tomorrow, 2:00 PM', actionItems: 0 }
  ],

  documents: [
    { id: 1, title: 'v2.4 Release PRD', type: 'PRD', status: 'Approved', date: '2 days ago' },
    { id: 2, title: 'Jira Sync FRD', type: 'FRD', status: 'Under Review', date: 'Yesterday' }
  ],

  healthSnapshot: {
    timeline: 90,
    budget: 95,
    scope: 82,
    resources: 88,
    quality: 94
  },

  riskSummary: [
    { id: 'RSK-1', title: 'SSO Security Audit Delay', severity: 'Critical', status: 'In Progress', mitigation: 'Escalated to external sec-ops team.' },
    { id: 'RSK-2', title: 'API Rate Limits (Jira)', severity: 'Medium', status: 'Mitigated', mitigation: 'Implemented exponential backoff.' }
  ],

  activity: [
    { time: '10 mins ago', action: 'Requirement PRD-12 updated by AI Copilot' },
    { time: '1 hour ago', action: 'Feature FT-85 moved to Testing' },
    { time: '3 hours ago', action: 'Client feedback logged for Teams Integration' },
    { time: 'Yesterday', action: 'Decision DEC-42 approved by Tech Lead' }
  ],

  notifications: [
    { type: 'warning', text: 'Approval needed for PRD-12 Release Scope', time: '10m ago' },
    { type: 'info', text: 'Sprint 12 is 71% complete', time: '1h ago' },
    { type: 'error', text: 'High Priority Risk: SSO Audit delayed', time: '2h ago' }
  ],

  rightSidebar: {
    pinnedFeatures: ['FT-85: Jira Two-Way Sync', 'FT-70: Single Sign-On (SAML)'],
    aiRecs: [
      'Approve PRD-12 to unblock Dev team.',
      'Review FT-101 (Slack Bot) due to rising customer requests.'
    ],
    todayTasks: [
      'Review Sprint 12 Burndown',
      'Finalize Q4 Roadmap Draft',
      'Client call with Enterprise Co.'
    ]
  }
};
