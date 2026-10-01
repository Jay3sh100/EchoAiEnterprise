import type { AIProvider, AIModel, AICapability, AITelemetryLog, AIPrompt, AIGovernancePolicy } from '../types/aiPlatform';

export async function getAiProviders(): Promise<AIProvider[]> {
  return Promise.resolve([
    { id: 'prov_gemini', name: 'Google Gemini', logo: 'https://cdn.worldvectorlogo.com/logos/google-bard.svg', category: 'LLM', status: 'Connected', keyStatus: 'Valid', modelsAvailable: 4, lastHealthCheck: '1 min ago', latencyMs: 340, errorRate: 0.1, isConfigured: true },
    { id: 'prov_openai', name: 'OpenAI', logo: 'https://cdn.worldvectorlogo.com/logos/openai-2.svg', category: 'LLM', status: 'Connected', keyStatus: 'Valid', modelsAvailable: 8, lastHealthCheck: '2 mins ago', latencyMs: 520, errorRate: 0.5, isConfigured: true },
    { id: 'prov_claude', name: 'Anthropic Claude', logo: 'https://cdn.worldvectorlogo.com/logos/anthropic.svg', category: 'LLM', status: 'Error', keyStatus: 'Invalid', modelsAvailable: 0, lastHealthCheck: '5 mins ago', latencyMs: 0, errorRate: 100, isConfigured: true },
    { id: 'prov_azure', name: 'Azure OpenAI', logo: 'https://cdn.worldvectorlogo.com/logos/azure-1.svg', category: 'LLM', status: 'Disconnected', keyStatus: 'Missing', modelsAvailable: 0, lastHealthCheck: 'Never', latencyMs: 0, errorRate: 0, isConfigured: false },
    { id: 'prov_ollama', name: 'Ollama (Local)', logo: 'https://ollama.com/public/icon-64x64.png', category: 'LLM', status: 'Disconnected', keyStatus: 'Missing', modelsAvailable: 0, lastHealthCheck: 'Never', latencyMs: 0, errorRate: 0, isConfigured: false },
    { id: 'prov_deepgram', name: 'Deepgram', logo: 'https://cdn.worldvectorlogo.com/logos/deepgram.svg', category: 'Speech', status: 'Connected', keyStatus: 'Valid', modelsAvailable: 2, lastHealthCheck: '3 mins ago', latencyMs: 150, errorRate: 0.05, isConfigured: true },
    { id: 'prov_pinecone', name: 'Pinecone', logo: 'https://cdn.worldvectorlogo.com/logos/pinecone.svg', category: 'Vector DB', status: 'Connected', keyStatus: 'Valid', modelsAvailable: 1, lastHealthCheck: '1 min ago', latencyMs: 80, errorRate: 0, isConfigured: true },
    { id: 'prov_voyage', name: 'Voyage AI', logo: 'https://voyageai.com/favicon.png', category: 'Embedding', status: 'Connected', keyStatus: 'Valid', modelsAvailable: 2, lastHealthCheck: '4 mins ago', latencyMs: 250, errorRate: 0, isConfigured: true },
    { id: 'prov_gvision', name: 'Google Vision', logo: 'https://cdn.worldvectorlogo.com/logos/google-cloud-1.svg', category: 'Vision', status: 'Disconnected', keyStatus: 'Missing', modelsAvailable: 0, lastHealthCheck: 'Never', latencyMs: 0, errorRate: 0, isConfigured: false },
  ]);
}

export async function getAiModels(): Promise<AIModel[]> {
  return Promise.resolve([
    { id: 'mod_gemini_15_pro', providerId: 'prov_gemini', name: 'Gemini 1.5 Pro', contextWindow: 2097152, inputCostPer1k: 0.0035, outputCostPer1k: 0.0105, latencyMs: 450, qualityRating: 4.8, status: 'Active', isDefault: true },
    { id: 'mod_gemini_15_flash', providerId: 'prov_gemini', name: 'Gemini 1.5 Flash', contextWindow: 1048576, inputCostPer1k: 0.00035, outputCostPer1k: 0.00105, latencyMs: 210, qualityRating: 4.5, status: 'Active', isDefault: false },
    { id: 'mod_gpt4o', providerId: 'prov_openai', name: 'GPT-4o', contextWindow: 128000, inputCostPer1k: 0.005, outputCostPer1k: 0.015, latencyMs: 550, qualityRating: 4.9, status: 'Active', isDefault: false },
    { id: 'mod_gpt35', providerId: 'prov_openai', name: 'GPT-3.5 Turbo', contextWindow: 16384, inputCostPer1k: 0.0005, outputCostPer1k: 0.0015, latencyMs: 250, qualityRating: 4.1, status: 'Deprecated', isDefault: false },
  ]);
}

