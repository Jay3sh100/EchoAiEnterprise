export const MOCK_ORG_AI_DATA = {
  overview: {
    currentProvider: 'Google Gemini',
    primaryLLM: 'Gemini 1.5 Pro',
    sttProvider: 'Whisper.cpp',
    embeddingModel: 'text-embedding-004',
    monthlyUsage: '142.5M Tokens',
    estimatedCost: '$4,150.00',
    status: 'Operational',
  },
  providers: {
    llm: [
      { id: 'google_gemini', name: 'Google Gemini', supported: true, enabled: true, isDefault: true, latency: '120ms' },
      { id: 'openai', name: 'OpenAI', supported: true, enabled: true, isDefault: false, latency: '350ms' },
      { id: 'claude', name: 'Claude', supported: true, enabled: true, isDefault: false, latency: '400ms' },
      { id: 'azure_openai', name: 'Azure OpenAI', supported: true, enabled: false, isDefault: false, latency: '-' },
      { id: 'openrouter', name: 'OpenRouter', supported: true, enabled: false, isDefault: false, latency: '-' },
      { id: 'ollama', name: 'Ollama', supported: true, enabled: false, isDefault: false, latency: '-' },
      { id: 'lm_studio', name: 'LM Studio', supported: true, enabled: false, isDefault: false, latency: '-' }
    ],
    stt: [
      { id: 'whisper_cpp', name: 'Whisper.cpp', supported: true, enabled: true, isDefault: true },
      { id: 'openai_whisper', name: 'OpenAI Whisper', supported: true, enabled: false, isDefault: false },
      { id: 'deepgram', name: 'Deepgram', supported: true, enabled: false, isDefault: false },
      { id: 'assemblyai', name: 'AssemblyAI', supported: true, enabled: false, isDefault: false },
      { id: 'elevenlabs', name: 'ElevenLabs', supported: true, enabled: false, isDefault: false }
    ]
  },
  apiKeys: [
    { id: 'key_1', provider: 'Google Gemini', status: 'Active', lastUsed: '2 mins ago', expiry: '2027-01-01', health: 'Healthy', maskedKey: 'AIzaSy...v9Xk' },
    { id: 'key_2', provider: 'OpenAI', status: 'Active', lastUsed: '1 hour ago', expiry: '2026-12-31', health: 'Healthy', maskedKey: 'sk-proj-...8B3a' },
    { id: 'key_3', provider: 'Claude', status: 'Active', lastUsed: '4 hours ago', expiry: 'Never', health: 'Healthy', maskedKey: 'sk-ant-...f91Z' },
  ],
  capabilityRouting: [
    { capability: 'Meeting Summaries', model: 'Gemini 1.5 Pro' },
    { capability: 'BRD Generation', model: 'Claude 3.5 Sonnet' },
    { capability: 'Requirement Extraction', model: 'Gemini 1.5 Pro' },
    { capability: 'Risk Detection', model: 'GPT-4o' },
    { capability: 'Decision Intelligence', model: 'Claude 3.5 Sonnet' },
    { capability: 'AI Chat', model: 'Gemini 1.5 Flash' },
    { capability: 'Project Health', model: 'GPT-4o' },
    { capability: 'Workflow Automation', model: 'Claude 3.5 Sonnet' },
    { capability: 'Translation', model: 'Gemini 1.5 Pro' },
    { capability: 'Speech Recognition', model: 'Whisper.cpp (Local)' },
  ],
  policies: {
    temperature: 0.7,
    maxTokens: 8192,
    contextWindow: 128000,
    retries: 3,
    timeoutMs: 30000,
    fallbackModel: 'GPT-4o Mini',
    costLimits: {
      daily: 500,
      monthly: 10000
    },
    usageLimits: {
      dailyTokens: 10000000,
      monthlyTokens: 250000000
    }
  },
  analytics: {
    requestsToday: 42850,
    requestsMonth: 1250420,
    totalTokens: 142500000,
    avgResponseTime: '245ms',
    estimatedCost: 4150.00,
    topFeatures: [
      { name: 'Meeting Summaries', usage: '35%' },
      { name: 'AI Chat', usage: '28%' },
      { name: 'Requirement Extraction', usage: '20%' },
      { name: 'Workflow Automation', usage: '12%' },
      { name: 'Other', usage: '5%' }
    ],
    topTeams: [
      { name: 'Product Management', usage: '42%' },
      { name: 'Engineering', usage: '30%' },
      { name: 'Business Analysts', usage: '18%' },
      { name: 'Executive', usage: '10%' }
    ],
    providerUsage: [
      { provider: 'Google Gemini', percentage: 55 },
      { provider: 'Claude', percentage: 25 },
      { provider: 'OpenAI', percentage: 20 },
    ],
    chartData: [
      { date: 'Mon', requests: 12000 },
      { date: 'Tue', requests: 18000 },
      { date: 'Wed', requests: 25000 },
      { date: 'Thu', requests: 31000 },
      { date: 'Fri', requests: 42850 },
      { date: 'Sat', requests: 5000 },
      { date: 'Sun', requests: 4000 },
    ]
  },
  modelHealth: [
    { model: 'Gemini 1.5 Pro', availability: '99.99%', latency: '120ms', errorRate: '0.01%', successRate: '99.99%', status: 'Operational' },
    { model: 'Claude 3.5 Sonnet', availability: '99.95%', latency: '400ms', errorRate: '0.05%', successRate: '99.95%', status: 'Operational' },
    { model: 'GPT-4o', availability: '99.90%', latency: '350ms', errorRate: '0.12%', successRate: '99.88%', status: 'Degraded Performance' },
    { model: 'Whisper.cpp', availability: '100%', latency: '85ms', errorRate: '0.00%', successRate: '100%', status: 'Operational' },
  ],
  auditLog: [
    { id: 1, action: 'API Key Updated', detail: 'OpenAI key rotated', user: 'Admin User', time: '10 mins ago' },
    { id: 2, action: 'Provider Changed', detail: 'Set Gemini as Default', user: 'Admin User', time: '2 hours ago' },
    { id: 3, action: 'Policy Update', detail: 'Changed Max Tokens to 8192', user: 'Admin User', time: '1 day ago' },
    { id: 4, action: 'Fallback Triggered', detail: 'GPT-4o failed, fell back to GPT-4o Mini', user: 'System', time: '2 days ago' },
    { id: 5, action: 'Permission Changes', detail: 'Granted BA AI Viewer access', user: 'Admin User', time: '1 week ago' }
  ]
};
