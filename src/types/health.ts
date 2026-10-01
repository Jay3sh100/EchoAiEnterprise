// ── AI Project Health Engine — Types ─────────────────────────────────────────

export type HealthGrade = 'Excellent' | 'Healthy' | 'Warning' | 'Critical';
export type HealthTrend = 'up' | 'down' | 'stable';
export type HealthDimensionKey =
  | 'timeline'
  | 'scope'
  | 'requirements'
  | 'decisions'
  | 'risks'
  | 'resources'
  | 'quality'
  | 'budget'
  | 'sprint'
  | 'documentation'
  | 'stakeholder'
  | 'dependencies';

export type SignalType = 'positive' | 'negative';
export type RootCauseCategory =
  | 'scope_increase'
  | 'delayed_decisions'
  | 'client_delays'
  | 'requirement_volatility'
  | 'blocked_tasks'
  | 'high_risk'
  | 'dependency_issues'
  | 'low_velocity'
  | 'documentation_gaps'
  | 'on_track'
  | 'approvals_completed'
  | 'risk_resolved'
  | 'sprint_success';

export type PredictionType =
  | 'deadline_miss'
  | 'scope_creep'
  | 'sprint_failure'
  | 'budget_overrun'
  | 'requirement_change'
  | 'release_delay'
  | 'client_escalation'
  | 'technical_debt';

export type RecommendationPriority = 'critical' | 'high' | 'medium' | 'low';
export type CompareMode = 'yesterday' | 'sprint' | 'release';
export type HistoryRange = 'daily' | 'weekly' | 'monthly' | 'sprint' | 'release';

// ── Health Dimension ─────────────────────────────────────────────────────────
export interface HealthDimension {
  id: HealthDimensionKey;
  label: string;
  icon: string;
  score: number;
  previousScore: number;
  trend: HealthTrend;
  grade: HealthGrade;
  aiReason: string;
  aiExplanation: string;
  history: number[]; // 7 data points for sparkline
  evidence: string[];
}

// ── Overall Project Health ────────────────────────────────────────────────────
export interface ProjectHealth {
  projectId: string;
  projectName: string;
  currentSprint: string;
  lastUpdated: string;
  overallScore: number;
  previousScore: number;
  grade: HealthGrade;
  trend: HealthTrend;
  aiSummary: string;
  dimensions: HealthDimension[];
  keyWins: string[];
  keyConcerns: string[];
}

// ── Health History Event ──────────────────────────────────────────────────────
export interface HealthEvent {
  id: string;
  date: string;
  score: number;
  previousScore: number;
  delta: number;
  reason: string;
  linkedMeetingId?: string;
  linkedMeetingTitle?: string;
  linkedRequirementId?: string;
  linkedDecisionId?: string;
  linkedRiskId?: string;
  category: string;
  aiExplanation: string;
}

export interface HealthHistoryData {
  range: HistoryRange;
  events: HealthEvent[];
  overallTrend: number[]; // aggregate trend points
  dimensionTrends: Record<HealthDimensionKey, number[]>;
}

// ── Root Cause Analysis ────────────────────────────────────────────────────────
export interface RootCause {
  id: string;
  signal: SignalType;
  category: RootCauseCategory;
  title: string;
  description: string;
  evidence: string[];
  affectedModules: string[];
  suggestedAction: string;
  expectedImpact: string;
  healthDelta: number;
  severity: 'high' | 'medium' | 'low';
}

// ── Prediction ────────────────────────────────────────────────────────────────
export interface Prediction {
  id: string;
  type: PredictionType;
  label: string;
  probability: number; // 0–100
  confidence: number;  // 0–100
  predictionWindow: string;
  reason: string;
  contributingFactors: string[];
  suggestedPrevention: string;
  trend: HealthTrend;
}

// ── Recommendation ────────────────────────────────────────────────────────────
export interface Recommendation {
  id: string;
  priority: RecommendationPriority;
  title: string;
  description: string;
  module: string;
  moduleIcon: string;
  linkedItemId?: string;
  linkedItemLabel?: string;
  expectedHealthGain: number;
  estimatedEffort: 'low' | 'medium' | 'high';
  affectedTeam: string;
  deadline: string;
  actionLabel: string;
  evidence: string[];
  category: string;
}

// ── Health Breakdown Category ─────────────────────────────────────────────────
export interface HealthBreakdownItem {
  id: HealthDimensionKey;
  label: string;
  icon: string;
  score: number;
  grade: HealthGrade;
  currentStatus: string;
  trend: number[]; // 12-point trend
  aiAnalysis: string;
  supportingEvidence: string[];
  recommendations: string[];
  subMetrics: { label: string; value: string; status: 'good' | 'warn' | 'bad' }[];
}

// ── Executive Summary ─────────────────────────────────────────────────────────
export interface ExecutiveSummary {
  generatedAt: string;
  overallHealth: number;
  grade: HealthGrade;
  headline: string;
  majorWins: { title: string; detail: string }[];
  majorConcerns: { title: string; detail: string; severity: string }[];
  topRisks: { title: string; probability: string; impact: string }[];
  pendingDecisions: { title: string; daysOpen: number; priority: string }[];
  upcomingMilestones: { title: string; date: string; status: string }[];
  criticalDependencies: { title: string; owner: string; status: string }[];
  recommendedActions: { action: string; expectedImpact: string; deadline: string }[];
}

// ── What Changed ──────────────────────────────────────────────────────────────
export interface WhatChangedData {
  compareMode: CompareMode;
  compareLabel: string;
  healthDelta: number;
  overallBefore: number;
  overallAfter: number;
  newRisks: { id: string; title: string; severity: string }[];
  resolvedRisks: { id: string; title: string }[];
  newRequirements: { id: string; title: string; type: string }[];
  removedRequirements: { id: string; title: string }[];
  changedDecisions: { id: string; title: string; change: string }[];
  timelineChanges: { item: string; change: string; delta: string }[];
  budgetChanges: { category: string; delta: string; direction: 'up' | 'down' }[];
  dimensionDeltas: { dimension: string; before: number; after: number }[];
}

// ── Simulator ─────────────────────────────────────────────────────────────────
export interface SimulatorAction {
  id: string;
  label: string;
  description: string;
  category: 'decisions' | 'risks' | 'schedule' | 'team' | 'scope';
  healthGain: number;
  timelineImpact: string;
  costImpact: string;
  riskReduction: number;
}

export interface SimulationResult {
  selectedActions: string[];
  projectedScore: number;
  currentScore: number;
  scoreDelta: number;
  projectedGrade: HealthGrade;
  timelineImpact: string;
  costImpact: string;
  riskReduction: number;
  dimensionImpacts: { dimension: string; delta: number }[];
}

// ── Health Knowledge Graph ────────────────────────────────────────────────────
export interface HealthGraphNode {
  id: string;
  label: string;
  type: 'health' | 'requirements' | 'meetings' | 'decisions' | 'risks' | 'dependencies' | 'timeline' | 'release';
  score?: number;
  status?: string;
  count?: number;
  x: number;
  y: number;
  radius: number;
  color: string;
}

export interface HealthGraphEdge {
  from: string;
  to: string;
  label?: string;
  weight: number;
}

export interface HealthGraphData {
  nodes: HealthGraphNode[];
  edges: HealthGraphEdge[];
}
