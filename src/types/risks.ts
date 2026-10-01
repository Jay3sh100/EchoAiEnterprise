// ── AI Risk Intelligence — Types ─────────────────────────────────────────────

export type RiskSeverity = 'Critical' | 'High' | 'Medium' | 'Low';

export type RiskProbability = 'Very High' | 'High' | 'Medium' | 'Low';

export type RiskStatus =
  | 'Open'
  | 'Monitoring'
  | 'Mitigating'
  | 'Resolved'
  | 'Closed';

export type RiskType =
  | 'Business'
  | 'Technical'
  | 'Security'
  | 'Architecture'
  | 'Budget'
  | 'Timeline'
  | 'Resource'
  | 'Compliance'
  | 'Infrastructure'
  | 'Third Party'
  | 'Client'
  | 'Operational';

export type RiskSource =
  | 'AI'
  | 'Meeting'
  | 'Manual'
  | 'Requirement'
  | 'Decision'
  | 'Sprint'
  | 'GitHub'
  | 'Jira';

// ── Mitigation Step ──────────────────────────────────────────────────────────
export interface RiskMitigationStep {
  id: string;
  title: string;
  description: string;
  owner: string;
  priority: RiskSeverity;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Blocked';
  estimatedResolution: string;
  expectedHealthImprovement: number; // percentage
  dependencies: string[];
  createdAt: string;
  completedAt?: string;
}

// ── Root Cause ───────────────────────────────────────────────────────────────
export interface RiskRootCause {
  id: string;
  title: string;
  description: string;
  evidence: string[];
  linkedMeetings: { id: string; title: string; date: string }[];
  linkedRequirements: { id: string; title: string }[];
  linkedDecisions: { id: string; title: string }[];
  linkedDependencies: { id: string; title: string }[];
  historicalPattern: string;
  confidenceScore: number; // 0–100
  likelihood: 'High' | 'Medium' | 'Low';
  relatedObjects: string[];
}

// ── Timeline Event ───────────────────────────────────────────────────────────
export interface RiskTimelineEvent {
  id: string;
  date: string;
  event: string;
  stage: 'Detected' | 'Approved' | 'Mitigating' | 'Reduced' | 'Resolved' | 'Escalated' | 'Updated';
  description: string;
  linkedMeetingId?: string;
  linkedMeetingTitle?: string;
  linkedRequirementId?: string;
  linkedDecisionId?: string;
  linkedSprintId?: string;
  owner?: string;
}

// ── Comment ──────────────────────────────────────────────────────────────────
export interface RiskComment {
  id: string;
  author: string;
  role: string;
  text: string;
  createdAt: string;
}

// ── AI Insights ──────────────────────────────────────────────────────────────
export interface RiskAIInsights {
  detectionReason: string;
  detectionSource: { type: string; sourceTitle: string; snippet?: string };
  confidenceScore: number;
  confidenceBreakdown: { factor: string; score: number }[];
  relatedDiscussions: string[];
  missingInfo: string[];
  similarHistoricalRisks: { id: string; title: string; similarity: number; outcome: string }[];
  aiRecommendations: string[];
}

// ── Linked Data ──────────────────────────────────────────────────────────────
export interface RiskLinkedData {
  meetings: { id: string; title: string; date: string }[];
  requirements: { id: string; title: string; type: string }[];
  decisions: { id: string; title: string; status: string }[];
  documents: { id: string; title: string }[];
  sprints: { id: string; name: string }[];
  tasks: { id: string; title: string; status: string }[];
  dependencies: { id: string; title: string; relationType: 'blocks' | 'blocked_by' | 'relates_to' }[];
}

// ── Risk Entity ──────────────────────────────────────────────────────────────
export interface Risk {
  id: string;
  projectId: string;
  title: string;
  description: string;
  category: RiskType;
  severity: RiskSeverity;
  probability: RiskProbability;
  impact: RiskSeverity;
  riskScore: number; // 0–100
  status: RiskStatus;
  source: RiskSource;
  owner: string;
  aiConfidence: number; // 0–100
  businessImpact: string;
  technicalImpact: string;
  financialImpact: string;
  affectedTeams: string[];
  sprint: string;
  release: string;
  expectedResolution: string;
  createdAt: string;
  lastUpdated: string;
  rootCauses: RiskRootCause[];
  mitigationSteps: RiskMitigationStep[];
  timeline: RiskTimelineEvent[];
  comments: RiskComment[];
  linkedData: RiskLinkedData;
  aiInsights: RiskAIInsights;
}

// ── Prediction ───────────────────────────────────────────────────────────────
export interface RiskPrediction {
  id: string;
  title: string;
  category: RiskType;
  confidence: number;
  expectedDate: string;
  probability: number; // 0–100
  businessImpact: string;
  recommendedPrevention: string;
  contributingFactors: string[];
  trend: 'increasing' | 'stable' | 'decreasing';
}

// ── Heatmap ──────────────────────────────────────────────────────────────────
export interface HeatmapCell {
  probability: RiskProbability;
  impact: RiskSeverity;
  risks: { id: string; title: string; score: number }[];
  count: number;
}

// ── Analytics ────────────────────────────────────────────────────────────────
export interface RiskAnalytics {
  riskTrend: { period: string; count: number; score: number }[];
  riskByCategory: { category: string; count: number; color: string }[];
  riskBySources: { source: string; count: number }[];
  avgResolutionDays: number;
  topOwners: { owner: string; openRisks: number; resolvedRisks: number }[];
  openVsClosed: { month: string; opened: number; closed: number }[];
  riskBySprint: { sprint: string; critical: number; high: number; medium: number; low: number }[];
  riskByRelease: { release: string; total: number; resolved: number }[];
  aiDetectionAccuracy: number;
}

// ── Executive Report ─────────────────────────────────────────────────────────
export interface RiskExecutiveReport {
  generatedAt: string;
  totalRisks: number;
  criticalCount: number;
  highCount: number;
  resolvedThisSprint: number;
  overallRiskScore: number;
  topRisks: { id: string; title: string; severity: string; probability: string; impact: string }[];
  criticalIssues: { title: string; detail: string; deadline: string }[];
  upcomingRisks: { title: string; expectedDate: string; probability: string }[];
  projectsAtRisk: { project: string; riskCount: number; topRisk: string }[];
  mitigationProgress: { total: number; completed: number; inProgress: number; pending: number }[];
  executiveRecommendations: { action: string; expectedImpact: string; priority: string; deadline: string }[];
  expectedDeliveryImpact: string;
}

// ── Knowledge Graph ──────────────────────────────────────────────────────────
export interface RiskGraphNode {
  id: string;
  label: string;
  type: 'risk' | 'meeting' | 'requirement' | 'decision' | 'task' | 'sprint' | 'developer' | 'document' | 'release' | 'customer';
  count?: number;
  score?: number;
  status?: string;
  x: number;
  y: number;
  radius: number;
  color: string;
}

export interface RiskGraphEdge {
  from: string;
  to: string;
  label?: string;
  weight: number;
}

export interface RiskGraphData {
  nodes: RiskGraphNode[];
  edges: RiskGraphEdge[];
}
