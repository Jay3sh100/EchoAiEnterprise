// ── Executive Command Center Types ──────────────────────────────────────────

export interface PortfolioProject {
  id: string;
  name: string;
  healthScore: number;
  status: 'On Track' | 'At Risk' | 'Critical' | 'Completed';
  deliveryConfidence: number;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  budgetStatus: 'Under' | 'On Budget' | 'Over';
  teamCapacity: number; // percentage
  currentSprint: string;
  progress: number; // percentage
  owner: string;
  avatarUrl?: string;
}

export interface ExecutiveKPIs {
  orgHealthScore: number;
  projectsOnTrack: number;
  projectsAtRisk: number;
  criticalRisks: number;
  pendingDecisions: number;
  upcomingReleases: number;
  aiConfidence: number;
  portfolioDeliveryConfidence: number;
}

export interface AIAlert {
  id: string;
  priority: 'High' | 'Critical' | 'Medium';
  title: string;
  evidence: string;
  affectedProject: string;
  suggestedAction: string;
  timestamp: string;
}

export interface ExecutiveRecommendation {
  id: string;
  title: string;
  businessImpact: string;
  confidence: number;
  effort: 'Low' | 'Medium' | 'High';
  owner: string;
  expectedROI: string;
  affectedProjects: string[];
}

export interface ForecastPrediction {
  id: string;
  category: 'Timeline' | 'Resource' | 'Budget' | 'Quality' | 'Client';
  title: string;
  confidence: number;
  reason: string;
  evidence: string[];
  affectedProjects: string[];
  suggestedPrevention: string;
}

export interface ResourceCapacity {
  teamId: string;
  teamName: string;
  utilization: number;
  burnoutRisk: 'Low' | 'Medium' | 'High';
  meetingLoad: string;
  availability: string;
}

export interface OrganizationMetrics {
  meetingIntelligence: number;
  documentationCoverage: number;
  requirementStability: number;
  decisionVelocity: string;
  riskTrend: 'Up' | 'Down' | 'Stable';
  knowledgeGrowth: string;
  releaseReadiness: number;
  deliveryConfidence: number;
}
