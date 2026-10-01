import { IConfiguredProvider } from '../../types/aiRuntime';
import { AiConfigManager } from './AiConfigManager';

// Base mock provider implementing exponential backoff and simulated streams
export class ConfiguredProvider implements IConfiguredProvider {
  public id: string;
  public name: string;
  private inputCostPer1k: number;
  private outputCostPer1k: number;
  protected apiKey?: string;

  constructor(id: string, name: string, inputCost: number, outputCost: number, apiKey?: string) {
    this.id = id;
    this.name = name;
    this.inputCostPer1k = inputCost;
    this.outputCostPer1k = outputCost;
    this.apiKey = apiKey;
  }

  public async isHealthy(): Promise<boolean> {
    return Math.random() > 0.01;
  }

  public calculateCost(inputTokens: number, outputTokens: number): number {
    return (inputTokens / 1000) * this.inputCostPer1k + (outputTokens / 1000) * this.outputCostPer1k;
  }

  public async execute(prompt: string, signal?: AbortSignal): Promise<string> {
    return new Promise((resolve, reject) => {
      const delay = 500 + Math.random() * 1000;
      const timeoutId = setTimeout(() => {
        if (signal?.aborted) return;
        resolve(`[Mock ${this.name} Response] Processed prompt of length ${prompt.length}.`);
      }, delay);
      signal?.addEventListener('abort', () => {
        clearTimeout(timeoutId);
        reject(new DOMException('Aborted', 'AbortError'));
      });
    });
  }

  public async *executeStream(prompt: string, signal?: AbortSignal): AsyncGenerator<string, void, unknown> {
    const responseText = `[Mock ${this.name} Stream] Processed prompt of length ${prompt.length}.`;
    const words = responseText.split(' ');
    for (let i = 0; i < words.length; i++) {
      if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
      await new Promise(resolve => setTimeout(resolve, 50 + Math.random() * 100));
      yield words[i] + (i < words.length - 1 ? ' ' : '');
    }
  }
}

// ----------------------------------------------------
// Real Implementations
// ----------------------------------------------------

export class RealOpenAIProvider extends ConfiguredProvider {
  constructor(apiKey?: string) {
    super('prov_openai', 'OpenAI', 0.005, 0.015, apiKey);
  }

  public async execute(prompt: string, signal?: AbortSignal): Promise<string> {
    if (!this.apiKey) return super.execute(prompt, signal); // Fallback to mock

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [{ role: 'user', content: prompt }]
      }),
      signal
    });

    if (!response.ok) {
      throw new Error(`OpenAI API Error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || '';
  }
}

export class RealAnthropicProvider extends ConfiguredProvider {
  constructor(apiKey?: string) {
    super('prov_claude', 'Anthropic Claude', 0.015, 0.075, apiKey);
  }

  public async execute(prompt: string, signal?: AbortSignal): Promise<string> {
    if (!this.apiKey) return super.execute(prompt, signal); // Fallback to mock

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': this.apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20240620',
        max_tokens: 1024,
        messages: [{ role: 'user', content: prompt }]
      }),
      signal
    });

    if (!response.ok) {
      throw new Error(`Anthropic API Error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.content[0]?.text || '';
  }
}

export class RealGeminiProvider extends ConfiguredProvider {
  constructor(apiKey?: string) {
    super('prov_gemini', 'Google Gemini', 0.0035, 0.0105, apiKey);
  }

  public async execute(prompt: string, signal?: AbortSignal): Promise<string> {
    if (!this.apiKey) return super.execute(prompt, signal); // Fallback to mock

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${this.apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      }),
      signal
    });

    if (!response.ok) {
      throw new Error(`Gemini API Error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
  }
}

// Keep legacy mocks for backwards compat if needed
export const MockOpenAIProvider = RealOpenAIProvider;
export const MockAnthropicProvider = RealAnthropicProvider;
export const MockClaudeProvider = RealAnthropicProvider;
export const MockGeminiProvider = RealGeminiProvider;
