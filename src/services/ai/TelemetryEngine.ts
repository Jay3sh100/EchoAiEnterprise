import { AICapabilityType, AIResponseStatus } from '../../types/aiRuntime';
import { AITelemetryLog } from '../../types/aiPlatform';

export class TelemetryEngine {
  private static logs: AITelemetryLog[] = [];

  /**
   * Logs a completed or failed request and pushes it to the PIE.
   */
  public static logExecution(data: {
    provider: string;
    model: string;
    capability: AICapabilityType;
    executionTimeMs: number;
    inputTokens: number;
    outputTokens: number;
    estimatedCost: number;
    status: AIResponseStatus;
    retryCount: number;
  }): void {
    const logEntry: AITelemetryLog = {
      id: `tel_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      provider: data.provider,
      model: data.model,
      capability: data.capability,
      executionTimeMs: data.executionTimeMs,
      inputTokens: data.inputTokens,
      outputTokens: data.outputTokens,
      estimatedCost: data.estimatedCost,
      status: data.status === 'success' ? 'Success' : 
              data.status === 'rate_limited' ? 'Rate Limited' :
              data.status === 'timeout' ? 'Timeout' : 'Error',
      retryCount: data.retryCount,
      promptVersion: 'v1.0', // Hardcoded for mock
      latencyMs: 150,
      organization: 'EchoAI',
      project: 'Global',
      workspace: 'Global',
      user: 'System'
    };

    this.logs.unshift(logEntry);
    
    // Simulate pushing to Project Intelligence Engine (PIE)
    this.pushToPie(logEntry);
  }

  private static pushToPie(log: AITelemetryLog) {
    // In a real system, this would emit an event or call a PIE ingestion API
    console.log('[TelemetryEngine] Pushed log to PIE:', log.id);
  }

  public static getRecentLogs(): AITelemetryLog[] {
    return this.logs.slice(0, 50); // Return top 50
  }
}
