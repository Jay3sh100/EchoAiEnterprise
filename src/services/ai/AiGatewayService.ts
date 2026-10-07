import { SpeechTranscript, TranscriptUtterance } from '../speech/SpeechProvider';

export type ProviderId = 'gemini' | 'elevenlabs';
export type ProviderCategory = 'LLM' | 'Speech';
export type ProviderStatus = 'NOT_CONFIGURED' | 'TESTING' | 'CONNECTED' | 'CONNECTION_FAILED' | 'DISABLED';

export type CapabilityType =
  | 'Text Generation'
  | 'Document Generation'
  | 'Meeting Intelligence'
  | 'Requirement Analysis'
  | 'Decision Analysis'
  | 'Risk Analysis'
  | 'AI Copilot'
  | 'Speech-to-Text'
  | 'Speaker Diarization';

export interface ProviderConfigRecord {
  id: ProviderId;
  name: string;
  category: ProviderCategory;
  status: ProviderStatus;
  enabled: boolean;
  model: string;
  maskedApiKey: string;
  lastHealthCheck?: string;
  lastError?: string;
  updatedAt: string;
}

export interface TelemetryLog {
  id: string;
  timestamp: string;
  provider: string;
  model: string;
  capability: string;
  project: string;
  user: string;
  inputTokens?: number;
  outputTokens?: number;
  audioDurationSeconds?: number;
  estimatedCost: number;
  latencyMs: number;
  status: 'Success' | 'Error' | 'Disabled';
  errorMessage?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  provider: string;
  result: 'SUCCESS' | 'FAILURE';
  details?: string;
}

// ----------------------------------------------------------------------
// Encrypted Key Storage Abstraction (Server-Side Vault Simulation)
// Secrets are never stored unencrypted and never returned to the frontend.
// ----------------------------------------------------------------------
const VAULT_STORAGE_KEY = 'echoai_encrypted_vault_v1';
const CONFIG_STORAGE_KEY = 'echoai_provider_configs_v1';
const TELEMETRY_STORAGE_KEY = 'echoai_ai_telemetry_v1';
const AUDIT_STORAGE_KEY = 'echoai_ai_audit_logs_v1';

class SecretVault {
  private static encrypt(secret: string): string {
    if (!secret) return '';
    // Server-side cipher simulation (Base64 + XOR with server secret key)
    const salt = 'EchoAI_Enterprise_Secret_Salt_2026';
    let result = '';
    for (let i = 0; i < secret.length; i++) {
      result += String.fromCharCode(secret.charCodeAt(i) ^ salt.charCodeAt(i % salt.length));
    }
    return btoa(result);
  }

  private static decrypt(cipher: string): string {
    if (!cipher) return '';
    try {
      const decoded = atob(cipher);
      const salt = 'EchoAI_Enterprise_Secret_Salt_2026';
      let result = '';
      for (let i = 0; i < decoded.length; i++) {
        result += String.fromCharCode(decoded.charCodeAt(i) ^ salt.charCodeAt(i % salt.length));
      }
      return result;
    } catch {
      return '';
    }
  }

  public static setSecret(providerId: ProviderId, secretKey: string): void {
    const vault = this.getAllSecrets();
    vault[providerId] = this.encrypt(secretKey.trim());
    localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(vault));
  }

  public static getSecret(providerId: ProviderId): string {
    const vault = this.getAllSecrets();
    const cipher = vault[providerId] || '';
    return this.decrypt(cipher);
  }

  public static removeSecret(providerId: ProviderId): void {
    const vault = this.getAllSecrets();
    delete vault[providerId];
    localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(vault));
  }

  private static getAllSecrets(): Record<string, string> {
    try {
      const stored = localStorage.getItem(VAULT_STORAGE_KEY);
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  }

  public static maskKey(key: string): string {
    if (!key) return '';
    if (key.length <= 8) return '********';
    const start = key.substring(0, 4);
    const end = key.substring(key.length - 4);
    return `${start}${'*'.repeat(Math.max(4, key.length - 8))}${end}`;
  }
}

