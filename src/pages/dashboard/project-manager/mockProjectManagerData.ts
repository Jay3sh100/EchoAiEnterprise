export const MOCK_PROJECT_MANAGER_DATA = {
  user: {
    name: 'Alex Project',
    role: 'Project Manager',
    currentProject: 'Payment Gateway Platform',
    currentSprint: 'Sprint 12'
  },
  
  healthOverview: {
    overallScore: 78,
    status: 'Warning',
    timelineHealth: 82,
    requirementStability: 75,
    riskLevel: 65, // higher means more risk? let's make 100 good. So risk health 65
    teamVelocity: 95,
    qualityHealth: 88,
    stakeholderAlignment: 92,
    aiExplanation: "Project health decreased by 5% because:\n• 3 requirements changed\n• QA cycle delayed by 2 days\n• Client approval pending"
  },

  deliverySummary: {
    sprint: {
      name: 'Sprint 12',
      goal: 'Complete core payment integration & refund workflow',
      completedTasks: 42,
      remainingTasks: 18,
      velocity: 58
    },
    timeline: {
      plannedDate: 'Oct 15, 2026',
      expectedDate: 'Oct 19, 2026',
      delayPrediction: 4
    },
    milestones: {
      upcoming: ['UAT Signoff', 'Production Deployment'],
      completed: ['Architecture Review', 'API Integration']
    },
    releaseConfidence: 84
  },

  aiInsights: [
    {
      id: 1,
      priority: 'Critical',
      text: 'Payment module may delay release by 7 days.',
      reason: 'Testing velocity for refunds is 30% below average.',
      evidence: 'QA defect rate increased on ticket PAY-102.',
      affected: ['Sprint 12', 'Release v2.4'],
      action: 'Allocate additional QA resources.'
    },
    {
      id: 2,
      priority: 'High',
      text: 'Requirement ambiguity detected in checkout flow.',
      reason: 'Multiple conflicting comments on PRD-44.',
      evidence: '3 design decisions pending.',
      affected: ['Sprint 13 Planning'],
      action: 'Schedule BA/Design alignment meeting.'
    },
    {
      id: 3,
      priority: 'Medium',
      text: 'Developer dependency blocking API completion.',
      reason: 'Wait time for infra provisioning.',
      evidence: 'Task INFRA-22 blocked for 3 days.',
      affected: ['PAY-105'],
      action: 'Escalate to DevOps Lead.'
    }
  ],

  activeRisks: [
    { id: 'RSK-01', name: 'Third-party API delay', category: 'External', impact: 'High', probability: 80, owner: 'Alex Project', status: 'Open', confidence: 92 },
    { id: 'RSK-02', name: 'Client approval delay', category: 'Stakeholder', impact: 'High', probability: 60, owner: 'Sarah PM', status: 'Open', confidence: 85 },
    { id: 'RSK-03', name: 'Testing environment instability', category: 'Infrastructure', impact: 'Medium', probability: 40, owner: 'DevOps Team', status: 'Mitigated', confidence: 95 }
  ],

  teamPerformance: {
    members: [
      { id: 1, name: 'David Dev', role: 'Developer', assigned: 8, completed: 5, blockers: 1, workload: 110 },
      { id: 2, name: 'Mike QA', role: 'QA Engineer', assigned: 12, completed: 8, blockers: 0, workload: 85 },
      { id: 3, name: 'Sarah BA', role: 'Business Analyst', assigned: 4, completed: 4, blockers: 0, workload: 70 },
      { id: 4, name: 'Emma Design', role: 'Designer', assigned: 3, completed: 1, blockers: 2, workload: 90 }
    ],
    aiSuggestions: [
      'Developer overload detected (David is at 110% capacity).',
      'QA capacity available (Mike can take on automated tests).'
    ]
  },

  sprintBoard: {
    details: {
      name: 'Sprint 12',
      goal: 'Payment API & Refund Logic',
      start: 'Oct 1',
      end: 'Oct 14'
    },
    columns: ['Backlog', 'To Do', 'In Progress', 'Review', 'Testing', 'Done'],
    tasks: [
      { id: 'PAY-101', name: 'Stripe API Webhooks', assignee: 'David Dev', priority: 'High', status: 'In Progress', deps: 0 },
      { id: 'PAY-102', name: 'Refund edge cases', assignee: 'Mike QA', priority: 'High', status: 'Testing', deps: 1 },
      { id: 'PAY-103', name: 'Checkout UI updates', assignee: 'Emma Design', priority: 'Medium', status: 'Review', deps: 0 },
      { id: 'PAY-104', name: 'Security validation', assignee: 'Unassigned', priority: 'High', status: 'To Do', deps: 1 }
    ]
  },

  dependencies: [
    { id: 'DEP-1', name: 'Stripe API Keys', affected: 'Payment integration', owner: 'Client DevOps', status: 'Pending', resolution: 'Oct 10' },
    { id: 'DEP-2', name: 'Refund Policy Approval', affected: 'Refund workflow', owner: 'Legal Team', status: 'Delayed', resolution: 'Oct 12' },
    { id: 'DEP-3', name: 'Infra Provisioning', affected: 'Security validation', owner: 'Internal DevOps', status: 'Resolved', resolution: 'Oct 5' }
  ],

  meetingsAndDecisions: {
    meetings: [
      { id: 1, name: 'Sprint 12 Refinement', participants: 6, date: 'Today, 10:00 AM', summary: 'Groomed 15 points. Blocked on Legal.', actionItems: 3 },
      { id: 2, name: 'Client Sync', participants: 4, date: 'Yesterday', summary: 'Client requested minor changes to checkout.', actionItems: 2 }
    ],
    decisions: [
      { id: 'DEC-1', title: 'Use Stripe over Braintree', impact: 'High', owner: 'Sarah PM', status: 'Approved' },
      { id: 'DEC-2', title: 'Delay recurring payments to v3', impact: 'Medium', owner: 'Alex Project', status: 'Pending' }
    ]
  },

  activityFeed: [
    { id: 1, user: 'Sarah BA', action: 'created requirement', date: '2 hours ago', object: 'PRD-44 Refund Rules' },
    { id: 2, user: 'David Dev', action: 'completed task', date: '4 hours ago', object: 'PAY-101 Stripe Auth' },
    { id: 3, user: 'Mike QA', action: 'reported bug', date: '5 hours ago', object: 'BUG-22 Refund Timeout' },
    { id: 4, user: 'Alex Project', action: 'escalated risk', date: 'Yesterday', object: 'RSK-01 API Delay' }
  ],

  forecast: [
    { id: 1, prediction: 'Release likely delayed by 4 days.', confidence: 87, reason: 'Testing velocity decreased on refund module.' },
    { id: 2, prediction: 'Sprint 12 completion at 92%.', confidence: 95, reason: 'Historical velocity indicates minor spillover.' },
    { id: 3, prediction: 'High risk of burnout for David Dev.', confidence: 82, reason: 'Consistent 110%+ allocation over 3 sprints.' }
  ]
};
