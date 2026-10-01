// ── Requirement Intelligence Types ────────────────────────────────────────────

export type RequirementType =
  | 'Business'
  | 'Functional'
  | 'Non Functional'
  | 'Technical'
  | 'Integration'
  | 'Compliance';

export type RequirementStatus =
  | 'Draft'
  | 'Review'
  | 'Approved'
  | 'Implemented'
  | 'Testing'
  | 'Completed'
  | 'Rejected';

export type RequirementPriority = 'Low' | 'Medium' | 'High' | 'Critical';

export type RequirementSource =
  | 'AI Generated'
  | 'Meeting'
  | 'Manual'
  | 'Imported'
  | 'Document'
  | 'Client';

export interface RequirementVersion {
  versionNumber: string;
  createdAt: string;
  createdBy: string;
  reason: string;
  content: string;
  meetingSource?: string;
  aiExplanation?: string;
}

export interface RequirementComment {
  id: string;
  author: string;
  role: string;
  text: string;
  createdAt: string;
}

export interface RequirementApprovalStep {
  id: string;
  role: 'Business Analyst' | 'Product Manager' | 'Client' | 'Project Manager';
  name: string;
  decision: 'Pending' | 'Approved' | 'Rejected';
  comment?: string;
  date?: string;
}

export interface RequirementLinkedData {
  meetings?: { id: string; title: string; date: string }[];
  documents?: { id: string; title: string; type: string }[];
  decisions?: string[];
  risks?: string[];
  dependencies?: { id: string; title: string; relationType: 'blocks' | 'blocked_by' | 'relates_to' }[];
  userStories?: string[];
  tasks?: string[];
  testCases?: string[];
  uat?: string[];
  releases?: string[];
}

export interface RequirementAiInsights {
  generatedFrom: { type: 'Meeting' | 'Document' | 'Manual'; sourceTitle: string; snippet?: string };
  missingInfo: string[];
  potentialRisks: string[];
  improvements: string[];
  similarRequirements: { id: string; title: string; similarity: number }[];
}

export interface RequirementAiSuggestions {
  betterTitle: string;
  improvedDescription: string;
  missingCriteria: string[];
  edgeCases: string[];
  assumptions: string[];
  technicalConcerns: string[];
  businessConcerns: string[];
  securityConcerns: string[];
  complianceConcerns: string[];
  testingRecommendations: string[];
  estimatedEffort: 'Small (1-3 pts)' | 'Medium (5-8 pts)' | 'Large (13+ pts)';
}

export interface Requirement {
  id: string;
  projectId: string;
  title: string;
  description: string;
  type: RequirementType;
  status: RequirementStatus;
  priority: RequirementPriority;
  source: RequirementSource;
  owner: string;
  sprint: string;
  release: string;
  version: string;
  createdAt: string;
  lastUpdated: string;
  aiConfidence: number;
  businessValue: string;
  acceptanceCriteria: string[];
  successMetrics: string[];
  complexity: 'Low' | 'Medium' | 'High';
  storyPoints: number;
  versions: RequirementVersion[];
  comments: RequirementComment[];
  approvals: RequirementApprovalStep[];
  linkedData: RequirementLinkedData;
  aiInsights: RequirementAiInsights;
  aiSuggestions: RequirementAiSuggestions;
}

export interface RequirementChangeRequest {
  id: string;
  projectId: string;
  requirementId?: string; // empty if completely new suggestion
  requirementTitle: string;
  changeType:
    | 'New Requirement'
    | 'Requirement Modified'
    | 'Requirement Removed'
    | 'Requirement Conflict'
    | 'Requirement Duplicate'
    | 'Requirement Ambiguity'
    | 'Requirement Scope Increase'
    | 'Requirement Scope Reduction';
  detectedFrom: string; // meeting name or transcript snippet
  confidence: number;
  impactLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  suggestedAction: string;
  status: 'Pending' | 'Accepted' | 'Rejected' | 'Reviewed';
  originalDescription?: string;
  suggestedDescription: string;
  createdAt: string;
}
