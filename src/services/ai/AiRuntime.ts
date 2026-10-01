import { AIRequest, AIResponse, AIResponseStatus, IConfiguredProvider } from '../../types/aiRuntime';
import { ValidationEngine } from './ValidationEngine';
import { AiConfigManager, mapCapabilityToOperation } from './AiConfigManager';
import { RealOpenAIProvider, RealAnthropicProvider, RealGeminiProvider } from './ConfiguredProvider';
import { TelemetryEngine } from './TelemetryEngine';

export class AiRuntime {
  public static async execute(request: AIRequest): Promise<AIResponse> {
    const startTime = Date.now();
    let retryCount = 0;
    const MAX_RETRIES = 2;

    // 1. Validation Phase
    const validation = await ValidationEngine.validate(request.capability);
    if (!validation.valid) {
      return this.buildResponse('not_configured', '', validation.reason || 'AI is not configured properly.');
    }

    // 2. Dynamic Routing & Provider Resolution
    const config = AiConfigManager.getConfig();
    const opType = mapCapabilityToOperation(request.capability);
    const opConfig = config[opType];

    let provider: IConfiguredProvider;
    if (opConfig.provider === 'openai') {
      provider = new RealOpenAIProvider(opConfig.apiKey);
    } else if (opConfig.provider === 'anthropic') {
      provider = new RealAnthropicProvider(opConfig.apiKey);
    } else if (opConfig.provider === 'gemini' || opConfig.provider === 'google') {
      provider = new RealGeminiProvider(opConfig.apiKey);
    } else {
      provider = new RealOpenAIProvider(opConfig.apiKey); // Fallback
    }

    // 4. Execution Loop (with Retries)
    while (retryCount <= MAX_RETRIES) {
      try {
        if (request.stream) {
          console.warn('[AiRuntime] Streaming requested via `execute()`. Use `executeStream()` for actual AsyncGenerator.');
        }

        const result = await provider.execute(request.prompt, request.signal);
        
        const inputTokens = Math.ceil(request.prompt.length / 4);
        const outputTokens = Math.ceil(result.length / 4);
        const estimatedCost = provider.calculateCost(inputTokens, outputTokens);
        const executionTimeMs = Date.now() - startTime;

        // 5. Telemetry Logging
        TelemetryEngine.logExecution({
          provider: provider.name,
          model: 'dynamic',
          capability: request.capability,
          executionTimeMs,
          inputTokens,
          outputTokens,
          estimatedCost,
          status: 'success',
          retryCount
        });

        return {
          status: 'success',
          content: result,
          usage: { inputTokens, outputTokens, estimatedCost },
          metadata: { provider: provider.name, model: 'dynamic', executionTimeMs, retries: retryCount }
        };

      } catch (error: any) {
        if (error.name === 'AbortError') {
          return this.buildResponse('error', '', 'Request was cancelled by the user.');
        }

        retryCount++;
        console.warn(`[AiRuntime] Execution failed. Retrying (${retryCount}/${MAX_RETRIES})...`, error);
        
        await new Promise(res => setTimeout(res, 1000 * retryCount));
      }
    }

    // If we exhaust retries
    const executionTimeMs = Date.now() - startTime;
    TelemetryEngine.logExecution({
      provider: provider.name,
      model: 'dynamic',
      capability: request.capability,
      executionTimeMs,
      inputTokens: request.prompt.length / 4,
      outputTokens: 0,
      estimatedCost: 0,
      status: 'error',
      retryCount
    });

    return this.buildResponse('error', '', 'Failed to execute AI request after maximum retries.');
  }

  public static async *executeStream(request: AIRequest): AsyncGenerator<string, AIResponse, unknown> {
    const startTime = Date.now();
    
    // 1. Validation Phase
    const validation = await ValidationEngine.validate(request.capability);
    if (!validation.valid) {
      yield `[ERROR] ${validation.reason}`;
      return this.buildResponse('not_configured', '', validation.reason || 'AI is not configured properly.');
    }

    // 2. Dynamic Routing & Provider Resolution
    const config = AiConfigManager.getConfig();
    const opType = mapCapabilityToOperation(request.capability);
    const opConfig = config[opType];

    let provider: IConfiguredProvider;
    if (opConfig.provider === 'openai') {
      provider = new RealOpenAIProvider(opConfig.apiKey);
    } else if (opConfig.provider === 'anthropic') {
      provider = new RealAnthropicProvider(opConfig.apiKey);
    } else if (opConfig.provider === 'gemini' || opConfig.provider === 'google') {
      provider = new RealGeminiProvider(opConfig.apiKey);
    } else {
      provider = new RealOpenAIProvider(opConfig.apiKey); // Fallback
    }

    let fullContent = '';
    
    try {
      const stream = provider.executeStream(request.prompt, request.signal);
      for await (const chunk of stream) {
        fullContent += chunk;
        yield chunk;
      }

      const inputTokens = Math.ceil(request.prompt.length / 4);
      const outputTokens = Math.ceil(fullContent.length / 4);
      const estimatedCost = provider.calculateCost(inputTokens, outputTokens);
      const executionTimeMs = Date.now() - startTime;

      TelemetryEngine.logExecution({
        provider: provider.name,
        model: 'dynamic',
        capability: request.capability,
        executionTimeMs,
        inputTokens,
        outputTokens,
        estimatedCost,
        status: 'success',
        retryCount: 0
      });

      return {
        status: 'success',
        content: fullContent,
        usage: { inputTokens, outputTokens, estimatedCost },
        metadata: { provider: provider.name, model: 'dynamic', executionTimeMs, retries: 0 }
      };

    } catch (error: any) {
      if (error.name === 'AbortError') {
        yield `[CANCELLED] Request was aborted.`;
        return this.buildResponse('error', '', 'Aborted');
      }
      yield `[ERROR] Stream interrupted.`;
      return this.buildResponse('error', '', 'Stream error');
    }
  }

  private static buildResponse(status: AIResponseStatus, content: string, message: string): AIResponse {
    return { status, content, message };
  }
}
