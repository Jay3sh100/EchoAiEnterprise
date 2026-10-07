import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BrainCircuit, Server, Activity, ArrowRight, ShieldCheck, Lock, RefreshCw } from 'lucide-react';
import Button from '../../../../components/ui/Button';
import { AiGatewayService, ProviderConfigRecord } from '../../../../services/ai/AiGatewayService';

export default function SuperAdminAIPlatformWidget() {
  const navigate = useNavigate();
  const [configs, setConfigs] = useState<ProviderConfigRecord[]>([]);

  useEffect(() => {
    setConfigs(AiGatewayService.getProviderConfigs());
  }, []);

  const gemini = configs.find((c) => c.id === 'gemini');
  const elevenlabs = configs.find((c) => c.id === 'elevenlabs');

  const renderStatus = (status?: string) => {
    switch (status) {
      case 'CONNECTED':
        return <span className="text-emerald-400 font-bold text-xs flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Connected</span>;
      case 'CONNECTION_FAILED':
        return <span className="text-rose-400 font-bold text-xs flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-rose-500" /> Connection Failed</span>;
      case 'DISABLED':
        return <span className="text-slate-400 font-bold text-xs flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-slate-500" /> Disabled</span>;
      default:
        return <span className="text-amber-400 font-bold text-xs flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-500" /> Not Configured</span>;
    }
  };

  return (
    <div className="p-6 rounded-[var(--radius-lg)] bg-gradient-to-br from-[#0f172a] to-[#050b14] border border-blue-500/20 flex flex-col gap-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg">
            <BrainCircuit size={20} />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">Central AI Platform Gateway</h3>
            <p className="text-xs text-[#94a3b8]">Google Gemini (LLM) & ElevenLabs (Speech-to-Text) Management</p>
          </div>
        </div>

        <Button
          variant="primary"
          size="sm"
          className="bg-blue-600 hover:bg-blue-700 text-white border-none shrink-0"
          icon={<ArrowRight size={14} />}
          onClick={() => navigate('/admin/ai-platform')}
        >
          Open AI Platform Studio
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Gemini Card */}
        <div className="p-4 rounded-xl bg-[#050b14] border border-white/10 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Server size={18} className="text-blue-400" />
              <span className="font-bold text-sm text-white">Google Gemini</span>
            </div>
            {renderStatus(gemini?.status)}
          </div>
          <div className="flex items-center justify-between text-xs text-[#94a3b8] pt-2 border-t border-white/5 font-mono">
            <span>Model: {gemini?.model || 'gemini-1.5-pro'}</span>
            <span className="text-emerald-400 flex items-center gap-1"><Lock size={10} /> Encrypted</span>
          </div>
        </div>

        {/* ElevenLabs Card */}
        <div className="p-4 rounded-xl bg-[#050b14] border border-white/10 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Activity size={18} className="text-violet-400" />
              <span className="font-bold text-sm text-white">ElevenLabs</span>
            </div>
            {renderStatus(elevenlabs?.status)}
          </div>
          <div className="flex items-center justify-between text-xs text-[#94a3b8] pt-2 border-t border-white/5 font-mono">
            <span>Model: {elevenlabs?.model || 'scribe_v1'}</span>
            <span className="text-emerald-400 flex items-center gap-1"><Lock size={10} /> Encrypted</span>
          </div>
        </div>
      </div>
    </div>
  );
}
