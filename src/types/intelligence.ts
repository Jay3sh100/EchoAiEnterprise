// ── Project Intelligence Engine Types ─────────────────────────────────────────

export type NodeType = 
  | 'Project' | 'Meeting' | 'Requirement' | 'Document' | 'Decision' 
  | 'Risk' | 'Member' | 'Task' | 'Sprint' | 'Release' | 'Customer' 
  | 'Integration' | 'Dependency' | 'Feature';

export interface KnowledgeNode {
  id: string;
  type: NodeType;
  label: string;
  group: string; // Used for coloring nodes by domain
  metadata?: Record<string, string | number | boolean>;
  confidence?: number;
}

export interface KnowledgeEdge {
  id: string;
  source: string; // Node ID
  target: string; // Node ID
  relation: string; // e.g., 'depends_on', 'mitigates', 'creates'
  strength?: number; // 0 to 1
}

export interface KnowledgeGraphData {
  nodes: KnowledgeNode[];
  edges: KnowledgeEdge[];
}

export interface EvidenceReference {
  id: string;
  type: NodeType;
  title: string;
  url?: string;
  snippet?: string;
}

export interface ReasoningStep {
  step: number;
  assertion: string;
  confidence: number;
  evidence: EvidenceReference[];
}

export interface AIExplanation {
  id: string;
  question: string;
  summaryAnswer: string;
  overallConfidence: number;
  reasoningChain: ReasoningStep[];
  affectedObjects: EvidenceReference[];
  timestamp: string;
}

export interface IntelligenceEvent {
  id: string;
  timestamp: string;
  sourceType: NodeType;
  sourceId: string;
  sourceLabel: string;
  action: string;
  aiSummary: string;
  relatedObjects: EvidenceReference[];
  impactScore?: number; // 0 to 100
}

export interface AIPrediction {
  id: string;
  category: 'Risk' | 'Requirement' | 'Sprint' | 'Budget' | 'Architecture' | 'Quality' | 'Resource';
  title: string;
  description: string;
  probability: number; // 0 to 100
  timeframe: string;
  evidence: EvidenceReference[];
  affectedObjects: EvidenceReference[];
  prevention: string[];
}

export interface CoverageMetric {
  id: string;
  domain: string;
  percentage: number;
  totalItems: number;
  coveredItems: number;
  missingItems: {
    title: string;
    description: string;
    type: string;
  }[];
}

export interface LearningHistoryEvent {
  id: string;
  date: string;
  type: 'Knowledge Growth' | 'New Connection' | 'Duplicate Detected' | 'Conflict Resolved' | 'Prediction Validated';
  description: string;
  impact: string;
}

export interface IntelligenceDashboardSummary {
  knowledgeCoverage: number; // percentage
  projectUnderstanding: number; // score
  connectedAssets: number;
  aiConfidence: number;
  knowledgeGrowth: number; // +X% this week
  reasoningAccuracy: number;
  predictionAccuracy: number;
  lastSync: string;
  latestDiscoveries: { id: string; text: string; time: string }[];
  missingKnowledge: { id: string; text: string; severity: 'High' | 'Medium' | 'Low' }[];
  conflictingInformation: { id: string; issue: string; sources: string[] }[];
  aiRecommendations: string[];
}
