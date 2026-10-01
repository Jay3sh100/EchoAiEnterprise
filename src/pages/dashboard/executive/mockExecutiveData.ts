export const MOCK_EXEC_DATA = {
  user: {
    name: 'Sarah CEO',
    role: 'Chief Executive Officer',
    company: 'Acme Corp Global',
    quarter: 'Q3 2026',
    aiStatus: 'AI Intelligence Synchronized'
  },
  
  kpis: {
    orgHealth: { current: 92, previous: 88, trend: 'up', change: '+4.5%' },
    portfolioHealth: { current: 85, previous: 86, trend: 'down', change: '-1.1%' },
    projectsOnTrack: { current: 18, previous: 15, trend: 'up', change: '+20%' },
    projectsAtRisk: { current: 3, previous: 5, trend: 'down', change: '-40%' },
    criticalRisks: { current: 2, previous: 4, trend: 'down', change: '-50%' },
    upcomingReleases: { current: 4, previous: 4, trend: 'flat', change: '0%' },
    pendingDecisions: { current: 5, previous: 2, trend: 'up', change: '+150%' },
    budgetHealth: { current: 94, previous: 90, trend: 'up', change: '+4.4%' },
    teamCapacity: { current: 88, previous: 92, trend: 'down', change: '-4.3%' },
    customerSat: { current: 96, previous: 94, trend: 'up', change: '+2.1%' },
    knowledgeCoverage: { current: 78, previous: 70, trend: 'up', change: '+11.4%' },
    aiConfidence: { current: 95, previous: 92, trend: 'up', change: '+3.2%' }
  },

  portfolio: [
    { 
      id: 'PRJ-01', name: 'Global Payment Gateway', manager: 'Alex PM', sprint: 'Sprint 14',
      health: 82, deliveryConfidence: 75, riskScore: 45, timeline: 'At Risk', budget: 'On Track',
      reqStability: 90, decisionVelocity: 85, releaseConfidence: 70, progress: 65,
      blocker: 'Stripe API Approval pending from Security',
      aiRec: 'Escalate API review to CISO immediately.'
    },
    { 
      id: 'PRJ-02', name: 'Mobile App Redesign', manager: 'Jamie PM', sprint: 'Sprint 8',
      health: 96, deliveryConfidence: 98, riskScore: 12, timeline: 'On Track', budget: 'On Track',
      reqStability: 98, decisionVelocity: 95, releaseConfidence: 99, progress: 80,
      blocker: 'None',
      aiRec: 'Ready for client showcase.'
    },
    { 
      id: 'PRJ-03', name: 'Enterprise Data Warehouse', manager: 'Sam PM', sprint: 'Sprint 3',
      health: 70, deliveryConfidence: 60, riskScore: 65, timeline: 'Delayed', budget: 'At Risk',
      reqStability: 60, decisionVelocity: 40, releaseConfidence: 50, progress: 25,
      blocker: 'Cloud architecture dispute between engineering teams',
      aiRec: 'Schedule executive architecture review.'
    }
  ],

  radar: [
    { metric: 'Delivery', value: 85 },
    { metric: 'Quality', value: 92 },
    { metric: 'Requirements', value: 78 },
    { metric: 'Documentation', value: 70 },
    { metric: 'Team Collab', value: 88 },
    { metric: 'Risk Control', value: 82 },
    { metric: 'Alignment', value: 95 },
    { metric: 'Testing', value: 80 },
    { metric: 'Knowledge', value: 75 },
    { metric: 'AI Confidence', value: 95 }
  ],

  aiAlerts: [
    { id: 1, priority: 'Critical', title: 'Data Warehouse Delayed', reason: 'Architecture dispute unresolved for 14 days.', evidence: 'Meeting transcripts show high conflict. No decision logged.', projects: 'PRJ-03', impact: '$450k budget risk', confidence: 94, action: 'Force Architecture Decision', owner: 'CTO' },
    { id: 2, priority: 'High', title: 'Payment Gateway Blocked', reason: 'Security review pending.', evidence: 'Ticket SEC-104 untouched for 5 days.', projects: 'PRJ-01', impact: 'Missed Q3 Release', confidence: 88, action: 'Escalate to CISO', owner: 'VP Eng' }
  ],

  timeline: [
    { id: 1, date: 'Oct 15, 2026', type: 'Release', title: 'Mobile App Redesign v2.0', owner: 'Jamie PM', project: 'PRJ-02' },
    { id: 2, date: 'Oct 18, 2026', type: 'Milestone', title: 'Payment Gateway Security Signoff', owner: 'Security', project: 'PRJ-01' },
    { id: 3, date: 'Oct 22, 2026', type: 'Client', title: 'Enterprise Data Warehouse Demo', owner: 'Sam PM', project: 'PRJ-03' }
  ],

  forecasts: [
    { id: 1, type: 'Delay', title: 'Enterprise Data Warehouse', confidence: 85, evidence: 'Sprint velocity is 40% below target.', expected: 'Nov 12 (Delayed 3 weeks)', action: 'Add 2 Senior Backend Engineers' },
    { id: 2, type: 'Budget', title: 'Mobile App Redesign', confidence: 92, evidence: 'Completing user stories 20% faster than estimated.', expected: 'Under budget by $45k', action: 'Reallocate surplus to PRJ-01' }
  ],

  recommendations: [
    { id: 1, title: 'Approve Requirement Change (Mobile App)', impact: 'Reduce Release Risk', confidence: 98, priority: 'High', roi: '+$120k', projects: 'PRJ-02', timeSaved: '40 hrs' },
    { id: 2, title: 'Assign additional QA to Payment Gateway', impact: 'Improve Sprint Delivery', confidence: 91, priority: 'Critical', roi: 'Prevents Delay', projects: 'PRJ-01', timeSaved: '120 hrs' }
  ],

  dependencyMap: [
    { from: 'Mobile App (PRJ-02)', to: 'Payment Gateway (PRJ-01)', type: 'API Dependency', status: 'At Risk', risk: 'Mobile Release blocked if Payment API delayed' }
  ],

  recentDecisions: [
    { text: 'Approved Cloud Migration Strategy', project: 'PRJ-03', date: '2 hours ago' },
    { text: 'Selected Stripe as Payment Provider', project: 'PRJ-01', date: 'Yesterday' }
  ]
};
