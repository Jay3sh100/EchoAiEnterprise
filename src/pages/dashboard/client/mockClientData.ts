export const MOCK_CLIENT_DATA = {
  user: {
    name: 'John Client',
    role: 'Client Sponsor',
    company: 'Nexus Industries',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John'
  },
  
  summary: {
    activeProjects: 2,
    pendingApprovals: 3,
    upcomingMeetings: 1,
    actionItems: 4,
    milestones: 2,
    deliverables: 5
  },

  projects: [
    { 
      id: 'PRJ-01', name: 'Global Payment Gateway', status: 'In Progress', progress: 65, phase: 'Development',
      confidence: 'High', nextMilestone: 'Security Signoff (Oct 18)', expectedDelivery: 'Dec 12, 2026',
      pm: 'Jessica PM', ba: 'Sarah BA'
    },
    { 
      id: 'PRJ-02', name: 'Nexus Mobile App Redesign', status: 'In Progress', progress: 80, phase: 'Testing',
      confidence: 'Very High', nextMilestone: 'Client UAT (Oct 22)', expectedDelivery: 'Nov 05, 2026',
      pm: 'Jamie PM', ba: 'Sarah BA'
    }
  ],

  recentUpdates: [
    { type: 'Approval', text: 'Requirement PRD-v2.1 approved by John Client', time: '2 hours ago' },
    { type: 'Deliverable', text: 'Mobile App Beta v1.4 uploaded for testing', time: 'Yesterday' },
    { type: 'Meeting', text: 'Weekly Sync completed. 3 action items generated.', time: 'Yesterday' }
  ],

  approvals: [
    { id: 1, type: 'Requirement', title: 'Payment Gateway API Specs v2.0', dueDate: 'Tomorrow', priority: 'High', desc: 'Final review required before backend implementation begins.' },
    { id: 2, type: 'Document', title: 'Mobile App Wireframes', dueDate: 'Oct 20, 2026', priority: 'Medium', desc: 'Design review for checkout flow.' },
    { id: 3, type: 'UAT', title: 'Beta Release v1.4 Acceptance', dueDate: 'Oct 25, 2026', priority: 'Critical', desc: 'Sign off required to proceed to App Store submission.' }
  ],

  meetings: [
    { id: 1, title: 'Weekly Progress Sync', date: 'Tomorrow', time: '10:00 AM EST', organizer: 'Jessica PM', status: 'Upcoming', agenda: 'Review sprint progress, blockers, and upcoming milestones.' },
    { id: 2, title: 'Architecture Review', date: 'Oct 12, 2026', time: '2:00 PM EST', organizer: 'David Product', status: 'Completed', agenda: 'Cloud infrastructure choices.' }
  ],

  documents: [
    { id: 1, name: 'Business Requirements Document', version: 'v2.1', category: 'Requirements', date: 'Oct 10, 2026', sharedBy: 'Sarah BA', status: 'Approved' },
    { id: 2, name: 'Master Services Agreement', version: 'v1.0', category: 'Contracts', date: 'Sep 01, 2026', sharedBy: 'Sarah Owner', status: 'Signed' },
    { id: 3, name: 'API Integration Guide', version: 'v1.2', category: 'Documentation', date: 'Oct 14, 2026', sharedBy: 'Mike Dev', status: 'Under Review' }
  ],

  deliverables: [
    { id: 1, name: 'iOS Beta Build', version: '1.4.0', category: 'Mobile', releaseDate: 'Oct 14, 2026', status: 'Available', desc: 'Includes new checkout flow and updated analytics.' },
    { id: 2, name: 'Payment API Staging Endpoint', version: '1.1.0', category: 'API', releaseDate: 'Oct 05, 2026', status: 'Available', desc: 'Sandbox environment for integration testing.' }
  ],

  timeline: [
    { id: 1, date: 'Sep 01, 2026', type: 'Milestone', title: 'Project Kickoff', desc: 'Initial kickoff meeting and contract signing.' },
    { id: 2, date: 'Sep 15, 2026', type: 'Approval', title: 'Discovery Phase Approved', desc: 'All BRDs and PRDs signed off by client.' },
    { id: 3, date: 'Oct 01, 2026', type: 'Milestone', title: 'Development Started', desc: 'Sprint 1 commenced.' },
    { id: 4, date: 'Oct 14, 2026', type: 'Deliverable', title: 'Beta Released', desc: 'Mobile App Beta v1.4 shared for UAT.' }
  ],

  tickets: [
    { id: 'TKT-101', title: 'Login screen crashing on older iPhones', status: 'Open', priority: 'High', date: 'Yesterday', assignedTo: 'Mike Dev', type: 'Bug' },
    { id: 'TKT-098', title: 'Request additional API rate limit', status: 'Resolved', priority: 'Medium', date: 'Oct 10, 2026', assignedTo: 'Support Team', type: 'Feature Request' }
  ],

  notifications: [
    { id: 1, title: 'Meeting Reminder', text: 'Weekly Progress Sync starts in 24 hours.', type: 'Meeting' },
    { id: 2, title: 'Approval Required', text: 'UAT Sign-off for Beta v1.4 is pending your review.', type: 'Approval' },
    { id: 3, title: 'Document Shared', text: 'Sarah BA shared API Integration Guide.', type: 'Document' }
  ]
};
