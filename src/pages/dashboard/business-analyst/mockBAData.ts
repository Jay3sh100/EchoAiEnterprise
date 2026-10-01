export const MOCK_BA_DATA = {
  user: {
    name: 'Sarah Chen',
    role: 'Lead Business Analyst',
    organization: 'Acme Corp',
    currentProject: 'Nexus Payment Gateway',
    currentSprint: 'Sprint 24',
  },
  kpis: [
    { label: "Today's Meetings", value: '4', change: '+1', trend: 'up' },
    { label: 'Pending Requirements', value: '12', change: '-3', trend: 'down' },
    { label: 'Requirements Changed', value: '8', change: '+2', trend: 'up' },
    { label: 'Pending Decisions', value: '5', change: '0', trend: 'neutral' },
    { label: 'Documents Generated', value: '3', change: '+3', trend: 'up' },
    { label: 'Open Questions', value: '15', change: '-2', trend: 'down' },
    { label: 'Client Approvals Pending', value: '2', change: '0', trend: 'neutral' },
    { label: 'AI Recommendations', value: '7', change: '+4', trend: 'up' },
  ],
  schedule: [
    { id: 'm1', time: '09:00 AM', title: 'Daily Standup', participants: 8, agenda: 'Sprint progress', link: '#', status: 'completed' },
    { id: 'm2', time: '11:30 AM', title: 'Client Requirement Review', participants: 4, agenda: 'Review payment flow requirements', link: '#', status: 'upcoming' },
    { id: 'm3', time: '02:00 PM', title: 'Tech Sync: Auth Module', participants: 3, agenda: 'Clarify non-functional requirements', link: '#', status: 'upcoming' },
  ],
  recentMeetings: [
    { id: 'rm1', title: 'Kickoff: Phase 2', client: 'Nexus Bank', date: 'Oct 24, 2026', duration: '60m', aiSummary: 'Agreed on timeline, budget approved.', transcriptStatus: 'Ready', documents: ['MOM', 'Action Items'] },
    { id: 'rm2', title: 'Scope Alignment', client: 'Nexus Bank', date: 'Oct 23, 2026', duration: '45m', aiSummary: 'Scope creep identified in reporting module.', transcriptStatus: 'Ready', documents: ['Change Request'] },
  ],
  requirementOverview: {
    total: 145,
    approved: 89,
    draft: 24,
    underReview: 15,
    rejected: 4,
    changedThisSprint: 8,
    blocked: 3,
    missingAC: 2,
  },
  recentRequirementChanges: [
    { id: 'REQ-1042', title: 'OAuth2 Integration', changedBy: 'Alex (Tech Lead)', version: 'v1.2', priority: 'High', impact: 'High', date: '2 hours ago', aiSummary: 'Added strict token expiration rules.' },
    { id: 'REQ-1045', title: 'Export to CSV', changedBy: 'David (Client)', version: 'v2.0', priority: 'Medium', impact: 'Low', date: '5 hours ago', aiSummary: 'Requested inclusion of specific accounting fields.' },
  ],
  aiSuggestions: [
    { id: 'sug1', type: 'Missing Requirement', reason: 'Payment gateway requires fallback mechanism.', evidence: 'Found in standard PCI compliance docs but missing here.', confidence: 92, action: 'Generate Requirement' },
    { id: 'sug2', type: 'Conflict', reason: 'REQ-1042 conflicts with REQ-0991 on session timeouts.', evidence: 'OAuth dictates 15m, legacy dictates 30m.', confidence: 98, action: 'Resolve Conflict' },
    { id: 'sug3', type: 'Missing AC', reason: 'REQ-1055 has no acceptance criteria.', evidence: 'Empty field detected.', confidence: 100, action: 'Generate AC' },
  ],
  documentStudio: [
    { id: 'doc1', title: 'BRD_Nexus_Phase2.pdf', type: 'BRD', status: 'Draft', generatedBy: 'AI Copilot', version: 'v1.1' },
    { id: 'doc2', title: 'FRD_Payment_Flow.docx', type: 'FRD', status: 'Approved', generatedBy: 'Sarah Chen', version: 'v2.0' },
    { id: 'doc3', title: 'Sprint_24_User_Stories.csv', type: 'User Stories', status: 'Under Review', generatedBy: 'AI Copilot', version: 'v1.0' },
  ],
  pendingDecisions: [
    { id: 'dec1', title: 'Select SMS Provider for OTP', source: 'Tech Sync', owner: 'Alex (Tech Lead)', priority: 'High', status: 'Pending', dueDate: 'Oct 26, 2026', impact: 'Medium' },
    { id: 'dec2', title: 'Approve new timeline for reporting', source: 'Client Review', owner: 'David (Client)', priority: 'Critical', status: 'Waiting on Client', dueDate: 'Oct 25, 2026', impact: 'High' },
  ],
  traceability: [
    { req: 'REQ-1042', story: 'US-201', task: 'TSK-504', test: 'TC-901', release: 'v2.4' },
    { req: 'REQ-1043', story: 'US-202', task: 'TSK-505', test: 'TC-902', release: 'v2.4' },
  ],
  openQuestions: [
    { id: 'q1', type: 'Client', text: 'Do we need PDF exports alongside CSV?', assignedTo: 'Sarah Chen', dueDate: 'Oct 25, 2026', priority: 'Medium' },
    { id: 'q2', type: 'Technical', text: 'Can the legacy API handle 10k requests/min?', assignedTo: 'Alex (Tech Lead)', dueDate: 'Oct 26, 2026', priority: 'High' },
  ],
  actionItems: [
    { id: 'act1', task: 'Draft FRD for Notification Module', owner: 'Sarah Chen', dueDate: 'Oct 26, 2026', status: 'In Progress', priority: 'High', source: 'Kickoff' },
    { id: 'act2', task: 'Verify compliance checklist', owner: 'Compliance Team', dueDate: 'Oct 28, 2026', status: 'Open', priority: 'High', source: 'Scope Alignment' },
  ],
  businessRisks: [
    { id: 'r1', title: 'Scope Creep in Reporting', type: 'Scope Risk', severity: 'High', probability: 'Medium', aiExplanation: 'Client requested 5 new fields post-approval.', mitigation: 'Submit formal Change Request to PM.' },
    { id: 'r2', title: 'Dependency on 3rd Party API', type: 'Dependency Risk', severity: 'Medium', probability: 'High', aiExplanation: 'Provider SLA is 99.0%, below our 99.9% requirement.', mitigation: 'Implement fallback queue.' },
  ],
  projectHealth: {
    overall: 88,
    trend: 'up',
    categories: [
      { name: 'Requirement Health', score: 92 },
      { name: 'Decision Health', score: 85 },
      { name: 'Documentation Health', score: 95 },
      { name: 'Communication Health', score: 80 },
    ]
  },
  aiActivity: [
    { text: 'Generated BRD for Phase 2', time: '1 hour ago', icon: 'file' },
    { text: 'Detected scope change in Meeting "Kickoff"', time: '3 hours ago', icon: 'alert' },
    { text: 'Generated 14 User Stories from FRD', time: '5 hours ago', icon: 'zap' },
  ],
  notifications: [
    { text: 'Requirement REQ-1045 approved by Client', type: 'success', time: '10m ago' },
    { text: 'Meeting "Daily Standup" completed', type: 'info', time: '1h ago' },
    { text: 'Decision pending on SMS Provider', type: 'warning', time: '2h ago' },
  ],
  rightPanel: {
    priorities: ['Resolve REQ-1042 conflict', 'Prepare for Client Review', 'Draft Notification FRD'],
    insights: ['Velocity is up 15% this sprint.', 'Client responds fastest in the morning.'],
    recentLearning: 'Client prefers CSV exports over PDF for accounting.',
    nextAction: 'Review AI-generated Acceptance Criteria for REQ-1055',
  }
};
