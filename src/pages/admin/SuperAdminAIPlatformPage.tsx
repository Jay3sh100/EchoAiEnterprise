import React, { useState, useEffect } from 'react';
import {
  BrainCircuit,
  Server,
  Key,
  GitMerge,
  ShieldCheck,
  BarChart3,
  Activity,
  FileText,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  XCircle,
  Save,
  Power,
  Trash2,
  Lock,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import {
  AiGatewayService,
  ProviderConfigRecord,
  TelemetryLog,
  AuditLog,
  ProviderId,
} from '../../services/ai/AiGatewayService';

export default function SuperAdminAIPlatformPage() {
  const [configs, setConfigs] = useState<ProviderConfigRecord[]>([]);
  const [telemetry, setTelemetry] = useState<TelemetryLog[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'gemini' | 'elevenlabs' | 'routing' | 'telemetry' | 'health' | 'audit'>('overview');

  // Input states for Gemini
  const [geminiKey, setGeminiKey] = useState('');
  const [geminiModel, setGeminiModel] = useState('gemini-1.5-flash');
  const [testingGemini, setTestingGemini] = useState(false);
  const [savingGemini, setSavingGemini] = useState(false);
  const [geminiFeedback, setGeminiFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Input states for ElevenLabs
  const [elevenLabsKey, setElevenLabsKey] = useState('');
  const [elevenLabsModel, setElevenLabsModel] = useState('scribe_v1');
  const [testingElevenLabs, setTestingElevenLabs] = useState(false);
  const [savingElevenLabs, setSavingElevenLabs] = useState(false);
  const [elevenLabsFeedback, setElevenLabsFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const refreshData = () => {
    const records = AiGatewayService.getProviderConfigs();
    setConfigs(records);
    setTelemetry(AiGatewayService.getTelemetryLogs());
    setAuditLogs(AiGatewayService.getAuditLogs());

    const gemini = records.find((r) => r.id === 'gemini');
    if (gemini) {
      setGeminiModel(gemini.model);
    }
    const elevenlabs = records.find((r) => r.id === 'elevenlabs');
    if (elevenlabs) {
      setElevenLabsModel(elevenlabs.model);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  const getRecord = (id: ProviderId) => configs.find((r) => r.id === id);

  // Gemini Handlers
  const handleSaveGemini = async () => {
    setSavingGemini(true);
    setGeminiFeedback(null);
    try {
      const rec = getRecord('gemini');
      await AiGatewayService.saveProviderConfig('gemini', geminiKey, geminiModel, rec ? rec.enabled : true);
      setGeminiKey('');
      setGeminiFeedback({ type: 'success', message: 'Gemini configuration saved & verified!' });
      refreshData();
    } catch (err: any) {
      setGeminiFeedback({ type: 'error', message: err.message || 'Failed to save Gemini configuration.' });
    } finally {
      setSavingGemini(false);
    }
  };

  const handleTestGemini = async () => {
    setTestingGemini(true);
    setGeminiFeedback(null);
    try {
      const res = await AiGatewayService.testConnection('gemini');
      if (res.ok) {
        setGeminiFeedback({ type: 'success', message: res.message });
      } else {
        setGeminiFeedback({ type: 'error', message: res.message });
      }
      refreshData();
    } catch (err: any) {
      setGeminiFeedback({ type: 'error', message: err.message || 'Connection test failed.' });
    } finally {
      setTestingGemini(false);
    }
  };

  const handleToggleGemini = (enabled: boolean) => {
    AiGatewayService.setProviderEnabled('gemini', enabled);
    refreshData();
  };

  const handleRemoveGeminiKey = () => {
    if (confirm('Are you sure you want to remove the Google Gemini API key?')) {
      AiGatewayService.removeProviderKey('gemini');
      setGeminiKey('');
      setGeminiFeedback(null);
      refreshData();
    }
  };

  // ElevenLabs Handlers
  const handleSaveElevenLabs = async () => {
    setSavingElevenLabs(true);
    setElevenLabsFeedback(null);
    try {
      const rec = getRecord('elevenlabs');
      await AiGatewayService.saveProviderConfig('elevenlabs', elevenLabsKey, elevenLabsModel, rec ? rec.enabled : true);
      setElevenLabsKey('');
      setElevenLabsFeedback({ type: 'success', message: 'ElevenLabs configuration saved & verified!' });
      refreshData();
    } catch (err: any) {
      setElevenLabsFeedback({ type: 'error', message: err.message || 'Failed to save ElevenLabs configuration.' });
    } finally {
      setSavingElevenLabs(false);
    }
  };

  const handleTestElevenLabs = async () => {
    setTestingElevenLabs(true);
    setElevenLabsFeedback(null);
    try {
      const res = await AiGatewayService.testConnection('elevenlabs');
      if (res.ok) {
        setElevenLabsFeedback({ type: 'success', message: res.message });
      } else {
        setElevenLabsFeedback({ type: 'error', message: res.message });
      }
      refreshData();
    } catch (err: any) {
      setElevenLabsFeedback({ type: 'error', message: err.message || 'Connection test failed.' });
    } finally {
      setTestingElevenLabs(false);
    }
  };

  const handleToggleElevenLabs = (enabled: boolean) => {
    AiGatewayService.setProviderEnabled('elevenlabs', enabled);
    refreshData();
  };

  const handleRemoveElevenLabsKey = () => {
    if (confirm('Are you sure you want to remove the ElevenLabs API key?')) {
      AiGatewayService.removeProviderKey('elevenlabs');
      setElevenLabsKey('');
      setElevenLabsFeedback(null);
      refreshData();
    }
  };

  const renderStatusBadge = (status?: string) => {
    switch (status) {
      case 'CONNECTED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Connected
          </span>
        );
      case 'CONNECTION_FAILED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-500/10 text-rose-400 border border-rose-500/30">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            Connection Failed
          </span>
        );
      case 'DISABLED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-500/10 text-slate-400 border border-slate-500/30">
            <span className="w-2 h-2 rounded-full bg-slate-500" />
            Disabled
          </span>
        );
      case 'TESTING':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/30">
            <RefreshCw size={12} className="animate-spin text-sky-400" />
            Testing Connection...
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            Not Configured
          </span>
        );
    }
  };

  const geminiRec = getRecord('gemini');
  const elevenLabsRec = getRecord('elevenlabs');

  const TABS = [
    { id: 'overview', label: 'Provider Overview', icon: <BrainCircuit size={16} /> },
    { id: 'gemini', label: 'Google Gemini (LLM)', icon: <Server size={16} /> },
    { id: 'elevenlabs', label: 'ElevenLabs (STT)', icon: <Activity size={16} /> },
    { id: 'routing', label: 'Provider Routing', icon: <GitMerge size={16} /> },
    { id: 'telemetry', label: 'Usage Telemetry', icon: <BarChart3 size={16} /> },
    { id: 'audit', label: 'Audit Logs', icon: <FileText size={16} /> },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#050b14] text-white p-6 md:p-8 animate-fadeIn">
      {/* Page Title Header */}
      <div className="max-w-7xl w-full mx-auto flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-[0_0_20px_rgba(124,58,237,0.3)] border border-white/20">
                <BrainCircuit className="text-white" size={22} />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white">AI Provider Management</h1>
                <p className="text-xs md:text-sm text-[#94a3b8] mt-0.5">
                  Central AI Gateway — Configure, encrypt, test and dynamically route AI providers across all EchoAI Enterprise projects.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Central Status Pills */}
          <div className="flex items-center gap-3">
            <div className="px-3 py-2 rounded-lg bg-[#0f172a] border border-white/10 flex items-center gap-2.5">
              <span className="text-xs text-[#94a3b8] font-medium">Gemini:</span>
              {renderStatusBadge(geminiRec?.status)}
            </div>
            <div className="px-3 py-2 rounded-lg bg-[#0f172a] border border-white/10 flex items-center gap-2.5">
              <span className="text-xs text-[#94a3b8] font-medium">ElevenLabs:</span>
              {renderStatusBadge(elevenLabsRec?.status)}
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 overflow-x-auto custom-scrollbar pb-2">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg border transition-all whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-blue-600/20 text-blue-400 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.2)]'
                  : 'bg-[#0f172a]/60 text-[#94a3b8] border-white/5 hover:bg-[#1e293b]/50 hover:text-white'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* ── TAB 1: OVERVIEW ── */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeIn">
            {/* Gemini Summary Card */}
            <div className="p-6 rounded-2xl bg-[#0f172a] border border-white/10 flex flex-col justify-between gap-6 relative overflow-hidden group hover:border-blue-500/30 transition-all">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    <Server size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Google Gemini</h3>
                    <p className="text-xs text-[#94a3b8]">LLM Provider — Text Generation & Copilot</p>
                  </div>
                </div>
                {renderStatusBadge(geminiRec?.status)}
              </div>

              <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-[#050b14] border border-white/5 text-xs">
                <div>
                  <span className="text-[#64748b] block font-medium">Configured Model</span>
                  <span className="text-white font-mono font-bold mt-1 block">{geminiRec?.model || 'gemini-1.5-pro'}</span>
                </div>
                <div>
                  <span className="text-[#64748b] block font-medium">API Secret Key</span>
                  <span className="text-[#94a3b8] font-mono mt-1 block flex items-center gap-1">
                    <Lock size={10} className="text-emerald-400" />
                    {geminiRec?.maskedApiKey || 'Not Provided'}
                  </span>
                </div>
                <div>
                  <span className="text-[#64748b] block font-medium">Gateway Routing</span>
                  <span className="text-emerald-400 font-semibold mt-1 block">Active across all projects</span>
                </div>
                <div>
                  <span className="text-[#64748b] block font-medium">Last Health Check</span>
                  <span className="text-[#94a3b8] mt-1 block">
                    {geminiRec?.lastHealthCheck ? new Date(geminiRec.lastHealthCheck).toLocaleTimeString() : 'Never'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button variant="primary" size="sm" onClick={() => setActiveTab('gemini')}>
                  Manage Gemini
                </Button>
                <Button variant="secondary" size="sm" onClick={handleTestGemini} disabled={testingGemini}>
                  {testingGemini ? 'Testing...' : 'Test Connection'}
                </Button>
              </div>
            </div>

            {/* ElevenLabs Summary Card */}
            <div className="p-6 rounded-2xl bg-[#0f172a] border border-white/10 flex flex-col justify-between gap-6 relative overflow-hidden group hover:border-violet-500/30 transition-all">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
                    <Activity size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">ElevenLabs</h3>
                    <p className="text-xs text-[#94a3b8]">Speech-to-Text & Audio Studio Provider</p>
                  </div>
                </div>
                {renderStatusBadge(elevenLabsRec?.status)}
              </div>

              <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-[#050b14] border border-white/5 text-xs">
                <div>
                  <span className="text-[#64748b] block font-medium">Configured Model</span>
                  <span className="text-white font-mono font-bold mt-1 block">{elevenLabsRec?.model || 'scribe_v1'}</span>
                </div>
                <div>
                  <span className="text-[#64748b] block font-medium">API Secret Key</span>
                  <span className="text-[#94a3b8] font-mono mt-1 block flex items-center gap-1">
                    <Lock size={10} className="text-emerald-400" />
                    {elevenLabsRec?.maskedApiKey || 'Not Provided'}
                  </span>
                </div>
                <div>
                  <span className="text-[#64748b] block font-medium">Audio Studio Integration</span>
                  <span className="text-violet-400 font-semibold mt-1 block">Connected to Live Recorder</span>
                </div>
                <div>
                  <span className="text-[#64748b] block font-medium">Last Health Check</span>
                  <span className="text-[#94a3b8] mt-1 block">
                    {elevenLabsRec?.lastHealthCheck ? new Date(elevenLabsRec.lastHealthCheck).toLocaleTimeString() : 'Never'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button variant="primary" size="sm" onClick={() => setActiveTab('elevenlabs')}>
                  Manage ElevenLabs
                </Button>
                <Button variant="secondary" size="sm" onClick={handleTestElevenLabs} disabled={testingElevenLabs}>
                  {testingElevenLabs ? 'Testing...' : 'Test Connection'}
                </Button>
              </div>
            </div>

            {/* Architecture Banner */}
            <div className="lg:col-span-2 p-6 rounded-2xl bg-gradient-to-r from-blue-900/20 via-slate-900 to-indigo-900/20 border border-blue-500/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <ShieldCheck className="text-blue-400 shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="text-sm font-bold text-white">Central AI Gateway Security Architecture</h4>
                  <p className="text-xs text-[#94a3b8] mt-1 leading-relaxed">
                    API keys configured here are encrypted at rest and never exposed to browser state, localStorage or project dashboards. 
                    Every new and existing EchoAI Enterprise project automatically resolves access through this central gateway.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 2: GEMINI CONFIGURATION ── */}
        {(activeTab === 'gemini' || activeTab === 'overview') && (
          <div className="p-6 rounded-2xl bg-[#0f172a] border border-white/10 flex flex-col gap-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <Server className="text-blue-400" size={22} />
                <div>
                  <h2 className="text-lg font-bold text-white">Google Gemini Configuration</h2>
                  <p className="text-xs text-[#94a3b8]">LLM Provider for Meeting Summaries, Document Generation, Requirements & Copilot</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {renderStatusBadge(geminiRec?.status)}
                <button
                  onClick={() => handleToggleGemini(!geminiRec?.enabled)}
                  className={`p-2 rounded-lg border transition-all cursor-pointer ${
                    geminiRec?.enabled
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
                      : 'bg-slate-500/10 text-slate-400 border-slate-500/30 hover:bg-slate-500/20'
                  }`}
                  title={geminiRec?.enabled ? 'Disable Provider' : 'Enable Provider'}
                >
                  <Power size={16} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#64748b] flex items-center justify-between">
                  <span>API Key</span>
                  {geminiRec?.maskedApiKey && (
                    <span className="text-emerald-400 font-mono text-[11px] font-normal">
                      Stored: {geminiRec.maskedApiKey}
                    </span>
                  )}
                </label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder={geminiRec?.maskedApiKey ? 'Enter new API key to update...' : 'Enter Google Gemini API Key...'}
                    className="w-full bg-[#050b14] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-[#64748b] focus:outline-none focus:border-blue-500"
                    value={geminiKey}
                    onChange={(e) => setGeminiKey(e.target.value)}
                  />
                  <Key size={14} className="absolute right-3.5 top-3 text-[#64748b]" />
                </div>
                <p className="text-[11px] text-[#64748b]">Key will be encrypted before storage on server gateway.</p>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#64748b]">Configured Model</label>
                <select
                  className="w-full bg-[#050b14] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500 font-mono"
                  value={geminiModel}
                  onChange={(e) => setGeminiModel(e.target.value)}
                >
                  <option value="gemini-1.5-flash">Google Gemini 1.5 Flash (Recommended - Broad Compatibility)</option>
                  <option value="gemini-1.5-pro">Google Gemini 1.5 Pro</option>
                  <option value="gemini-2.0-flash">Google Gemini 2.0 Flash</option>
                  <option value="gemini-1.5-flash-latest">Google Gemini 1.5 Flash Latest</option>
                  <option value="gemini-1.5-pro-latest">Google Gemini 1.5 Pro Latest</option>
                  <option value="gemini-2.0-flash-exp">Google Gemini 2.0 Flash Exp</option>
                </select>
                <p className="text-[11px] text-[#64748b]">All enterprise LLM requests resolve this selected model dynamically.</p>
              </div>
            </div>

            {geminiFeedback && (
              <div
                className={`p-4 rounded-lg text-xs flex items-center gap-2.5 ${
                  geminiFeedback.type === 'success'
                    ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400'
                    : 'bg-rose-500/10 border border-rose-500/30 text-rose-400'
                }`}
              >
                {geminiFeedback.type === 'success' ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
                <span>{geminiFeedback.message}</span>
              </div>
            )}

            {geminiRec?.lastError && !geminiFeedback && (
              <div className="p-4 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
                <XCircle size={16} />
                <span>Last Error: {geminiRec.lastError}</span>
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <Button
                variant="ghost"
                size="sm"
                className="text-rose-400 hover:bg-rose-500/10 text-xs"
                icon={<Trash2 size={14} />}
                onClick={handleRemoveGeminiKey}
              >
                Remove Key
              </Button>

              <div className="flex items-center gap-3">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleTestGemini}
                  disabled={testingGemini}
                >
                  {testingGemini ? 'Testing Connection...' : 'Test Connection'}
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700 text-white border-none"
                  icon={<Save size={14} />}
                  onClick={handleSaveGemini}
                  disabled={savingGemini}
                >
                  {savingGemini ? 'Saving...' : 'Save Configuration'}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 3: ELEVENLABS CONFIGURATION ── */}
        {(activeTab === 'elevenlabs' || activeTab === 'overview') && (
          <div className="p-6 rounded-2xl bg-[#0f172a] border border-white/10 flex flex-col gap-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <Activity className="text-violet-400" size={22} />
                <div>
                  <h2 className="text-lg font-bold text-white">ElevenLabs Speech-to-Text Configuration</h2>
                  <p className="text-xs text-[#94a3b8]">Speech Provider for Audio Studio & Meeting Recording Transcription</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {renderStatusBadge(elevenLabsRec?.status)}
                <button
                  onClick={() => handleToggleElevenLabs(!elevenLabsRec?.enabled)}
                  className={`p-2 rounded-lg border transition-all cursor-pointer ${
                    elevenLabsRec?.enabled
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
                      : 'bg-slate-500/10 text-slate-400 border-slate-500/30 hover:bg-slate-500/20'
                  }`}
                  title={elevenLabsRec?.enabled ? 'Disable Provider' : 'Enable Provider'}
                >
                  <Power size={16} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#64748b] flex items-center justify-between">
                  <span>API Key</span>
                  {elevenLabsRec?.maskedApiKey && (
                    <span className="text-emerald-400 font-mono text-[11px] font-normal">
                      Stored: {elevenLabsRec.maskedApiKey}
                    </span>
                  )}
                </label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder={elevenLabsRec?.maskedApiKey ? 'Enter new API key to update...' : 'Enter ElevenLabs xi-api-key...'}
                    className="w-full bg-[#050b14] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-[#64748b] focus:outline-none focus:border-violet-500"
                    value={elevenLabsKey}
                    onChange={(e) => setElevenLabsKey(e.target.value)}
                  />
                  <Key size={14} className="absolute right-3.5 top-3 text-[#64748b]" />
                </div>
                <p className="text-[11px] text-[#64748b]">Key used by Audio Studio's "Stop & Transcribe with ElevenLabs" button.</p>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#64748b]">Configured Model</label>
                <select
                  className="w-full bg-[#050b14] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-violet-500"
                  value={elevenLabsModel}
                  onChange={(e) => setElevenLabsModel(e.target.value)}
                >
                  <option value="scribe_v1">ElevenLabs Scribe v1 (English & Multilingual)</option>
                  <option value="scribe_v2">ElevenLabs Scribe v2 (High Fidelity)</option>
                </select>
                <p className="text-[11px] text-[#64748b]">High accuracy speech recognition with automated speaker diarization.</p>
              </div>
            </div>

            {elevenLabsFeedback && (
              <div
                className={`p-4 rounded-lg text-xs flex items-center gap-2.5 ${
                  elevenLabsFeedback.type === 'success'
                    ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400'
                    : 'bg-rose-500/10 border border-rose-500/30 text-rose-400'
                }`}
              >
                {elevenLabsFeedback.type === 'success' ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
                <span>{elevenLabsFeedback.message}</span>
              </div>
            )}

            {elevenLabsRec?.lastError && !elevenLabsFeedback && (
              <div className="p-4 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
                <XCircle size={16} />
                <span>Last Error: {elevenLabsRec.lastError}</span>
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <Button
                variant="ghost"
                size="sm"
                className="text-rose-400 hover:bg-rose-500/10 text-xs"
                icon={<Trash2 size={14} />}
                onClick={handleRemoveElevenLabsKey}
              >
                Remove Key
              </Button>

              <div className="flex items-center gap-3">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleTestElevenLabs}
                  disabled={testingElevenLabs}
                >
                  {testingElevenLabs ? 'Testing Connection...' : 'Test Connection'}
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  className="bg-violet-600 hover:bg-violet-700 text-white border-none"
                  icon={<Save size={14} />}
                  onClick={handleSaveElevenLabs}
                  disabled={savingElevenLabs}
                >
                  {savingElevenLabs ? 'Saving...' : 'Save Configuration'}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 4: PROVIDER ROUTING ── */}
        {activeTab === 'routing' && (
          <div className="p-6 rounded-2xl bg-[#0f172a] border border-white/10 flex flex-col gap-6 animate-fadeIn">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <GitMerge className="text-teal-400" /> Dynamic AI Capability Routing
              </h2>
              <p className="text-xs text-[#94a3b8] mt-1">
                Centralized gateway capability resolution across all platform modules and projects.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { capability: 'Text Generation', provider: 'Google Gemini', category: 'LLM', model: geminiRec?.model || 'gemini-1.5-pro', status: geminiRec?.status },
                { capability: 'Document Generation', provider: 'Google Gemini', category: 'LLM', model: geminiRec?.model || 'gemini-1.5-pro', status: geminiRec?.status },
                { capability: 'Meeting Intelligence', provider: 'Google Gemini', category: 'LLM', model: geminiRec?.model || 'gemini-1.5-pro', status: geminiRec?.status },
                { capability: 'Requirement Analysis', provider: 'Google Gemini', category: 'LLM', model: geminiRec?.model || 'gemini-1.5-pro', status: geminiRec?.status },
                { capability: 'Decision Analysis', provider: 'Google Gemini', category: 'LLM', model: geminiRec?.model || 'gemini-1.5-pro', status: geminiRec?.status },
                { capability: 'Risk Analysis', provider: 'Google Gemini', category: 'LLM', model: geminiRec?.model || 'gemini-1.5-pro', status: geminiRec?.status },
                { capability: 'AI Copilot', provider: 'Google Gemini', category: 'LLM', model: geminiRec?.model || 'gemini-1.5-pro', status: geminiRec?.status },
                { capability: 'Speech-to-Text', provider: 'ElevenLabs', category: 'Speech', model: elevenLabsRec?.model || 'scribe_v1', status: elevenLabsRec?.status },
                { capability: 'Speaker Diarization', provider: 'ElevenLabs', category: 'Speech', model: elevenLabsRec?.model || 'scribe_v1', status: elevenLabsRec?.status },
              ].map((route, i) => (
                <div key={i} className="p-4 rounded-xl bg-[#050b14] border border-white/5 flex flex-col justify-between gap-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-xs text-white">{route.capability}</h4>
                      <p className="text-[11px] text-[#64748b] mt-0.5">{route.category} Feature</p>
                    </div>
                    {renderStatusBadge(route.status)}
                  </div>
                  <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs">
                    <span className="text-[#94a3b8] font-medium">{route.provider}</span>
                    <span className="font-mono text-blue-400 text-[11px] bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">{route.model}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── TAB 5: TELEMETRY ── */}
        {activeTab === 'telemetry' && (
          <div className="p-6 rounded-2xl bg-[#0f172a] border border-white/10 flex flex-col gap-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <BarChart3 className="text-blue-400" /> Platform AI Usage Telemetry
                </h2>
                <p className="text-xs text-[#94a3b8] mt-1">Real-time log of AI requests executed through the Central AI Gateway.</p>
              </div>
              <Button variant="ghost" size="sm" icon={<RefreshCw size={14} />} onClick={refreshData}>
                Refresh Logs
              </Button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#050b14] text-[#64748b] uppercase tracking-wider border-b border-white/10">
                  <tr>
                    <th className="p-3.5">Timestamp</th>
                    <th className="p-3.5">Provider</th>
                    <th className="p-3.5">Capability</th>
                    <th className="p-3.5">Project</th>
                    <th className="p-3.5">Tokens / Duration</th>
                    <th className="p-3.5">Cost</th>
                    <th className="p-3.5">Latency</th>
                    <th className="p-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {telemetry.map((log) => (
                    <tr key={log.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-3.5 text-[#94a3b8] font-mono whitespace-nowrap">
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </td>
                      <td className="p-3.5 font-bold text-white whitespace-nowrap">{log.provider}</td>
                      <td className="p-3.5 text-[#94a3b8] whitespace-nowrap">{log.capability}</td>
                      <td className="p-3.5 text-blue-400 font-medium whitespace-nowrap">{log.project}</td>
                      <td className="p-3.5 font-mono text-[#94a3b8] whitespace-nowrap">
                        {log.inputTokens ? `${log.inputTokens} in / ${log.outputTokens} out` : `${log.audioDurationSeconds || 0}s audio`}
                      </td>
                      <td className="p-3.5 font-mono text-emerald-400 font-bold whitespace-nowrap">${log.estimatedCost.toFixed(4)}</td>
                      <td className="p-3.5 font-mono text-[#94a3b8] whitespace-nowrap">{log.latencyMs}ms</td>
                      <td className="p-3.5 whitespace-nowrap">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            log.status === 'Success'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                          }`}
                        >
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── TAB 6: AUDIT LOGS ── */}
        {activeTab === 'audit' && (
          <div className="p-6 rounded-2xl bg-[#0f172a] border border-white/10 flex flex-col gap-6 animate-fadeIn">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <FileText className="text-slate-400" /> Super Admin Security & Audit Log
              </h2>
              <p className="text-xs text-[#94a3b8] mt-1">Audit trial of configuration updates, test connections, and state changes.</p>
            </div>

            <div className="flex flex-col gap-3">
              {auditLogs.map((log) => (
                <div key={log.id} className="p-4 rounded-xl bg-[#050b14] border border-white/5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                      <ShieldCheck size={14} />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-white">{log.action}</h4>
                      <p className="text-[11px] text-[#64748b] mt-0.5">{log.details || `Provider: ${log.provider}`}</p>
                    </div>
                  </div>
                  <div className="text-right text-xs">
                    <span className="text-emerald-400 font-mono font-bold block">{log.result}</span>
                    <span className="text-[#64748b] text-[10px]">{new Date(log.timestamp).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
