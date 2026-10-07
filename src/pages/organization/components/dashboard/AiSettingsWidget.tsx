import React, { useState, useEffect } from 'react';
import { BrainCircuit, Settings, Server, Activity, CheckCircle2, ShieldCheck, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../../components/ui/Button';
import { AiGatewayService, ProviderConfigRecord } from '../../../../services/ai/AiGatewayService';

export default function AiSettingsWidget() {
  const navigate = useNavigate();
  const [configs, setConfigs] = useState<ProviderConfigRecord[]>([]);

  useEffect(() => {
    setConfigs(AiGatewayService.getProviderConfigs());
  }, []);

  const gemini = configs.find((c) => c.id === 'gemini');
  const elevenlabs = configs.find((c) => c.id === 'elevenlabs');

  return (
    <div className="flex flex-col gap-4 animate-fadeIn">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
          <Settings size={18} className="text-[var(--color-accent-violet)]" /> Organization AI Configuration
        </h2>
        <Button
          variant="secondary"
          size="sm"
          className="text-xs"
          onClick={() => navigate('/admin/ai-platform')}
        >
          Manage Central Gateway
        </Button>
      </div>

      <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-6" style={{ borderColor: 'var(--color-border)' }}>
        <div className="flex items-start gap-4 p-4 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm">
          <BrainCircuit size={20} className="shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block">Centralized AI Gateway Enabled</span>
            <p className="text-xs text-blue-300/80 mt-0.5">
              AI providers are centrally managed by Super Admin. API keys are encrypted at rest and dynamically resolved for every project in the organization.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Gemini */}
          <div className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] flex flex-col gap-3" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold flex items-center gap-2 text-[var(--color-text-primary)]">
                <Server size={16} className="text-blue-400" /> Google Gemini (LLM)
              </span>
              <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${
                gemini?.status === 'CONNECTED'
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
              }`}>
                {gemini?.status || 'NOT_CONFIGURED'}
              </span>
            </div>

            <div className="text-xs space-y-1.5 text-[var(--color-text-muted)] pt-2 border-t" style={{ borderColor: 'var(--color-border)' }}>
              <div className="flex justify-between">
                <span>Model:</span>
                <span className="font-mono font-bold text-[var(--color-text-primary)]">{gemini?.model || 'gemini-1.5-pro'}</span>
              </div>
              <div className="flex justify-between">
                <span>Credentials:</span>
                <span className="font-mono text-emerald-400 flex items-center gap-1">
                  <Lock size={10} /> Central Vault Encrypted
                </span>
              </div>
            </div>
          </div>

          {/* ElevenLabs */}
          <div className="p-4 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] flex flex-col gap-3" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold flex items-center gap-2 text-[var(--color-text-primary)]">
                <Activity size={16} className="text-violet-400" /> ElevenLabs (Speech-to-Text)
              </span>
              <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${
                elevenlabs?.status === 'CONNECTED'
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
              }`}>
                {elevenlabs?.status || 'NOT_CONFIGURED'}
              </span>
            </div>

            <div className="text-xs space-y-1.5 text-[var(--color-text-muted)] pt-2 border-t" style={{ borderColor: 'var(--color-border)' }}>
              <div className="flex justify-between">
                <span>Model:</span>
                <span className="font-mono font-bold text-[var(--color-text-primary)]">{elevenlabs?.model || 'scribe_v1'}</span>
              </div>
              <div className="flex justify-between">
                <span>Credentials:</span>
                <span className="font-mono text-emerald-400 flex items-center gap-1">
                  <Lock size={10} /> Central Vault Encrypted
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
