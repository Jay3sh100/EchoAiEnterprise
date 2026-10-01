import { AICapabilityType } from '../../types/aiRuntime';

export type AIOperationType = 
  | 'speechToText'
  | 'documentGeneration'
  | 'copilotChat'
  | 'predictiveAnalytics'
  | 'agentWorkforce';

export interface AIOperationConfig {
  provider: string;
  apiKey: string;
}

export type AIConfigState = Record<AIOperationType, AIOperationConfig>;

const DEFAULT_CONFIG: AIConfigState = {
  speechToText: { provider: 'whisper', apiKey: '' },
  documentGeneration: { provider: 'anthropic', apiKey: '' },
  copilotChat: { provider: 'openai', apiKey: '' },
  predictiveAnalytics: { provider: 'openai', apiKey: '' },
  agentWorkforce: { provider: 'openai', apiKey: '' },
};

const STORAGE_KEY = 'echoai_operation_keys';

export class AiConfigManager {
  static getConfig(): AIConfigState {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return { ...DEFAULT_CONFIG, ...JSON.parse(stored) };
      }
    } catch (e) {
      console.error('Failed to parse AI Config from localStorage', e);
    }
    return DEFAULT_CONFIG;
  }

  static saveConfig(config: AIConfigState): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  }
}

export function mapCapabilityToOperation(capability: AICapabilityType): AIOperationType {
  switch (capability) {
    case 'DocumentStudio':
    case 'RequirementIntelligence':
      return 'documentGeneration';
    case 'CopilotChat':
    case 'MeetingIntelligence':
    case 'DecisionIntelligence':
      return 'copilotChat';
    case 'RiskIntelligence':
    case 'ProjectHealthEngine':
    case 'ExecutiveReports':
      return 'predictiveAnalytics';
    case 'AgentWorkforce':
    case 'KnowledgeGraph':
      return 'agentWorkforce';
    default:
      return 'copilotChat';
  }
}
