export const MOCK_QA_DATA = {
  user: {
    name: 'Lisa QA',
    role: 'QA Lead',
    project: 'Payment Gateway Platform',
    sprint: 'Sprint 14',
    aiStatus: 'AI Active & Monitoring'
  },
  
  summary: {
    assignTestCases: 45,
    executedToday: 12,
    passed: 10,
    failed: 2,
    blocked: 1,
    openBugs: 8,
    criticalBugs: 2,
    regressionCoverage: 85,
    requirementCoverage: 92,
    releaseReadiness: 78
  },

  testingQueue: [
    { id: 'US-88', req: 'REQ-101', priority: 'High', developer: 'Mike Dev', status: 'Ready for Testing', criteria: '1. Valid refunds work 2. Insufficient funds fail', progress: 0 },
    { id: 'US-89', req: 'REQ-101', priority: 'Critical', developer: 'Mike Dev', status: 'In Progress', criteria: 'Idempotency keys prevent duplicate refunds', progress: 50 },
    { id: 'US-92', req: 'REQ-208', priority: 'Medium', developer: 'Alex Dev', status: 'Blocked', criteria: 'Upgrade Stripe API to 2024-04-10', progress: 0 }
  ],

  bugCenter: {
    summary: { critical: 2, high: 4, medium: 2, low: 0, resolved: 14, reopened: 1 },
    bugs: [
      { id: 'BUG-42', title: 'Authentication token expires early', severity: 'Critical', priority: 'High', sprint: 'Sprint 14', req: 'REQ-050', developer: 'Sarah Dev', status: 'Open' },
      { id: 'BUG-45', title: 'Refund validation fails on edge case', severity: 'High', priority: 'Medium', sprint: 'Sprint 14', req: 'REQ-101', developer: 'Mike Dev', status: 'Open' }
    ]
  },

  aiRecommendations: [
    { id: 1, text: 'Requirement REQ-101 changed. Regenerate affected test cases.', impact: 'High', action: 'Regenerate' },
    { id: 2, text: 'Payment API modified in commit a1b2c3d. Retest Checkout Flow.', impact: 'Critical', action: 'Run Regression' },
    { id: 3, text: 'Release confidence decreased to 78%. Complete UAT before deployment.', impact: 'Medium', action: 'View UAT' }
  ],

  regression: {
    total: 120, passed: 95, failed: 5, pending: 15, blocked: 5, coverage: 85,
    matrix: [
      { feature: 'User Auth', coverage: 100, status: 'Passed', owner: 'Lisa QA' },
      { feature: 'Checkout Flow', coverage: 80, status: 'Pending', owner: 'John QA' },
      { feature: 'Refunds', coverage: 60, status: 'Failed', owner: 'Lisa QA' }
    ]
  },

  releaseReadiness: {
    testingComplete: 82, bugCount: 8, criticalBugs: 2, reqCoverage: 92, decCoverage: 100,
    regCoverage: 85, uatStatus: 'In Review', deploymentConfidence: 78, aiStatus: 'Needs Review'
  },
  
  uat: {
    pending: 2, approved: 5, rejected: 0, inReview: 1, waitingClient: 1,
    feedback: [
      { id: 1, comment: 'Checkout button color looks slightly off on mobile.', status: 'In Review', author: 'Client' }
    ]
  },

  aiInsights: [
    { id: 1, title: 'High Bug Density Detected', confidence: 92, evidence: '5 bugs logged against Refund API in last 2 days.', module: 'Payment API', action: 'Suggest Code Review' },
    { id: 2, title: 'Untested Feature Risk', confidence: 88, evidence: 'Stripe Webhook handler updated but no tests executed.', module: 'Webhooks', action: 'Generate Tests' }
  ],

  recentActivity: [
    { type: 'Meeting', text: 'Backend Sync: Discussed Auth Middleware', date: '2 hours ago' },
    { type: 'Requirement', text: 'REQ-101 Acceptance Criteria updated', date: 'Yesterday' }
  ]
};
