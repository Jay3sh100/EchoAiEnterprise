import React, { useState, useEffect } from 'react';
import { BrainCircuit, Save, Key, Settings, Server, Activity, CheckCircle2, AlertCircle } from 'lucide-react';
import Button from '../../../../components/ui/Button';
import { AiConfigManager, AIConfigState, AIOperationType } from '../../../../services/ai/AiConfigManager';
import { SpeechService } from '../../../../services/speech/SpeechService';

export default function AiSettingsWidget() {
  const [config, setConfig] = useState<AIConfigState | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [testingStt, setTestingStt] = useState(false);
  const [sttStatus, setSttStatus] = useState<{ success?: boolean; message?: string } | null>(null);

  useEffect(() => {
    setConfig(AiConfigManager.getConfig());
  }, []);

  const handleProviderChange = (op: AIOperationType, value: string) => {
    if (!config) return;
    const updated = {
      ...config,
      [op]: { ...config[op], provider: value }
    };
    setConfig(updated);
    if (op === 'speechToText') {
      SpeechService.setActiveProviderId(value);
    }
  };

  const handleKeyChange = (op: AIOperationType, value: string) => {
    if (!config) return;
    const updated = {
      ...config,
      [op]: { ...config[op], apiKey: value }
    };
    setConfig(updated);
    if (op === 'speechToText' && updated.speechToText.provider === 'elevenlabs') {
      localStorage.setItem('elevenlabs_api_key', value);
    }
  };

  const handleSave = () => {
    if (!config) return;
    setSaving(true);
    setTimeout(() => {
      AiConfigManager.saveConfig(config);
      if (config.speechToText.provider === 'elevenlabs') {
        localStorage.setItem('elevenlabs_api_key', config.speechToText.apiKey);
      }
      SpeechService.setActiveProviderId(config.speechToText.provider);
      setSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }, 500);
  };

  const handleTestStt = async () => {
    if (!config) return;
    setTestingStt(true);
    setSttStatus(null);
    try {
      await SpeechService.validateConnection(config.speechToText.provider, config.speechToText.apiKey);
      setSttStatus({ success: true, message: `${config.speechToText.provider === 'elevenlabs' ? 'ElevenLabs' : 'Speech Service'} Connected & Verified!` });
    } catch (err: any) {
      setSttStatus({ success: false, message: err.message || 'Connection test failed' });
    } finally {
      setTestingStt(false);
    }
  };

  if (!config) return null;

  const operations: { id: AIOperationType; label: string; desc: string }[] = [
    { id: 'copilotChat', label: 'Copilot / Chat (LLM)', desc: 'Powers conversational AI, reasoning, and standard generation tasks.' },
    { id: 'documentGeneration', label: 'Document Generation', desc: 'Used for large context window tasks like PRD generation and code analysis.' },
    { id: 'speechToText', label: 'Speech-to-Text', desc: 'Handles audio transcription for Meeting Intelligence (ElevenLabs / Whisper).' },
    { id: 'predictiveAnalytics', label: 'Predictive Analytics', desc: 'Used for risk forecasting, project health, and data analysis.' },
    { id: 'agentWorkforce', label: 'Agent Workforce', desc: 'Powers autonomous agents and background knowledge graph indexing.' },
  ];

  const defaultProviders = [
    { value: 'openai', label: 'OpenAI (GPT-4o)' },
    { value: 'anthropic', label: 'Anthropic (Claude 3.5)' },
    { value: 'gemini', label: 'Google (Gemini 1.5 Pro)' },
  ];

  const sttProviders = [
    { value: 'elevenlabs', label: 'ElevenLabs Speech-to-Text (Scribe)' },
    { value: 'whisper', label: 'OpenAI Whisper' },
    { value: 'mock', label: 'Mock Speech Service (Demo)' },
  ];

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
        <Settings size={18} className="text-[var(--color-accent-violet)]" /> AI Provider Configuration
      </h2>
      
      <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-6" style={{ borderColor: 'var(--color-border)' }}>
        <div className="flex items-start gap-4 p-4 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm">
          <BrainCircuit size={20} className="shrink-0 mt-0.5" />
          <p>
            Configure default AI providers and API keys for the EchoAI platform. 
            When API keys are configured (such as <strong>ElevenLabs Speech-to-Text</strong>), the system communicates directly with verified API services.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {operations.map((op) => {
            const providerList = op.id === 'speechToText' ? sttProviders : defaultProviders;
            
            return (
              <div key={op.id} className="flex flex-col gap-3 p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                <div>
                  <h3 className="text-sm font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                    <Server size={14} className="text-[var(--color-text-secondary)]" /> {op.label}
                  </h3>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1">{op.desc}</p>
                </div>

                <div className="flex flex-col gap-2 mt-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-secondary)]">Provider</label>
                  <select 
                    className="w-full bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-md py-2 px-3 text-sm text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent-violet)]"
                    value={config[op.id].provider}
                    onChange={(e) => handleProviderChange(op.id, e.target.value)}
                  >
                    {providerList.map(p => (
                      <option key={p.value} value={p.value}>{p.label}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-secondary)] flex items-center gap-1">
                    <Key size={10} /> API Key
                  </label>
                  <input 
                    type="password" 
                    placeholder={`Enter ${config[op.id].provider} API Key`}
                    className="w-full bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-md py-2 px-3 text-sm text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent-violet)]"
                    value={config[op.id].apiKey}
                    onChange={(e) => handleKeyChange(op.id, e.target.value)}
                  />
                </div>

                {op.id === 'speechToText' && (
                  <div className="mt-2 flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <Button
                        variant="secondary"
                        size="sm"
                        className="text-xs border"
                        onClick={handleTestStt}
                        disabled={testingStt}
                      >
                        {testingStt ? 'Testing...' : 'Test Speech Connection'}
                      </Button>
                      {sttStatus && (
                        <span className={`text-xs font-semibold flex items-center gap-1 ${sttStatus.success ? 'text-emerald-500' : 'text-rose-500'}`}>
                          {sttStatus.success ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
                          {sttStatus.message}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-end gap-4 mt-2 pt-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
          {saved && <span className="text-sm text-emerald-500 font-medium animate-fadeIn">Settings saved successfully!</span>}
          <Button 
            variant="primary" 
            className="bg-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/90 border-none min-w-[120px]" 
            icon={saving ? undefined : <Save size={16} />}
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Configuration'}
          </Button>
        </div>
      </div>
    </div>
  );
}