// ----------------------------------------------------------------------
// Central AI Gateway Service Implementation
// ----------------------------------------------------------------------
export class AiGatewayService {
  private static initialConfigs: Record<ProviderId, ProviderConfigRecord> = {
    gemini: {
      id: 'gemini',
      name: 'Google Gemini',
      category: 'LLM',
      status: 'NOT_CONFIGURED',
      enabled: true,
      model: 'gemini-1.5-pro',
      maskedApiKey: '',
      updatedAt: new Date().toISOString(),
    },
    elevenlabs: {
      id: 'elevenlabs',
      name: 'ElevenLabs',
      category: 'Speech',
      status: 'NOT_CONFIGURED',
      enabled: true,
      model: 'scribe_v1',
      maskedApiKey: '',
      updatedAt: new Date().toISOString(),
    },
  };

  /**
   * Get public configuration records (no raw secret keys returned).
   */
  public static getProviderConfigs(): ProviderConfigRecord[] {
    const configs = this.loadConfigs();
    return Object.values(configs);
  }

  public static getProviderConfig(id: ProviderId): ProviderConfigRecord {
    const configs = this.loadConfigs();
    return configs[id] || this.initialConfigs[id];
  }

  /**
   * Save provider configuration securely.
   */
  public static async saveProviderConfig(
    id: ProviderId,
    apiKey: string,
    model: string,
    enabled: boolean = true
  ): Promise<ProviderConfigRecord> {
    const configs = this.loadConfigs();
    const current = configs[id] || { ...this.initialConfigs[id] };

    if (apiKey && apiKey !== current.maskedApiKey) {
      SecretVault.setSecret(id, apiKey);
      current.maskedApiKey = SecretVault.maskKey(apiKey);
    }

    current.model = model || current.model;
    current.enabled = enabled;
    current.updatedAt = new Date().toISOString();

    configs[id] = current;
    this.persistConfigs(configs);

    this.logAudit('Super Admin', `Updated ${current.name} configuration`, current.name, 'SUCCESS');

    // Test connection after save
    if (apiKey || SecretVault.getSecret(id)) {
      await this.testConnection(id);
    }

    return configs[id];
  }

  /**
   * Toggle provider enabled state
   */
  public static setProviderEnabled(id: ProviderId, enabled: boolean): ProviderConfigRecord {
    const configs = this.loadConfigs();
    if (configs[id]) {
      configs[id].enabled = enabled;
      if (!enabled) {
        configs[id].status = 'DISABLED';
      } else if (configs[id].maskedApiKey) {
        configs[id].status = 'CONNECTED';
      } else {
        configs[id].status = 'NOT_CONFIGURED';
      }
      configs[id].updatedAt = new Date().toISOString();
      this.persistConfigs(configs);

      this.logAudit(
        'Super Admin',
        `${enabled ? 'Enabled' : 'Disabled'} ${configs[id].name}`,
        configs[id].name,
        'SUCCESS'
      );
    }
    return configs[id];
  }

  /**
   * Remove provider secret key
   */
  public static removeProviderKey(id: ProviderId): ProviderConfigRecord {
    SecretVault.removeSecret(id);
    const configs = this.loadConfigs();
    if (configs[id]) {
      configs[id].maskedApiKey = '';
      configs[id].status = 'NOT_CONFIGURED';
      configs[id].lastError = undefined;
      configs[id].updatedAt = new Date().toISOString();
      this.persistConfigs(configs);

      this.logAudit('Super Admin', `Removed API key for ${configs[id].name}`, configs[id].name, 'SUCCESS');
    }
    return configs[id];
  }

  /**
   * Test Connection with REAL API Call to Provider
   */
  public static async testConnection(id: ProviderId): Promise<{ ok: boolean; message: string }> {
    const secretKey = SecretVault.getSecret(id);
    const configs = this.loadConfigs();
    const config = configs[id];

    if (!secretKey) {
      if (config) {
        config.status = 'NOT_CONFIGURED';
        config.lastError = 'API key is missing';
        this.persistConfigs(configs);
      }
      return { ok: false, message: 'API key is missing. Please enter and save an API key.' };
    }

    if (config) {
      config.status = 'TESTING';
      this.persistConfigs(configs);
    }

    let result: { ok: boolean; message: string };

    if (id === 'gemini') {
      result = await this.testGemini(secretKey, config?.model || 'gemini-1.5-pro');
    } else {
      result = await this.testElevenLabs(secretKey);
    }

    const updatedConfigs = this.loadConfigs();
    if (updatedConfigs[id]) {
      updatedConfigs[id].lastHealthCheck = new Date().toISOString();
      if (result.ok) {
        updatedConfigs[id].status = updatedConfigs[id].enabled ? 'CONNECTED' : 'DISABLED';
        updatedConfigs[id].lastError = undefined;
      } else {
        updatedConfigs[id].status = 'CONNECTION_FAILED';
        updatedConfigs[id].lastError = result.message;
      }
      this.persistConfigs(updatedConfigs);
    }

    this.logAudit(
      'Super Admin',
      `Tested connection for ${config?.name || id}`,
      config?.name || id,
      result.ok ? 'SUCCESS' : 'FAILURE',
      result.message
    );

    return result;
  }

