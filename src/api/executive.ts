// ── Mock API: Executive Command Center ──────────────────────────────────────
import type {
  PortfolioProject,
  ExecutiveKPIs,
  AIAlert,
  ExecutiveRecommendation,
  ForecastPrediction,
  ResourceCapacity,
  OrganizationMetrics
} from '../types/executive';
import { AiRuntime } from '../services/ai/AiRuntime';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function getExecutiveKPIs(): Promise<ExecutiveKPIs> {
    await new Promise(r => setTimeout(r, 200));
    return {
          orgHealthScore: 0, projectsOnTrack: 0, projectsAtRisk: 0, criticalRisks: 0, pendingDecisions: 0, upcomingReleases: 0, aiConfidence: 0, portfolioDeliveryConfidence: 0
        };
}

export async function getPortfolioProjects(): Promise<PortfolioProject[]> {
    await new Promise(r => setTimeout(r, 200));
    return [];
}

export async function getAIAlerts(): Promise<AIAlert[]> {
    await new Promise(r => setTimeout(r, 200));
    return [{ id: 'err', priority: 'Medium', title: 'AI Not Configured', evidence: null.message || '', affectedProject: 'All', suggestedAction: 'Configure AI Providers', timestamp: 'Just now' }];
}

export async function getExecutiveRecommendations(): Promise<ExecutiveRecommendation[]> {
    await new Promise(r => setTimeout(r, 200));
    return [];
}

export async function getForecasts(): Promise<ForecastPrediction[]> {
    await new Promise(r => setTimeout(r, 200));
    return [];
}

export async function getResourceIntelligence(): Promise<ResourceCapacity[]> {
    await new Promise(r => setTimeout(r, 200));
    return [];
}

export async function getOrganizationMetrics(): Promise<OrganizationMetrics> {
    await new Promise(r => setTimeout(r, 200));
    return {
          meetingIntelligence: 0, documentationCoverage: 0, requirementStability: 0, decisionVelocity: '0 days', riskTrend: 'Stable', knowledgeGrowth: '0%', releaseReadiness: 0, deliveryConfidence: 0
        };
}