export async function getAiCapabilities(): Promise<AICapability[]> {
  return Promise.resolve([
    {
      id: 'cap_meeting',
      name: 'Meeting Intelligence',
      category: 'Analysis',
      description: 'Summarize meetings, extract actions.',
      mappedProviderId: 'prov_gemini',
      mappedModelId: 'mod_gemini_15_pro',
      fallbackChain: ['prov_openai', 'prov_claude'],
      temperature: 0.2,
      topP: 0.9,
      maxTokens: 4096,
      contextWindow: 128000,
      retries: 2,
      timeoutMs: 30000,
      isEnabled: true,
      avgLatencyMs: 850,
      successRate: 99.2,
      avgCostPerRun: 0.04
    },
    {
      id: 'cap_docgen',
      name: 'Document Generation',
      category: 'Documentation',
      description: 'Generate PRDs, summaries, and technical docs.',
      mappedProviderId: 'prov_claude',
      mappedModelId: 'mod_claude_3_opus',
      fallbackChain: ['prov_gemini'],
      temperature: 0.4,
      topP: 0.95,
      maxTokens: 8192,
      contextWindow: 200000,
      retries: 3,
      timeoutMs: 45000,
      isEnabled: true,
      avgLatencyMs: 1200,
      successRate: 98.5,
      avgCostPerRun: 0.12
    },
    {
      id: 'cap_copilot',
      name: 'AI Project Copilot',
      category: 'Assistant',
      description: 'Conversational interface for project knowledge.',
      mappedProviderId: 'prov_openai',
      mappedModelId: 'mod_gpt4o',
      fallbackChain: ['prov_claude'],
      temperature: 0.7,
      topP: 1.0,
      maxTokens: 2048,
      contextWindow: 128000,
      retries: 1,
      timeoutMs: 15000,
      isEnabled: true,
      avgLatencyMs: 450,
      successRate: 99.8,
      avgCostPerRun: 0.01
    },
    {
      id: 'cap_risk',
      name: 'Risk Intelligence',
      category: 'Analysis',
      description: 'Analyze project data to identify hidden risks.',
      mappedProviderId: 'prov_claude',
      mappedModelId: 'mod_claude_3_opus',
      fallbackChain: ['prov_openai'],
      temperature: 0.1,
      topP: 0.8,
      maxTokens: 4096,
      contextWindow: 200000,
      retries: 3,
      timeoutMs: 60000,
      isEnabled: true,
      avgLatencyMs: 2500,
      successRate: 97.4,
      avgCostPerRun: 0.08
    },
    {
      id: 'cap_req',
      name: 'Requirement Intelligence',
      category: 'Engineering',
      description: 'Extract and formulate engineering requirements.',
      mappedProviderId: 'prov_gemini',
      mappedModelId: 'mod_gemini_15_pro',
      fallbackChain: ['prov_openai'],
      temperature: 0.2,
      topP: 0.9,
      maxTokens: 8192,
      contextWindow: 2097152,
      retries: 2,
      timeoutMs: 45000,
      isEnabled: true,
      avgLatencyMs: 1100,
      successRate: 99.1,
      avgCostPerRun: 0.05
    },
    {
      id: 'cap_health',
      name: 'Project Health Engine',
      category: 'Analysis',
      description: 'Calculate overall project health and trajectory.',
      mappedProviderId: 'prov_openai',
      mappedModelId: 'mod_gpt4o',
      fallbackChain: ['prov_gemini'],
      temperature: 0.3,
      topP: 0.85,
      maxTokens: 4096,
      contextWindow: 128000,
      retries: 2,
      timeoutMs: 30000,
      isEnabled: true,
      avgLatencyMs: 600,
      successRate: 99.5,
      avgCostPerRun: 0.02
    },
    {
      id: 'cap_kg',
      name: 'Knowledge Graph',
      category: 'Data',
      description: 'Extract relationships for the PIE Graph.',
      mappedProviderId: 'prov_ollama',
      mappedModelId: 'mod_llama3',
      fallbackChain: [],
      temperature: 0.1,
      topP: 0.8,
      maxTokens: 16384,
      contextWindow: 32000,
      retries: 1,
      timeoutMs: 120000,
      isEnabled: true,
      avgLatencyMs: 4000,
      successRate: 95.0,
      avgCostPerRun: 0
    },
    {
      id: 'cap_speech',
      name: 'Speech To Text',
      category: 'Audio',
      description: 'Transcribe meeting audio files.',
      mappedProviderId: 'prov_deepgram',
      mappedModelId: 'mod_nova_3',
      fallbackChain: [],
      temperature: 0,
      topP: 1.0,
      maxTokens: 0,
      contextWindow: 0,
      retries: 2,
      timeoutMs: 120000,
      isEnabled: true,
      avgLatencyMs: 2500,
      successRate: 98.9,
      avgCostPerRun: 0.03
    },
    {
      id: 'cap_embed',
      name: 'Embeddings',
      category: 'Data',
      description: 'Generate vector embeddings for semantic search.',
      mappedProviderId: 'prov_voyage',
      mappedModelId: 'mod_voyage_large',
      fallbackChain: ['prov_openai'],
      temperature: 0,
      topP: 1.0,
      maxTokens: 0,
      contextWindow: 0,
      retries: 3,
      timeoutMs: 10000,
      isEnabled: true,
      avgLatencyMs: 150,
      successRate: 99.9,
      avgCostPerRun: 0.001
    },
    {
      id: 'cap_ocr',
      name: 'OCR',
      category: 'Vision',
      description: 'Extract text from scanned documents and images.',
      mappedProviderId: null,
      mappedModelId: null,
      fallbackChain: [],
      temperature: 0,
      topP: 1.0,
      maxTokens: 0,
      contextWindow: 0,
      retries: 0,
      timeoutMs: 0,
      isEnabled: false,
      avgLatencyMs: 0,
      successRate: 0,
      avgCostPerRun: 0
    }
  ]);
}

