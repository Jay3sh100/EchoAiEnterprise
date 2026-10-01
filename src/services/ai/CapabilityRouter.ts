import { AICapabilityType } from '../../types/aiRuntime';

interface CapabilityConfig {
  providerId: string;
  modelId: string;
}

export class CapabilityRouter {
  // Simulates routing configuration managed in the AI Platform module
  private static routeMap: Record<AICapabilityType, CapabilityConfig> = {
    'MeetingIntelligence': { providerId: 'prov_gemini', modelId: 'mod_gemini_15_pro' },
    'RequirementIntelligence': { providerId: 'prov_openai', modelId: 'mod_gpt4o' },
    'RiskIntelligence': { providerId: 'prov_claude', modelId: 'mod_claude_3_opus' },
    'DocumentStudio': { providerId: 'prov_gemini', modelId: 'mod_gemini_15_flash' },
    'CopilotChat': { providerId: 'prov_openai', modelId: 'mod_gpt4o' },
    'DecisionIntelligence': { providerId: 'prov_claude', modelId: 'mod_claude_3_sonnet' },
    'ProjectHealthEngine': { providerId: 'prov_openai', modelId: 'mod_gpt4o' },
    'ExecutiveReports': { providerId: 'prov_gemini', modelId: 'mod_gemini_15_pro' },
    'AgentWorkforce': { providerId: 'prov_openai', modelId: 'mod_gpt4o' },
    'KnowledgeGraph': { providerId: 'prov_gemini', modelId: 'mod_gemini_15_pro' },
  };

  /**
   * Resolves a capability to its configured provider and model.
   */
  public static route(capability: AICapabilityType): CapabilityConfig | null {
    const config = this.routeMap[capability];
    if (!config) {
      console.error(`[CapabilityRouter] No routing configuration found for capability: ${capability}`);
      return null;
    }
    return config;
  }
}
