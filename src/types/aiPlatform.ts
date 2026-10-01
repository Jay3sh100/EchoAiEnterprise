export type ProviderStatus = 'Connected' | 'Disconnected' | 'Error' | 'Disabled';
export type ModelStatus = 'Active' | 'Deprecated' | 'Offline' | 'Disabled';
export type KeyStatus = 'Valid' | 'Invalid' | 'Expired' | 'Missing';

export interface AIProvider {
  id: string;
  name: string;
  logo: string;
  category: 'LLM' | 'Speech' | 'Vision' | 'Embedding' | 'Vector DB' | 'Translation' | 'OCR';
  status: ProviderStatus;
  keyStatus: KeyStatus;
  modelsAvailable: number;
  lastHealthCheck: string;
  latencyMs: number;
  errorRate: number;
  isConfigured: boolean;
  baseUrl?: string;
  organizationId?: string;
  region?: string;
  timeout?: number;
}

export interface AIModel {
  id: string;
  providerId: string;
  name: string;
  contextWindow: number;
  inputCostPer1k: number;
  outputCostPer1k: number;
  latencyMs: number;
  qualityRating: number;
  status: ModelStatus;
  isDefault: boolean;
}

export interface AICapability {
  id: string;
  name: string;
  category: string;
  description: string;
  mappedProviderId: string | null;
  mappedModelId: string | null;
  fallbackProviderId?: string;
  fallbackModelId?: string;
  fallbackChain: string[]; // Array of provider IDs
  temperature: number;
  topP: number;
  maxTokens: number;
  contextWindow: number;
  retries: number;
  timeoutMs: number;
  isEnabled: boolean;
  avgLatencyMs?: number;
  successRate?: number;
  avgCostPerRun?: number;
}

export interface AITelemetryLog {
  id: string;
  timestamp: string;
  provider: string;
  model: string;
  capability: string;
  executionTimeMs: number;
  latencyMs: number;
  inputTokens: number;
  outputTokens: number;
  estimatedCost: number;
  organization: string;
  project: string;
  workspace: string;
  user: string;
  status: 'Success' | 'Error' | 'Timeout' | 'Rate Limited';
  retryCount: number;
  errorType?: string;
  promptVersion: string;
}

export type PromptStatus = 'Draft' | 'Pending Approval' | 'Active' | 'Archived' | 'Rejected';

export interface AIPromptVersion {
  id: string;
  version: string;
  content: string;
  status: PromptStatus;
  author: string;
  createdAt: string;
  changeNotes?: string;
  approvedBy?: string;
  approvedAt?: string;
}

export interface AIPrompt {
  id: string;
  name: string;
  capabilityId: string;
  description: string;
  variables: string[];
  versions: AIPromptVersion[];
  activeVersionId: string | null;
}

export interface AIGovernancePolicy {
  allowedProviders: string[];
  allowedModels: string[];
  dailyCostLimit: number;
  monthlyCostLimit: number;
  maxTokensPerUserDay: number;
  dataResidency: 'Global' | 'US' | 'EU';
  piiMaskingEnabled: boolean;
  maskEmails: boolean;
  maskPhones: boolean;
  requirePromptApproval: boolean;
  restrictedWorkspaces: string[];
}
