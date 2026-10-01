import { IConfiguredProvider } from '../../types/aiRuntime';
import { MockGeminiProvider, MockOpenAIProvider, MockClaudeProvider } from './ConfiguredProvider';

export class ProviderFactory {
  private static providers: Map<string, IConfiguredProvider> = new Map([
    ['prov_gemini', new MockGeminiProvider()],
    ['prov_openai', new MockOpenAIProvider()],
    ['prov_claude', new MockClaudeProvider()],
  ]);

  /**
   * Retrieves a configured provider instance.
   * If the requested provider is unhealthy, it will attempt automatic provider switching (fallback).
   */
  public static async getProvider(providerId: string): Promise<IConfiguredProvider | null> {
    const primaryProvider = this.providers.get(providerId);

    if (primaryProvider && await primaryProvider.isHealthy()) {
      return primaryProvider;
    }

    console.warn(`[ProviderFactory] Primary provider ${providerId} is unhealthy or missing. Attempting fallback...`);

    // Automatic provider switching (Fallback logic)
    for (const [id, provider] of this.providers.entries()) {
      if (id !== providerId && await provider.isHealthy()) {
        console.log(`[ProviderFactory] Successfully fell back to provider: ${id}`);
        return provider;
      }
    }

    console.error(`[ProviderFactory] All providers are currently unhealthy or unavailable.`);
    return null;
  }
}
