// ── Project Management Types ─────────────────────────────────────────────────

export type ProjectStatus = 'Active' | 'Planning' | 'Completed' | 'Archived';
export type ProjectPriority = 'Low' | 'Medium' | 'High' | 'Critical';
export type ProjectType = 'Internal' | 'Client' | 'Research' | 'Maintenance';
export type HealthStatus = 'On Track' | 'At Risk' | 'Critical';

export interface ProjectHealthDetail {
  timeline: number; // 0-100 score
  scope: number; // 0-100 score
  quality: number; // 0-100 score
  budget: number; // 0-100 score
  resources: number; // 0-100 score
  dependencies: number; // 0-100 score
  overall: number; // 0-100 score
}

export interface ProjectMilestone {
  id: string;
  title: string;
  dueDate: string;
  status: 'Completed' | 'In Progress' | 'Pending';
}

export interface ProjectTeamMember {
  id: string;
  name: string;
  role: 'Product Manager' | 'Business Analyst' | 'Developer' | 'QA' | 'Designer' | 'Client';
  avatar?: string;
}

export interface ProjectRisk {
  id: string;
  title: string;
  impact: 'Low' | 'Medium' | 'High';
  status: 'Open' | 'Mitigated' | 'Closed';
  description: string;
}

export interface ProjectDecision {
  id: string;
  title: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  date: string;
  decider: string;
}

export interface ProjectActivity {
  id: string;
  type: 'meeting' | 'document' | 'requirement' | 'sprint' | 'risk' | 'decision';
  message: string;
  timestamp: string;
}

export interface Project {
  id: string;
  name: string;
  code: string;
  description: string;
  clientName: string;
  projectType: ProjectType;
  priority: ProjectPriority;
  startDate: string;
  expectedEndDate: string;
  projectManager: string;
  businessAnalyst: string;
  technologyStack: string[];
  tags: string[];
  color: string; // HEX color for UI accent
  logo?: string;
  status: ProjectStatus;
  health: HealthStatus;
  healthDetail: ProjectHealthDetail;
  progress: number; // 0-100 %
  openRisksCount: number;
  upcomingMilestone: string;
  teamSize: number;
  createdAt: string;
  updatedAt: string;

  // Overview detail elements
  currentSprint: string;
  milestones: ProjectMilestone[];
  teamMembers: ProjectTeamMember[];
  risks: ProjectRisk[];
  decisions: ProjectDecision[];
  activities: ProjectActivity[];
}

export interface CreateProjectPayload {
  name: string;
  code: string;
  description: string;
  clientName: string;
  projectType: ProjectType;
  priority: ProjectPriority;
  startDate: string;
  expectedEndDate: string;
  projectManager: string;
  businessAnalyst: string;
  technologyStack: string[];
  tags: string[];
  color: string;
  logo?: string;
}
