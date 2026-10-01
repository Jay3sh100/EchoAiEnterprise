import { AIValidationResult, AICapabilityType } from '../../types/aiRuntime';

// In a real application, this would fetch from a database or store
// Mocking the configuration state for the validation engine
const MOCK_CONFIG = {
  hasProvidersConfigured: true,
  hasApiKeys: true,
  isProviderHealthy: true,
  hasUsageQuota: true,
};

export class ValidationEngine {
  /**
   * Validates the 5 critical conditions before execution:
   * 1. Provider configured
   * 2. API key available
   * 3. Model selected
   * 4. Provider healthy
   * 5. Usage quota available
   */
  public static async validate(capability: AICapabilityType): Promise<AIValidationResult> {
    
    if (!MOCK_CONFIG.hasProvidersConfigured) {
      return { valid: false, reason: 'No AI providers configured in the organization.' };
    }

    if (!MOCK_CONFIG.hasApiKeys) {
      return { valid: false, reason: 'API key is missing or invalid for the required provider.' };
    }

    // In this mock, we assume model is always selected if providers exist
    const hasModelSelected = true; 
    if (!hasModelSelected) {
      return { valid: false, reason: `No model mapped to capability: ${capability}` };
    }

    if (!MOCK_CONFIG.isProviderHealthy) {
      return { valid: false, reason: 'The mapped AI provider is currently unreachable or unhealthy.' };
    }

    if (!MOCK_CONFIG.hasUsageQuota) {
      return { valid: false, reason: 'Organization usage quota exceeded.' };
    }

    return { valid: true };
  }

  /**
   * Checks globally if the AI is configured at all.
   * Useful for UI components to determine whether to show empty states.
   */
  public static isAnyProviderConfigured(): boolean {
    return MOCK_CONFIG.hasProvidersConfigured && MOCK_CONFIG.hasApiKeys;
  }

  // Method to toggle mock configuration for testing purposes
  public static setMockConfig(config: Partial<typeof MOCK_CONFIG>) {
    Object.assign(MOCK_CONFIG, config);
  }
}
