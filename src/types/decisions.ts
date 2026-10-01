// ── Decision Intelligence Types ──────────────────────────────────────────────

export type DecisionType =
  | 'Business'
  | 'Technical'
  | 'Architecture'
  | 'Product'
  | 'Security'
  | 'Infrastructure'
  | 'Compliance'
  | 'Budget'
  | 'Client';

export type DecisionStatus =
  | 'Draft'
  | 'Approved'
  | 'Implemented'
  | 'Rejected'
  | 'Archived';

export type DecisionPriority = 'Low' | 'Medium' | 'High' | 'Critical';

export type DecisionSource =
  | 'Meeting'
  | 'Manual'
  | 'AI Suggested'
  | 'Imported'
  | 'Document';

export interface DecisionVersion {
  versionNumber: string;
  createdAt: string;
  createdBy: string;
  reason: string;
  content: string;
  meetingSource?: string;
  aiExplanation?: string;
}

export interface DecisionComment {
  id: string;
  author: string;
  role: string;
  text: string;
  createdAt: string;
}

export interface DecisionApprovalStep {
  id: string;
  role: 'Business Analyst' | 'Product Manager' | 'Engineering Manager' | 'Client';
  name: string;
  decision: 'Pending' | 'Approved' | 'Rejected';
  comment?: string;
  date?: string;
}

export interface DecisionLinkedData {
  meetings?: { id: string; title: string; date: string }[];
  documents?: { id: string; title: string; type: string }[];
  requirements?: { id: string; title: string; type: string }[];
  userStories?: string[];
  tasks?: string[];
  testCases?: string[];
  releases?: string[];
  clients?: string[];
  dependencies?: { id: string; title: string; relationType: 'blocks' | 'blocked_by' | 'relates_to' }[];
}

export interface DecisionAiInsights {
  generatedFrom: { type: 'Meeting' | 'Document' | 'Manual'; sourceTitle: string; snippet?: string };
  confidenceScore: number;
  relatedDiscussions: string[];
  missingInfo: string[];
  potentialRisks: string[];
  alternativeRecommendations: string[];
  historicalSimilarDecisions: { id: string; title: string; similarity: number }[];
}

export interface DecisionAiRecommendations {
  potentialRisks: string[];
  alternativeOptions: string[];
  businessImpact: string;
  technicalImpact: string;
  estimatedCostImpact: string;
  estimatedTimelineImpact: string;
  resourceImpact: string;
  testingImpact: string;
  securityImpact: string;
  complianceImpact: string;
  customerExperienceImpact: string;
  longTermMaintainability: string;
}

export interface Decision {
  id: string;
  projectId: string;
  title: string;
  summary: string;
  problemStatement: string;
  decisionMade: string;
  reason: string;
  alternativesConsidered: string[];
  expectedOutcome: string;
  type: DecisionType;
  status: DecisionStatus;
  priority: DecisionPriority;
  source: DecisionSource;
  owner: string;
  decisionDate: string;
  sprint: string;
  release: string;
  version: string;
  createdAt: string;
  lastUpdated: string;
  aiConfidence: number;
  impactScore: number; // 0 to 100 based on linked components
  versions: DecisionVersion[];
  comments: DecisionComment[];
  approvals: DecisionApprovalStep[];
  linkedData: DecisionLinkedData;
  aiInsights: DecisionAiInsights;
  aiRecommendations: DecisionAiRecommendations;
}
