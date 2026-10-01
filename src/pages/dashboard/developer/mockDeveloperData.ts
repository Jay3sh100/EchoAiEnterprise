export const MOCK_DEV_DATA = {
  user: {
    name: 'Mike Dev',
    role: 'Developer',
    project: 'Payment Gateway Platform',
    sprint: 'Sprint 14',
    duration: 'Oct 1 - Oct 14',
    aiStatus: 'Online & Syncing'
  },
  
  kpis: {
    tasks: { total: 24, completed: 12, inProgress: 8, pending: 4 },
    sprintProgress: { sprint: 'Sprint 14', completion: 65, velocity: 45, remainingDays: 5 },
    blockers: { critical: 2, blockedTasks: 3, dependencies: 4 },
    quality: { coverage: 88, openBugs: 5, technicalDebt: 'Medium' },
    reqChanges: 2,
    aiProductivity: { usage: 85, timeSaved: '12 hrs', accepted: 34 }
  },

  sprintBoard: {
    columns: ['Backlog', 'To Do', 'In Progress', 'Code Review', 'Testing', 'Done'],
    tasks: [
      { id: 'PAY-204', title: 'Implement Refund API', req: 'REQ-101', priority: 'High', points: 5, date: 'Oct 2', due: 'Oct 10', status: 'In Progress' },
      { id: 'PAY-205', title: 'Payment Validation Logic', req: 'REQ-102', priority: 'High', points: 8, date: 'Oct 3', due: 'Oct 8', status: 'Code Review' },
      { id: 'PAY-206', title: 'Database Optimization', req: 'REQ-105', priority: 'Medium', points: 3, date: 'Oct 1', due: 'Oct 14', status: 'To Do' },
      { id: 'PAY-210', title: 'Stripe Webhooks', req: 'REQ-101', priority: 'Critical', points: 5, date: 'Oct 1', due: 'Oct 5', status: 'Done' }
    ]
  },

  todayFocus: [
    { id: 1, title: 'Complete Payment API integration', reason: 'Release deadline approaching', dependency: 'Backend approval pending', impact: 'High' },
    { id: 2, title: 'Fix authentication bug (BUG-42)', reason: 'High priority defect', impact: 'Blocking QA testing', dependency: 'None' }
  ],

  recentReqChanges: [
    { id: 'REQ-204', title: 'Payment Flow Updated', author: 'Sarah BA', summary: 'Refund validation added for edge cases.', impact: 'Update API response model in PAY-204.', relatedStory: 'US-88', task: 'PAY-204' },
    { id: 'REQ-208', title: 'Stripe API Version', author: 'David Product', summary: 'Upgrade to 2024-04-10 Stripe API.', impact: 'Requires checking deprecated fields.', relatedStory: 'US-92', task: 'PAY-210' }
  ],

  technicalDiscussions: [
    { id: 1, meeting: 'Backend Architecture Sync', decision: 'Use Redis for caching session states.', impact: 'Update implementation on Auth Module.', date: 'Yesterday' },
    { id: 2, meeting: 'API Design Review', decision: 'Standardize error codes across microservices.', impact: 'Refactor error handling in PAY-204.', date: 'Today' }
  ],

  aiRecommendations: [
    { id: 1, text: 'Your task PAY-206 depends on API-302 which is delayed.', reason: 'API-302 is stuck in Review.', evidence: 'Jira sync data.', action: 'Work on PAY-204 instead.' },
    { id: 2, text: 'Add additional validation for User Story US-88.', reason: 'Historical bug data shows high failure rate in refund logic.', evidence: '3 similar bugs found in v2.1.', action: 'Generate test cases.' }
  ],

  requirements: [
    { id: 'REQ-101', title: 'Refund API Support', businessDesc: 'Allow merchants to process partial and full refunds directly from dashboard.', functionalReqs: 'API must accept amount and transaction ID.', acceptance: '1. Valid transaction refunds success. 2. Insufficient funds fail gracefully.', userStories: ['US-88', 'US-89'], deps: ['Stripe API'], techNotes: 'Requires idempotency keys.', decisions: ['DEC-12'], docs: ['API-Spec-V2'] }
  ],

  techDocs: [
    { id: 1, title: 'Payment Architecture', type: 'Architecture', updated: '2 days ago' },
    { id: 2, title: 'Stripe Webhook Handlers', type: 'API', updated: '1 week ago' },
    { id: 3, title: 'Redis Caching Strategy', type: 'Database', updated: 'Yesterday' }
  ],

  activityFeed: [
    { id: 1, action: 'Completed task', target: 'PAY-210', date: '2 hours ago' },
    { id: 2, action: 'Requested Code Review', target: 'PAY-205', date: '4 hours ago' },
    { id: 3, action: 'Commented on', target: 'REQ-204', date: 'Yesterday' }
  ],

  notifications: [
    { id: 1, text: 'Requirement REQ-204 changed by Sarah BA', type: 'warning', date: '1 hour ago' },
    { id: 2, text: 'Task PAY-206 assigned to you', type: 'info', date: '3 hours ago' },
    { id: 3, text: 'Code review requested by Alex Dev', type: 'action', date: '5 hours ago' }
  ]
};