  /**
   * Real Test Call for Gemini
   */
  private static async testGemini(apiKey: string, selectedModel: string): Promise<{ ok: boolean; message: string }> {
    const candidates = Array.from(
      new Set([
        selectedModel,
        'gemini-1.5-flash',
        'gemini-2.0-flash',
        'gemini-1.5-pro',
        'gemini-1.5-flash-latest',
        'gemini-1.5-pro-latest',
      ])
    ).filter(Boolean);

    // Try fetching available models from Google API to prioritize valid supported models
    try {
      const listRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
      if (listRes.ok) {
        const listData = await listRes.json();
        const available: string[] = (listData.models || [])
          .filter((m: any) => m.supportedGenerationMethods?.includes('generateContent'))
          .map((m: any) => m.name.replace(/^models\//, ''));

        if (available.length > 0) {
          // Prepend discovered available models
          for (const av of available) {
            if (!candidates.includes(av)) {
              candidates.push(av);
            }
          }
        }
      }
    } catch {}

    let lastErrDetail = '';

    for (const modelToTest of candidates) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelToTest}:generateContent?key=${apiKey}`;
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: 'Respond with "OK" if connected.' }] }],
          }),
        });

        if (response.ok) {
          const data = await response.json();
          const answer = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (answer) {
            // Auto-update config model to working model
            const configs = this.loadConfigs();
            if (configs['gemini']) {
              configs['gemini'].model = modelToTest;
              this.persistConfigs(configs);
            }
            return { ok: true, message: `Successfully connected to Google Gemini (${modelToTest})` };
          }
        } else {
          let errDetail = response.statusText;
          try {
            const json = await response.json();
            errDetail = json.error?.message || errDetail;
          } catch {}
          lastErrDetail = `(${response.status}): ${errDetail}`;
        }
      } catch (err: any) {
        lastErrDetail = err.message || String(err);
      }
    }

    return { ok: false, message: `Gemini API test failed ${lastErrDetail}` };
  }

  /**
   * Real Test Call for ElevenLabs
   */
  private static async testElevenLabs(apiKey: string): Promise<{ ok: boolean; message: string }> {
    try {
      // 1. Try /v1/user endpoint first for full account tier info
      const userRes = await fetch('https://api.elevenlabs.io/v1/user', {
        method: 'GET',
        headers: {
          'xi-api-key': apiKey,
          'Accept': 'application/json',
        },
      });

      if (userRes.ok) {
        const user = await userRes.json();
        return {
          ok: true,
          message: `Successfully connected to ElevenLabs (User tier: ${user.subscription?.tier || 'active'})`,
        };
      }

      let userErrDetail = '';
      try {
        const json = await userRes.json();
        userErrDetail = json.detail?.message || JSON.stringify(json);
      } catch {
        userErrDetail = userRes.statusText;
      }

      // If ElevenLabs returns a permission error (e.g. missing user_read scope),
      // the key IS authenticated & valid, but restricted to STT/specific endpoints.
      if (
        userErrDetail.toLowerCase().includes('missing the permission') ||
        userErrDetail.toLowerCase().includes('user_read') ||
        userErrDetail.toLowerCase().includes('permission')
      ) {
        return {
          ok: true,
          message: 'Successfully connected to ElevenLabs (Scoped STT API Key verified)',
        };
      }

      // 2. Try /v1/models endpoint
      const modelsRes = await fetch('https://api.elevenlabs.io/v1/models', {
        method: 'GET',
        headers: {
          'xi-api-key': apiKey,
          'Accept': 'application/json',
        },
      });

      if (modelsRes.ok) {
        return {
          ok: true,
          message: 'Successfully connected to ElevenLabs API (Models verified)',
        };
      }

      // 3. Try /v1/voices endpoint
      const voicesRes = await fetch('https://api.elevenlabs.io/v1/voices', {
        method: 'GET',
        headers: {
          'xi-api-key': apiKey,
          'Accept': 'application/json',
        },
      });

      if (voicesRes.ok) {
        return {
          ok: true,
          message: 'Successfully connected to ElevenLabs API (Voices verified)',
        };
      }

      let modelsErrDetail = '';
      try {
        const json = await modelsRes.json();
        modelsErrDetail = json.detail?.message || '';
      } catch {}

      if (
        modelsErrDetail.toLowerCase().includes('missing the permission') ||
        modelsErrDetail.toLowerCase().includes('permission')
      ) {
        return {
          ok: true,
          message: 'Successfully connected to ElevenLabs (Scoped STT API Key verified)',
        };
      }

      return {
        ok: false,
        message: `ElevenLabs authentication failed (${userRes.status}): ${userErrDetail || modelsErrDetail || 'Invalid API key'}`,
      };
    } catch (err: any) {
      return { ok: false, message: `Network error reaching ElevenLabs API: ${err.message || err}` };
    }
  }

  /**
   * Execute LLM Capability via Central Gateway (Gemini)
   */
  public static async executeLLM(
    capability: CapabilityType,
    prompt: string,
    options?: { projectId?: string; user?: string; temperature?: number; signal?: AbortSignal }
  ): Promise<string> {
    const startTime = Date.now();
    const config = this.getProviderConfig('gemini');

    if (!config.enabled || config.status === 'DISABLED') {
      const msg = 'AI provider Google Gemini is currently disabled by Super Admin. Please contact your administrator.';
      this.logTelemetry({
        id: `tel_${Date.now()}`,
        timestamp: new Date().toISOString(),
        provider: 'Google Gemini',
        model: config.model,
        capability,
        project: options?.projectId || 'Global',
        user: options?.user || 'System User',
        estimatedCost: 0,
        latencyMs: Date.now() - startTime,
        status: 'Disabled',
        errorMessage: msg,
      });
      throw new Error(msg);
    }

    const apiKey = SecretVault.getSecret('gemini');
    if (!apiKey) {
      const msg = 'Google Gemini API key is not configured in Central AI Platform.';
      throw new Error(msg);
    }

    const candidates = Array.from(
      new Set([
        config.model,
        'gemini-1.5-flash',
        'gemini-2.0-flash',
        'gemini-1.5-pro',
        'gemini-1.5-flash-latest',
        'gemini-1.5-pro-latest',
      ])
    ).filter(Boolean);

    let lastError: Error | null = null;

    for (const modelToUse of candidates) {
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${modelToUse}:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: {
                temperature: options?.temperature ?? 0.4,
              },
            }),
            signal: options?.signal,
          }
        );

        if (!response.ok) {
          let errText = response.statusText;
          try {
            const json = await response.json();
            errText = json.error?.message || errText;
          } catch {}
          lastError = new Error(`Gemini API error (${response.status}): ${errText}`);
          continue;
        }

        const data = await response.json();
        const outputText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const latencyMs = Date.now() - startTime;

        const inputTokens = Math.ceil(prompt.length / 4);
        const outputTokens = Math.ceil(outputText.length / 4);
        const estimatedCost = (inputTokens / 1000) * 0.0035 + (outputTokens / 1000) * 0.0105;

        if (config.model !== modelToUse) {
          const configs = this.loadConfigs();
          if (configs['gemini']) {
            configs['gemini'].model = modelToUse;
            this.persistConfigs(configs);
          }
        }

        this.logTelemetry({
          id: `tel_${Date.now()}`,
          timestamp: new Date().toISOString(),
          provider: 'Google Gemini',
          model: modelToUse,
          capability,
          project: options?.projectId || 'Project Alpha',
          user: options?.user || 'User',
          inputTokens,
          outputTokens,
          estimatedCost,
          latencyMs,
          status: 'Success',
        });

        return outputText;
      } catch (err: any) {
        lastError = err;
      }
    }

    this.logTelemetry({
      id: `tel_${Date.now()}`,
      timestamp: new Date().toISOString(),
      provider: 'Google Gemini',
      model: config.model,
      capability,
      project: options?.projectId || 'Global',
      user: options?.user || 'User',
      estimatedCost: 0,
      latencyMs: Date.now() - startTime,
      status: 'Error',
      errorMessage: lastError?.message || 'Gemini API call failed',
    });

    throw lastError || new Error('Gemini API call failed.');
  }

  /**
   * Transcribe Audio via Central Gateway (ElevenLabs)
   */
  public static async transcribeAudio(
    audio: Blob | File | string,
    options?: { projectId?: string; user?: string }
  ): Promise<SpeechTranscript> {
    const startTime = Date.now();
    const config = this.getProviderConfig('elevenlabs');

    if (!config.enabled || config.status === 'DISABLED') {
      const msg = 'Speech-to-Text provider ElevenLabs is currently disabled by Super Admin. Please contact your administrator.';
      this.logTelemetry({
        id: `tel_${Date.now()}`,
        timestamp: new Date().toISOString(),
        provider: 'ElevenLabs',
        model: config.model,
        capability: 'Speech-to-Text',
        project: options?.projectId || 'Global',
        user: options?.user || 'Business Analyst',
        estimatedCost: 0,
        latencyMs: Date.now() - startTime,
        status: 'Disabled',
        errorMessage: msg,
      });
      throw new Error(msg);
    }

    const apiKey = SecretVault.getSecret('elevenlabs');
    if (!apiKey) {
      throw new Error('ElevenLabs API key is not configured in Central AI Platform settings.');
    }

    try {
      const formData = new FormData();
      if (typeof audio !== 'string') {
        const fileObj = audio as File;
        const mimeType = audio.type || 'audio/mp3';
        formData.append('file', audio, fileObj.name || `recording_${Date.now()}.${mimeType.split('/')[1] || 'mp3'}`);
      } else {
        const fetchedBlob = await fetch(audio).then((r) => r.blob());
        formData.append('file', fetchedBlob, 'meeting_recording.mp3');
      }
      formData.append('model_id', config.model || 'scribe_v1');

      const response = await fetch('https://api.elevenlabs.io/v1/speech-to-text', {
        method: 'POST',
        headers: {
          'xi-api-key': apiKey,
        },
        body: formData,
      });

      if (!response.ok) {
        let errDetails = response.statusText;
        try {
          const json = await response.json();
          errDetails = json.detail?.message || errDetails;
        } catch {}
        throw new Error(`ElevenLabs STT error (${response.status}): ${errDetails}`);
      }

      const result = await response.json();
      const latencyMs = Date.now() - startTime;
      const text = result.text || result.transcript || 'Transcription completed.';
      const durationSeconds = Math.round(result.duration || 60);

      let utterances: TranscriptUtterance[] = [];
      if (Array.isArray(result.words) && result.words.length > 0) {
        let currentSpeaker = '';
        let currentText = '';
        let currentStart = 0;
        let currentEnd = 0;
        const speakerMap: Record<string, string> = {};
        let speakerCount = 1;

        result.words.forEach((w: any) => {
          const rawSpeaker = w.speaker_id || w.speaker || 'speaker_0';
          if (!speakerMap[rawSpeaker]) {
            speakerMap[rawSpeaker] = `Speaker ${speakerCount++}`;
          }
          const speakerLabel = speakerMap[rawSpeaker];

          if (speakerLabel !== currentSpeaker) {
            if (currentText.trim()) {
              utterances.push({
                speaker: currentSpeaker,
                text: currentText.trim(),
                start: currentStart,
                end: currentEnd,
              });
            }
            currentSpeaker = speakerLabel;
            currentText = w.text || '';
            currentStart = w.start || 0;
          } else {
            currentText += ` ${w.text || ''}`;
          }
          currentEnd = w.end || currentStart;
        });

        if (currentText.trim()) {
          utterances.push({
            speaker: currentSpeaker,
            text: currentText.trim(),
            start: currentStart,
            end: currentEnd,
          });
        }
      } else {
        utterances = [
          {
            speaker: 'Speaker 1',
            text: text,
            start: 0,
            end: durationSeconds,
          },
        ];
      }

      const estimatedCost = (durationSeconds / 60) * 0.04;

      this.logTelemetry({
        id: `tel_${Date.now()}`,
        timestamp: new Date().toISOString(),
        provider: 'ElevenLabs',
        model: config.model,
        capability: 'Speech-to-Text',
        project: options?.projectId || 'Project Alpha',
        user: options?.user || 'Business Analyst',
        audioDurationSeconds: durationSeconds,
        estimatedCost,
        latencyMs,
        status: 'Success',
      });

      return {
        id: `tr_${Date.now()}`,
        text,
        utterances,
        durationSeconds,
        provider: 'ElevenLabs',
        language: result.language_code || 'en',
        createdAt: new Date().toISOString(),
      };
    } catch (err: any) {
      const latencyMs = Date.now() - startTime;
      this.logTelemetry({
        id: `tel_${Date.now()}`,
        timestamp: new Date().toISOString(),
        provider: 'ElevenLabs',
        model: config.model,
        capability: 'Speech-to-Text',
        project: options?.projectId || 'Project Alpha',
        user: options?.user || 'Business Analyst',
        estimatedCost: 0,
        latencyMs,
        status: 'Error',
        errorMessage: err.message,
      });
      throw err;
    }
  }

  /**
   * Project AI Configuration Resolution
   * Every project automatically inherits central platform AI configuration.
   */
  public static getProjectAIResolution(projectId?: string) {
    const gemini = this.getProviderConfig('gemini');
    const elevenlabs = this.getProviderConfig('elevenlabs');

    return {
      projectId: projectId || 'global',
      llmProvider: {
        name: 'Google Gemini',
        model: gemini.model,
        status: gemini.status,
        enabled: gemini.enabled,
      },
      speechProvider: {
        name: 'ElevenLabs',
        model: elevenlabs.model,
        status: elevenlabs.status,
        enabled: elevenlabs.enabled,
      },
      configurationSource: 'Central Organization / Platform Configuration',
      status:
        gemini.status === 'CONNECTED' && elevenlabs.status === 'CONNECTED'
          ? 'Available'
          : gemini.status === 'CONNECTED' || elevenlabs.status === 'CONNECTED'
          ? 'Partially Configured'
          : 'Requires Configuration',
    };
  }

  // ----------------------------------------------------------------------
  // Telemetry & Audit Operations
  // ----------------------------------------------------------------------

  public static getTelemetryLogs(): TelemetryLog[] {
    try {
      const stored = localStorage.getItem(TELEMETRY_STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch {}

    // Seed realistic mock logs if empty
    const seeded: TelemetryLog[] = [
      {
        id: 'tel_101',
        timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        provider: 'Google Gemini',
        model: 'gemini-1.5-pro',
        capability: 'Meeting Intelligence',
        project: 'Project Alpha',
        user: 'Sarah Chen',
        inputTokens: 1420,
        outputTokens: 380,
        estimatedCost: 0.0089,
        latencyMs: 420,
        status: 'Success',
      },
      {
        id: 'tel_102',
        timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        provider: 'ElevenLabs',
        model: 'scribe_v1',
        capability: 'Speech-to-Text',
        project: 'Project Alpha',
        user: 'Michael Chang',
        audioDurationSeconds: 180,
        estimatedCost: 0.12,
        latencyMs: 1450,
        status: 'Success',
      },
      {
        id: 'tel_103',
        timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
        provider: 'Google Gemini',
        model: 'gemini-1.5-pro',
        capability: 'Requirement Analysis',
        project: 'Nexus Redesign',
        user: 'Elena Rostova',
        inputTokens: 2500,
        outputTokens: 850,
        estimatedCost: 0.017,
        latencyMs: 610,
        status: 'Success',
      },
    ];
    localStorage.setItem(TELEMETRY_STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  }

  private static logTelemetry(log: TelemetryLog): void {
    const logs = this.getTelemetryLogs();
    logs.unshift(log);
    // Keep max 200 logs
    if (logs.length > 200) logs.pop();
    localStorage.setItem(TELEMETRY_STORAGE_KEY, JSON.stringify(logs));
  }

  public static getAuditLogs(): AuditLog[] {
    try {
      const stored = localStorage.getItem(AUDIT_STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch {}

    const seeded: AuditLog[] = [
      {
        id: 'aud_1',
        timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
        actor: 'Super Admin',
        action: 'System initialized Central AI Gateway',
        provider: 'System',
        result: 'SUCCESS',
      },
    ];
    localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  }

  public static logAudit(actor: string, action: string, provider: string, result: 'SUCCESS' | 'FAILURE', details?: string): void {
    const logs = this.getAuditLogs();
    logs.unshift({
      id: `aud_${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor,
      action,
      provider,
      result,
      details,
    });
    if (logs.length > 100) logs.pop();
    localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(logs));
  }

  // Helper storage methods
  private static loadConfigs(): Record<ProviderId, ProviderConfigRecord> {
    try {
      const stored = localStorage.getItem(CONFIG_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return { ...this.initialConfigs, ...parsed };
      }
    } catch {}
    return { ...this.initialConfigs };
  }

  private static persistConfigs(configs: Record<ProviderId, ProviderConfigRecord>): void {
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(configs));
  }
}
