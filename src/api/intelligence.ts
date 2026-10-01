// ── Mock API: Project Intelligence Engine (PIE) ───────────────────────────────
import type {
  KnowledgeGraphData,
  AIExplanation,
  IntelligenceEvent,
  AIPrediction,
  CoverageMetric,
  LearningHistoryEvent,
  IntelligenceDashboardSummary,
  KnowledgeNode,
  KnowledgeEdge,
} from '../types/intelligence';
import { AiRuntime } from '../services/ai/AiRuntime';

// Simulate network latency
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// ── Graph Data ────────────────────────────────────────────────────────────────
const MOCK_NODES: KnowledgeNode[] = [];

const MOCK_EDGES: KnowledgeEdge[] = [];

export async function getKnowledgeGraph(projectId: string): Promise<KnowledgeGraphData> {
    await new Promise(r => setTimeout(r, 200));
    return { nodes: [], edges: [] };
}

// ── Dashboard Summary ─────────────────────────────────────────────────────────
export async function getIntelligenceSummary(projectId: string): Promise<IntelligenceDashboardSummary> {
    await new Promise(r => setTimeout(r, 200));
    return {
          knowledgeCoverage: 0, projectUnderstanding: 0, connectedAssets: 0, aiConfidence: 0, knowledgeGrowth: 0, reasoningAccuracy: 0, predictionAccuracy: 0, lastSync: new Date().toISOString(),
          latestDiscoveries: [{ id: 'err_1', text: `AI Error: ${null.message}`, time: 'Just now' }],
          missingKnowledge: [], conflictingInformation: [], aiRecommendations: []
        };
}

// ── Reasoning Explorer ────────────────────────────────────────────────────────
export async function getAIExplanation(projectId: string, queryId: string): Promise<AIExplanation> {
    await new Promise(r => setTimeout(r, 200));
    return {
          type: 'Knowledge Growth',
          message: 'AI Not Configured.',
          timestamp: new Date().toISOString(),
          metadata: { itemsProcessed: 0, entitiesDiscovered: 0 }
        };
}

// ── Intelligence Timeline ──────────────────────────────────────────────────────
export async function getIntelligenceTimeline(projectId: string): Promise<IntelligenceEvent[]> {
    await new Promise(r => setTimeout(r, 200));
    return [];
}

// ── Predictions ───────────────────────────────────────────────────────────────
export async function getAIPredictions(projectId: string): Promise<AIPrediction[]> {
    await new Promise(r => setTimeout(r, 200));
    return [{ id: 'err', category: 'Requirement', title: 'AI Error', description: null.message || '', probability: 0, timeframe: '', evidence: [], affectedObjects: [], prevention: [] }];
}

// ── Coverage ──────────────────────────────────────────────────────────────────
export async function getCoverageMetrics(projectId: string): Promise<CoverageMetric[]> {
    await new Promise(r => setTimeout(r, 200));
    return [];
}

// ── Learning History ──────────────────────────────────────────────────────────
export async function getLearningHistory(projectId: string): Promise<LearningHistoryEvent[]> {
    await new Promise(r => setTimeout(r, 200));
    return [{ id: 'err', date: 'Just now', type: 'Knowledge Growth', description: null.message || '', impact: 'N/A' }];
}
