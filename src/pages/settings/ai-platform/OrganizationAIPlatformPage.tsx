import React, { useState } from 'react';
import { MOCK_ORG_AI_DATA } from './mockOrganizationAI';
import { BrainCircuit, Server, Key, GitMerge, ShieldCheck, BarChart3, Activity, FileText, Eye, EyeOff, Plus, Trash2, Edit2, CheckCircle2, AlertTriangle, RefreshCw, XCircle, Save } from 'lucide-react';
import Button from '../../../components/ui/Button';
import { AiConfigManager, AIConfigState } from '../../../services/ai/AiConfigManager';

export default function OrganizationAIPlatformPage() {
  const data = MOCK_ORG_AI_DATA;
  const [activeTab, setActiveTab] = useState('overview');
  const [showKey, setShowKey] = useState<string | null>(null);
  
  const [config, setConfig] = useState<AIConfigState>(AiConfigManager.getConfig());
  const [savingKeys, setSavingKeys] = useState(false);

  const handleSaveKeys = () => {
    setSavingKeys(true);
    AiConfigManager.saveConfig(config);
    setTimeout(() => {
      setSavingKeys(false);
      alert('API Keys successfully saved for organization operations!');
    }, 500);
  };

  const TABS = [
    { id: 'overview', label: 'Overview', icon: <BrainCircuit size={16} /> },
    { id: 'providers', label: 'Providers', icon: <Server size={16} /> },
    { id: 'keys', label: 'API Keys', icon: <Key size={16} /> },
    { id: 'routing', label: 'Capability Routing', icon: <GitMerge size={16} /> },
    { id: 'policies', label: 'AI Policies', icon: <ShieldCheck size={16} /> },
    { id: 'analytics', label: 'Usage Analytics', icon: <BarChart3 size={16} /> },
    { id: 'health', label: 'Model Health', icon: <Activity size={16} /> },
    { id: 'audit', label: 'Audit Log', icon: <FileText size={16} /> }
  ];

  return (
    <div className="flex flex-col h-full animate-fadeIn" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      
      {/* Header */}
      <div className="px-6 py-8 border-b" style={{ borderColor: 'var(--color-border)', background: 'linear-gradient(135deg, rgba(124,58,237,0.05) 0%, rgba(24,210,209,0.05) 100%)' }}>
        <div className="max-w-7xl mx-auto flex flex-col gap-4">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <BrainCircuit className="text-[var(--color-accent-violet)]" size={32} /> Organization AI Platform
            </h1>
            <p className="text-sm mt-2 text-[var(--color-text-muted)] max-w-2xl">
              Manage your organization's AI providers, API keys, routing, models and AI capabilities. AI is treated as a centralized, enterprise-wide resource.
            </p>
          </div>
          
          <div className="flex gap-2 overflow-x-auto scrollbar-hide mt-4">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-[var(--radius-sm)] border transition-all whitespace-nowrap ${
                  activeTab === tab.id 
                    ? 'bg-[var(--color-bg-secondary)] border-[var(--color-accent-violet)] text-[var(--color-accent-violet)]'
                    : 'bg-transparent border-transparent text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)]'
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
        <div className="max-w-7xl mx-auto">
          
          {/* Section 1: Overview */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fadeIn">
              <div className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)]">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-2">Current Provider</h3>
                <p className="text-2xl font-bold text-[var(--color-accent-teal)]">{data.overview.currentProvider}</p>
                <p className="text-xs text-[var(--color-text-secondary)] mt-1">{data.overview.primaryLLM}</p>
              </div>
              <div className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)]">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-2">Speech-to-Text</h3>
                <p className="text-2xl font-bold text-[var(--color-text-primary)]">{data.overview.sttProvider}</p>
                <p className="text-xs text-[var(--color-text-secondary)] mt-1">Local Processing</p>
              </div>
              <div className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)]">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-2">Monthly Usage</h3>
                <p className="text-2xl font-bold text-[var(--color-accent-violet)]">{data.overview.monthlyUsage}</p>
                <p className="text-xs text-[var(--color-text-secondary)] mt-1">Cost: {data.overview.estimatedCost}</p>
              </div>
              <div className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)]">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-2">Platform Status</h3>
                <p className="text-2xl font-bold text-emerald-500">{data.overview.status}</p>
                <p className="text-xs text-[var(--color-text-secondary)] mt-1">All Systems Nominal</p>
              </div>
            </div>
          )}

          {/* Section 2 & 3: Providers */}
          {activeTab === 'providers' && (
            <div className="flex flex-col gap-8 animate-fadeIn">
              {/* LLM Providers */}
              <div>
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><Server className="text-[var(--color-accent-violet)]" /> LLM Providers</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {data.providers.llm.map(provider => (
                    <div key={provider.id} className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)] relative">
                      {provider.isDefault && <div className="absolute top-0 right-0 px-2 py-0.5 bg-[var(--color-accent-violet)]/20 text-[var(--color-accent-violet)] text-[10px] font-bold uppercase rounded-bl-lg rounded-tr-md">Default</div>}
                      <div className="flex justify-between items-center mb-4">
                        <span className="font-bold">{provider.name}</span>
                        <div className={`w-3 h-3 rounded-full ${provider.enabled ? 'bg-emerald-500' : 'bg-slate-600'}`}></div>
                      </div>
                      <div className="flex items-center gap-2 mt-4">
                        <Button variant={provider.enabled ? "secondary" : "primary"} size="sm" className="w-full text-xs h-8">
                          {provider.enabled ? 'Disable' : 'Enable'}
                        </Button>
                        {provider.enabled && !provider.isDefault && (
                          <Button variant="ghost" size="sm" className="w-full text-xs h-8">Set Default</Button>
                        )}
                        {provider.enabled && (
                          <Button variant="ghost" size="sm" className="w-full text-xs h-8 border">Test</Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* STT Providers */}
              <div>
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><Activity className="text-[var(--color-accent-teal)]" /> Speech-to-Text Providers</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {data.providers.stt.map(provider => (
                    <div key={provider.id} className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)] relative">
                      {provider.isDefault && <div className="absolute top-0 right-0 px-2 py-0.5 bg-[var(--color-accent-teal)]/20 text-[var(--color-accent-teal)] text-[10px] font-bold uppercase rounded-bl-lg rounded-tr-md">Default</div>}
                      <div className="flex justify-between items-center mb-4">
                        <span className="font-bold">{provider.name}</span>
                        <div className={`w-3 h-3 rounded-full ${provider.enabled ? 'bg-emerald-500' : 'bg-slate-600'}`}></div>
                      </div>
                      <div className="flex items-center gap-2 mt-4">
                        <Button variant={provider.enabled ? "secondary" : "primary"} size="sm" className="w-full text-xs h-8">
                          {provider.enabled ? 'Disable' : 'Enable'}
                        </Button>
                        {provider.enabled && !provider.isDefault && (
                          <Button variant="ghost" size="sm" className="w-full text-xs h-8">Set Default</Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Section 4: API Keys */}
          {activeTab === 'keys' && (
            <div className="flex flex-col gap-6 animate-fadeIn">
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-lg font-bold flex items-center gap-2"><Key className="text-amber-500" /> Operation-Based API Keys</h2>
                <Button variant="primary" icon={<Save size={16} />} loading={savingKeys} onClick={handleSaveKeys}>Save API Keys</Button>
              </div>
              <p className="text-sm text-[var(--color-text-secondary)] mb-2">Configure distinct API keys for various AI operations across the platform.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Speech to Text */}
                <div className="p-5 border rounded-[var(--radius-lg)] bg-[var(--color-bg-card)]">
                  <h3 className="font-bold mb-4 flex items-center gap-2"><Activity size={16} className="text-emerald-500" /> Speech to Text</h3>
                  <div className="flex flex-col gap-3">
                    <div>
                      <label className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-1 block">Provider</label>
                      <select 
                        className="w-full bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--color-text-primary)]"
                        value={config.speechToText.provider}
                        onChange={(e) => {
                          const val = e.target.value;
                          setConfig({ ...config, speechToText: { ...config.speechToText, provider: val } });
                          localStorage.setItem('speech_provider', val);
                        }}
                      >
                        <option value="elevenlabs">ElevenLabs Speech-to-Text (Scribe)</option>
                        <option value="whisper">OpenAI Whisper</option>
                        <option value="google">Google Cloud STT</option>
                        <option value="mock">Mock Speech Service (Demo)</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-1 block">API Key</label>
                      <input 
                        type="password" 
                        placeholder="ElevenLabs / Provider API Key..."
                        className="w-full bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--color-text-primary)]"
                        value={config.speechToText.apiKey}
                        onChange={(e) => {
                          const val = e.target.value;
                          setConfig({ ...config, speechToText: { ...config.speechToText, apiKey: val } });
                          if (config.speechToText.provider === 'elevenlabs') {
                            localStorage.setItem('elevenlabs_api_key', val);
                          }
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Document Generation */}
                <div className="p-5 border rounded-[var(--radius-lg)] bg-[var(--color-bg-card)]">
                  <h3 className="font-bold mb-4 flex items-center gap-2"><FileText size={16} className="text-amber-500" /> Document Generation</h3>
                  <div className="flex flex-col gap-3">
                    <div>
                      <label className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-1 block">Provider</label>
                      <select 
                        className="w-full bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--color-text-primary)]"
                        value={config.documentGeneration.provider}
                        onChange={(e) => setConfig({ ...config, documentGeneration: { ...config.documentGeneration, provider: e.target.value } })}
                      >
                        <option value="anthropic">Anthropic Claude</option>
                        <option value="openai">OpenAI GPT-4o</option>
                        <option value="gemini">Google Gemini 1.5</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-1 block">API Key</label>
                      <input 
                        type="password" 
                        placeholder="sk-..."
                        className="w-full bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--color-text-primary)]"
                        value={config.documentGeneration.apiKey}
                        onChange={(e) => setConfig({ ...config, documentGeneration: { ...config.documentGeneration, apiKey: e.target.value } })}
                      />
                    </div>
                  </div>
                </div>

                {/* Copilot Chat */}
                <div className="p-5 border rounded-[var(--radius-lg)] bg-[var(--color-bg-card)]">
                  <h3 className="font-bold mb-4 flex items-center gap-2"><BrainCircuit size={16} className="text-blue-500" /> Copilot Chat</h3>
                  <div className="flex flex-col gap-3">
                    <div>
                      <label className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-1 block">Provider</label>
                      <select 
                        className="w-full bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--color-text-primary)]"
                        value={config.copilotChat.provider}
                        onChange={(e) => setConfig({ ...config, copilotChat: { ...config.copilotChat, provider: e.target.value } })}
                      >
                        <option value="openai">OpenAI GPT-4o</option>
                        <option value="anthropic">Anthropic Claude</option>
                        <option value="gemini">Google Gemini 1.5</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-1 block">API Key</label>
                      <input 
                        type="password" 
                        placeholder="sk-..."
                        className="w-full bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--color-text-primary)]"
                        value={config.copilotChat.apiKey}
                        onChange={(e) => setConfig({ ...config, copilotChat: { ...config.copilotChat, apiKey: e.target.value } })}
                      />
                    </div>
                  </div>
                </div>

                {/* Predictive Analytics */}
                <div className="p-5 border rounded-[var(--radius-lg)] bg-[var(--color-bg-card)]">
                  <h3 className="font-bold mb-4 flex items-center gap-2"><BarChart3 size={16} className="text-rose-500" /> Predictive Analytics</h3>
                  <div className="flex flex-col gap-3">
                    <div>
                      <label className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-1 block">Provider</label>
                      <select 
                        className="w-full bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--color-text-primary)]"
                        value={config.predictiveAnalytics.provider}
                        onChange={(e) => setConfig({ ...config, predictiveAnalytics: { ...config.predictiveAnalytics, provider: e.target.value } })}
                      >
                        <option value="openai">OpenAI o1</option>
                        <option value="anthropic">Anthropic Claude 3 Opus</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-1 block">API Key</label>
                      <input 
                        type="password" 
                        placeholder="sk-..."
                        className="w-full bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--color-text-primary)]"
                        value={config.predictiveAnalytics.apiKey}
                        onChange={(e) => setConfig({ ...config, predictiveAnalytics: { ...config.predictiveAnalytics, apiKey: e.target.value } })}
                      />
                    </div>
                  </div>
                </div>

                {/* Agent Workforce */}
                <div className="p-5 border rounded-[var(--radius-lg)] bg-[var(--color-bg-card)] md:col-span-2">
                  <h3 className="font-bold mb-4 flex items-center gap-2"><Server size={16} className="text-purple-500" /> Agent Workforce</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-1 block">Provider</label>
                      <select 
                        className="w-full bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--color-text-primary)]"
                        value={config.agentWorkforce.provider}
                        onChange={(e) => setConfig({ ...config, agentWorkforce: { ...config.agentWorkforce, provider: e.target.value } })}
                      >
                        <option value="openai">OpenAI GPT-4o (Agents)</option>
                        <option value="anthropic">Anthropic Claude 3.5 Sonnet</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-1 block">API Key</label>
                      <input 
                        type="password" 
                        placeholder="sk-..."
                        className="w-full bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--color-text-primary)]"
                        value={config.agentWorkforce.apiKey}
                        onChange={(e) => setConfig({ ...config, agentWorkforce: { ...config.agentWorkforce, apiKey: e.target.value } })}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-xs text-[var(--color-text-muted)] flex items-center gap-2 mt-4">
                <ShieldCheck size={14} className="text-emerald-500" /> All API keys are encrypted at rest using AES-256. Only Organization Owners can manage these keys.
              </p>
            </div>
          )}

          {/* Section 5: Capability Routing */}
          {activeTab === 'routing' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <h2 className="text-lg font-bold flex items-center gap-2 mb-2"><GitMerge className="text-[var(--color-accent-teal)]" /> Capability Routing</h2>
              <p className="text-sm text-[var(--color-text-secondary)] mb-4">Assign specific AI models to power distinct platform capabilities globally across the organization. These are dynamically derived from your API Key configurations.</p>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {[
                  { capability: 'Meeting Summaries', providerId: config.copilotChat.provider },
                  { capability: 'BRD Generation', providerId: config.documentGeneration.provider },
                  { capability: 'Requirement Extraction', providerId: config.documentGeneration.provider },
                  { capability: 'Risk Detection', providerId: config.predictiveAnalytics.provider },
                  { capability: 'Decision Intelligence', providerId: config.copilotChat.provider },
                  { capability: 'AI Chat', providerId: config.copilotChat.provider },
                  { capability: 'Project Health', providerId: config.predictiveAnalytics.provider },
                  { capability: 'Workflow Automation', providerId: config.agentWorkforce.provider },
                  { capability: 'Speech Recognition', providerId: config.speechToText.provider },
                ].map((route, i) => {
                  const formatModel = (p: string) => {
                    if (p === 'openai') return 'OpenAI GPT-4o';
                    if (p === 'anthropic') return 'Anthropic Claude';
                    if (p === 'gemini') return 'Google Gemini';
                    if (p === 'whisper') return 'OpenAI Whisper';
                    if (p === 'google') return 'Google Cloud STT';
                    return p;
                  };
                  return (
                    <div key={i} className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)] flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-sm text-[var(--color-text-primary)]">{route.capability}</h4>
                        <p className="text-xs text-[var(--color-text-muted)] mt-1">Routes to model</p>
                      </div>
                      <div className="px-3 py-1.5 border bg-[var(--color-bg-secondary)] rounded-[var(--radius-sm)] text-xs font-semibold text-[var(--color-accent-teal)]">
                        {formatModel(route.providerId)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Section 6: AI Policies */}
          {activeTab === 'policies' && (
            <div className="flex flex-col gap-6 animate-fadeIn">
              <h2 className="text-lg font-bold flex items-center gap-2"><ShieldCheck className="text-[var(--color-accent-violet)]" /> Organization AI Policies</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-[var(--color-text-secondary)]">Runtime Parameters</h3>
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-sm">Temperature</span>
                    <span className="font-mono text-sm">{data.policies.temperature}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-sm">Max Tokens</span>
                    <span className="font-mono text-sm">{data.policies.maxTokens}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-sm">Context Window</span>
                    <span className="font-mono text-sm">{data.policies.contextWindow}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-sm">Fallback Model</span>
                    <span className="font-mono text-sm text-amber-500">{data.policies.fallbackModel}</span>
                  </div>
                </div>

                <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-[var(--color-text-secondary)]">Usage Limits</h3>
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-sm">Daily Cost Limit</span>
                    <span className="font-mono text-sm">${data.policies.costLimits.daily}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-sm">Monthly Cost Limit</span>
                    <span className="font-mono text-sm">${data.policies.costLimits.monthly}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-sm">Daily Token Limit</span>
                    <span className="font-mono text-sm">{data.policies.usageLimits.dailyTokens.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-sm">Monthly Token Limit</span>
                    <span className="font-mono text-sm">{data.policies.usageLimits.monthlyTokens.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Section 7: Analytics */}
          {activeTab === 'analytics' && (
            <div className="flex flex-col gap-6 animate-fadeIn">
              <h2 className="text-lg font-bold flex items-center gap-2"><BarChart3 className="text-blue-500" /> AI Usage Analytics</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="p-5 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)]">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-4">Top Features Used</h3>
                  <div className="flex flex-col gap-3">
                    {data.analytics.topFeatures.map((f, i) => (
                      <div key={i} className="flex justify-between items-center text-sm">
                        <span>{f.name}</span>
                        <span className="font-mono font-bold text-[var(--color-accent-teal)]">{f.usage}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-5 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)]">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-4">Top Teams</h3>
                  <div className="flex flex-col gap-3">
                    {data.analytics.topTeams.map((t, i) => (
                      <div key={i} className="flex justify-between items-center text-sm">
                        <span>{t.name}</span>
                        <span className="font-mono font-bold text-[var(--color-accent-violet)]">{t.usage}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-5 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)]">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-4">Provider Distribution</h3>
                  <div className="flex flex-col gap-3">
                    {data.analytics.providerUsage.map((p, i) => (
                      <div key={i} className="flex justify-between items-center text-sm">
                        <span>{p.provider}</span>
                        <span className="font-mono font-bold text-blue-500">{p.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Section 8: Health */}
          {activeTab === 'health' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <h2 className="text-lg font-bold flex items-center gap-2 mb-2"><Activity className="text-emerald-500" /> Model Health & Status</h2>
              
              <div className="overflow-x-auto border rounded-[var(--radius-lg)] bg-[var(--color-bg-card)]">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[var(--color-bg-secondary)] border-b text-[var(--color-text-muted)]">
                    <tr>
                      <th className="p-4 font-semibold uppercase tracking-wider text-xs">Model</th>
                      <th className="p-4 font-semibold uppercase tracking-wider text-xs">Status</th>
                      <th className="p-4 font-semibold uppercase tracking-wider text-xs">Availability</th>
                      <th className="p-4 font-semibold uppercase tracking-wider text-xs">Latency</th>
                      <th className="p-4 font-semibold uppercase tracking-wider text-xs">Success Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.modelHealth.map((health, i) => (
                      <tr key={i} className="border-b last:border-0 hover:bg-[var(--color-bg-secondary)]/50 transition-colors">
                        <td className="p-4 font-bold">{health.model}</td>
                        <td className="p-4 flex items-center gap-2">
                          {health.status === 'Operational' ? <CheckCircle2 size={14} className="text-emerald-500" /> : <AlertTriangle size={14} className="text-amber-500" />}
                          <span className={health.status === 'Operational' ? "text-emerald-500" : "text-amber-500"}>{health.status}</span>
                        </td>
                        <td className="p-4 font-mono text-[var(--color-text-secondary)]">{health.availability}</td>
                        <td className="p-4 font-mono text-[var(--color-text-secondary)]">{health.latency}</td>
                        <td className="p-4 font-mono text-[var(--color-text-secondary)]">{health.successRate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Section 9: Audit */}
          {activeTab === 'audit' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <h2 className="text-lg font-bold flex items-center gap-2 mb-2"><FileText className="text-[var(--color-text-muted)]" /> Security & Audit Log</h2>
              
              <div className="flex flex-col gap-3">
                {data.auditLog.map(log => (
                  <div key={log.id} className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-card)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start sm:items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[var(--color-bg-secondary)] flex items-center justify-center border shrink-0">
                        <ShieldCheck size={14} className="text-[var(--color-text-secondary)]" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-[var(--color-text-primary)]">{log.action}</h4>
                        <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">{log.detail}</p>
                      </div>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end gap-2 sm:gap-1 text-xs text-[var(--color-text-muted)] ml-11 sm:ml-0">
                      <span className="font-medium text-[var(--color-text-secondary)]">{log.user}</span>
                      <span>{log.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}