export async function getAiTelemetry(): Promise<AITelemetryLog[]> {
  const logs: AITelemetryLog[] = [];
  const providers = ['Google Gemini', 'OpenAI', 'Anthropic Claude', 'Ollama (Local)'];
  const models = ['Gemini 1.5 Pro', 'GPT-4o', 'Claude 3 Opus', 'Llama 3'];
  const capabilities = ['Meeting Intelligence', 'Document Generation', 'AI Project Copilot', 'Risk Intelligence', 'Requirement Intelligence', 'Project Health Engine', 'Knowledge Graph'];
  const projects = ['Alpha Launch', 'Project Titan', 'Nexus Redesign', 'Internal Ops'];
  const workspaces = ['Engineering', 'Product', 'Design', 'Executive'];
  const users = ['Sarah Chen', 'Michael Chang', 'Elena Rostova', 'David Kim', 'System Agent'];
  const statuses = ['Success', 'Success', 'Success', 'Success', 'Success', 'Success', 'Success', 'Success', 'Error', 'Timeout', 'Rate Limited'];
  const errorTypes = ['RateLimitExceeded', 'ConnectionTimeout', 'ContextWindowExceeded', 'ProviderInternalError'];

  const now = new Date();

  for (let i = 0; i < 120; i++) {
    // Generate dates over the last 30 days
    const logDate = new Date(now.getTime() - (Math.random() * 30 * 24 * 60 * 60 * 1000));
    
    const status = statuses[Math.floor(Math.random() * statuses.length)] as any;
    const isError = status !== 'Success';
    
    const providerIdx = Math.floor(Math.random() * providers.length);
    const inTokens = Math.floor(Math.random() * 50000) + 1000;
    const outTokens = isError ? 0 : Math.floor(Math.random() * 4000) + 100;
    
    logs.push({
      id: `tel_${1000 + i}`,
      timestamp: logDate.toISOString(),
      provider: providers[providerIdx],
      model: models[providerIdx], // Keep it somewhat realistic
      capability: capabilities[Math.floor(Math.random() * capabilities.length)],
      executionTimeMs: isError ? Math.floor(Math.random() * 15000) + 5000 : Math.floor(Math.random() * 4000) + 500,
      latencyMs: Math.floor(Math.random() * 500) + 150,
      inputTokens: inTokens,
      outputTokens: outTokens,
      estimatedCost: (inTokens * 0.000005) + (outTokens * 0.000015),
      organization: 'EchoAI',
      project: projects[Math.floor(Math.random() * projects.length)],
      workspace: workspaces[Math.floor(Math.random() * workspaces.length)],
      user: users[Math.floor(Math.random() * users.length)],
      status: status,
      retryCount: isError ? Math.floor(Math.random() * 3) + 1 : (Math.random() > 0.8 ? 1 : 0),
      errorType: isError ? errorTypes[Math.floor(Math.random() * errorTypes.length)] : undefined,
      promptVersion: `v${Math.floor(Math.random() * 3) + 1}.${Math.floor(Math.random() * 5)}`
    });
  }

  // Sort by newest first
  return Promise.resolve(logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
}

export async function getAiPrompts(): Promise<AIPrompt[]> {
  const defaultVersions = (content: string) => [
    { id: `ver_${Math.random().toString(36).substring(7)}`, version: 'v1.0', content: content + '\n\nMake it brief.', status: 'Archived' as const, author: 'System', createdAt: '2026-06-01T10:00:00Z' },
    { id: `ver_${Math.random().toString(36).substring(7)}`, version: 'v1.1', content, status: 'Active' as const, author: 'Sarah Chen', createdAt: '2026-07-15T14:30:00Z', changeNotes: 'Improved formatting instructions.' },
    { id: `ver_${Math.random().toString(36).substring(7)}`, version: 'v1.2-draft', content: content + '\n\nInclude a matrix format.', status: 'Draft' as const, author: 'Michael Chang', createdAt: '2026-07-27T09:15:00Z' }
  ];

  return Promise.resolve([
    {
      id: 'prm_meeting',
      name: 'Meeting Summary',
      capabilityId: 'cap_meeting',
      description: 'Extracts action items, decisions, and summaries from meeting transcripts.',
      variables: ['transcript', 'attendees'],
      versions: defaultVersions('Analyze the following meeting transcript. Extract the key decisions made and all action items assigned. Structure the output clearly.\n\nAttendees: {{attendees}}\n\nTranscript: {{transcript}}'),
      activeVersionId: '' // Will set below
    },
    {
      id: 'prm_req',
      name: 'Requirement Extraction',
      capabilityId: 'cap_req',
      description: 'Translates unstructured text into structured engineering requirements.',
      variables: ['context', 'document_text'],
      versions: defaultVersions('You are a technical business analyst. Extract all functional and non-functional requirements from the text below.\n\nContext: {{context}}\n\nText: {{document_text}}'),
      activeVersionId: ''
    },
    {
      id: 'prm_brd',
      name: 'BRD Generator',
      capabilityId: 'cap_docgen',
      description: 'Generates a Business Requirements Document (BRD).',
      variables: ['project_name', 'objectives', 'stakeholders'],
      versions: [
        { id: 'v_brd_1', version: 'v2.0', content: 'Generate a comprehensive BRD for project {{project_name}}. Objectives: {{objectives}}. Stakeholders: {{stakeholders}}.', status: 'Active', author: 'System', createdAt: '2026-05-10T00:00:00Z' },
        { id: 'v_brd_2', version: 'v2.1', content: 'Generate a comprehensive BRD for project {{project_name}}. Include ROI estimates. Objectives: {{objectives}}. Stakeholders: {{stakeholders}}.', status: 'Pending Approval', author: 'David Kim', createdAt: '2026-07-28T10:00:00Z', changeNotes: 'Added ROI section requirement.' }
      ],
      activeVersionId: 'v_brd_1'
    },
    {
      id: 'prm_frd',
      name: 'FRD Generator',
      capabilityId: 'cap_docgen',
      description: 'Generates a Functional Requirements Document (FRD).',
      variables: ['project_name', 'features'],
      versions: defaultVersions('Create a detailed FRD for {{project_name}} based on these features: {{features}}.'),
      activeVersionId: ''
    },
    {
      id: 'prm_prd',
      name: 'PRD Generator',
      capabilityId: 'cap_docgen',
      description: 'Generates a Product Requirements Document (PRD).',
      variables: ['product_name', 'target_audience', 'user_stories'],
      versions: defaultVersions('Write a PRD for {{product_name}}. Target audience is {{target_audience}}. Incorporate these stories: {{user_stories}}.'),
      activeVersionId: ''
    },
    {
      id: 'prm_srs',
      name: 'SRS Generator',
      capabilityId: 'cap_docgen',
      description: 'Generates a Software Requirements Specification (SRS).',
      variables: ['system_architecture', 'functional_reqs'],
      versions: defaultVersions('Generate an SRS document formatted in Markdown. Architecture: {{system_architecture}}. Reqs: {{functional_reqs}}.'),
      activeVersionId: ''
    },
    {
      id: 'prm_decision',
      name: 'Decision Detection',
      capabilityId: 'cap_kg',
      description: 'Detects implicit and explicit decisions made within project communications.',
      variables: ['communication_log'],
      versions: defaultVersions('Read the communication log and list every decision made, who made it, and the rationale. Log: {{communication_log}}'),
      activeVersionId: ''
    },
    {
      id: 'prm_risk',
      name: 'Risk Detection',
      capabilityId: 'cap_risk',
      description: 'Scans documents and tasks for potential project risks.',
      variables: ['project_data'],
      versions: defaultVersions('Act as a risk manager. Identify schedule, budget, and technical risks from this data: {{project_data}}'),
      activeVersionId: ''
    },
    {
      id: 'prm_health',
      name: 'Project Health Assessment',
      capabilityId: 'cap_health',
      description: 'Calculates the overall health narrative of the project.',
      variables: ['metrics', 'recent_blockers'],
      versions: defaultVersions('Based on metrics {{metrics}} and blockers {{recent_blockers}}, provide a project health summary (Red/Yellow/Green) and 3 bullet points of justification.'),
      activeVersionId: ''
    },
    {
      id: 'prm_exec',
      name: 'Executive Report',
      capabilityId: 'cap_docgen',
      description: 'Generates a high-level executive summary report.',
      variables: ['portfolio_data'],
      versions: defaultVersions('Write a 1-page executive summary for the C-suite based on this portfolio data: {{portfolio_data}}. Keep it highly concise.'),
      activeVersionId: ''
    },
    {
      id: 'prm_copilot',
      name: 'AI Copilot System Prompt',
      capabilityId: 'cap_copilot',
      description: 'Core system instruction for the conversational Copilot.',
      variables: ['user_role', 'project_context'],
      versions: defaultVersions('You are the EchoAI Project Copilot. The user is a {{user_role}}. Current project context: {{project_context}}. Be helpful, concise, and professional.'),
      activeVersionId: ''
    }
  ].map(p => {
    if (!p.activeVersionId) {
      const active = p.versions.find(v => v.status === 'Active');
      p.activeVersionId = active ? active.id : null;
    }
    return p;
  }));
}

export async function getAiGovernancePolicy(): Promise<AIGovernancePolicy> {
  return Promise.resolve({
    allowedProviders: ['prov_gemini', 'prov_openai', 'prov_claude', 'prov_ollama'],
    allowedModels: ['mod_gemini_15_pro', 'mod_gpt4o', 'mod_claude_3_opus', 'mod_llama3'],
    dailyCostLimit: 500,
    monthlyCostLimit: 10000,
    maxTokensPerUserDay: 150000,
    dataResidency: 'Global',
    piiMaskingEnabled: true,
    maskEmails: true,
    maskPhones: true,
    requirePromptApproval: true,
    restrictedWorkspaces: ['ws_legal', 'ws_finance']
  });
}
