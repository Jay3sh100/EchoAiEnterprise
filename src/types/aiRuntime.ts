export type AICapabilityType = 
  | 'MeetingIntelligence'
  | 'DocumentStudio'
  | 'RequirementIntelligence'
  | 'DecisionIntelligence'
  | 'RiskIntelligence'
  | 'ProjectHealthEngine'
  | 'ExecutiveReports'
  | 'CopilotChat'
  | 'AgentWorkforce'
  | 'KnowledgeGraph';

export interface AIRequest {
  capability: AICapabilityType;
  prompt: string;
  context?: Record<string, any>;
  stream?: boolean;
  signal?: AbortSignal;
}

export type AIResponseStatus = 'success' | 'not_configured' | 'timeout' | 'error' | 'rate_limited';

export interface AIResponse {
  status: AIResponseStatus;
  content: string;
  message?: string; // Used for errors or not_configured reasons
  usage?: {
    inputTokens: number;
    outputTokens: number;
    estimatedCost: number;
  };
  metadata?: {
    provider: string;
    model: string;
    executionTimeMs: number;
    retries: number;
  };
}

export interface AIValidationResult {
  valid: boolean;
  reason?: string;
}

export interface IConfiguredProvider {
  id: string;
  name: string;
  isHealthy(): Promise<boolean>;
  execute(prompt: string, signal?: AbortSignal): Promise<string>;
  executeStream(prompt: string, signal?: AbortSignal): AsyncGenerator<string, void, unknown>;
  calculateCost(inputTokens: number, outputTokens: number): number;
}
