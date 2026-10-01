import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import IntegrationNav from '../../components/integration/IntegrationNav';
import { getIntegrations } from '../../api/integration';
import type { Integration } from '../../types/integration';
import { ArrowLeft, Server, Key, RefreshCw, AlertTriangle, Play } from 'lucide-react';

export default function IntegrationDetailsPage() {
  const { org: MOCK_ORG } = useAppData();

  const { id = '' } = useParams();
  const navigate = useNavigate();
  const [integration, setIntegration] = useState<Integration | null>(null);

  useEffect(() => {
    getIntegrations().then(data => {
      setIntegration(data.find(i => i.id === id) || null);
    });
  }, [id]);

  if (!integration) return null;

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <IntegrationNav />
          
          <div className="p-6 max-w-[1200px] mx-auto w-full">
            <button 
              onClick={() => navigate('/integrations')}
              className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-white transition-colors mb-6"
            >
              <ArrowLeft size={14} /> Back to Hub
            </button>

            <div className="bg-[#111] border border-white/10 rounded-xl p-8 mb-6 flex items-start justify-between">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-xl bg-white/5 p-3 flex items-center justify-center border border-white/10">
                  <img src={integration.logo} alt={integration.platform} className="w-full h-full object-contain" />
                </div>
                <div>
                  <h1 className="text-2xl font-black mb-1">{integration.platform} Integration</h1>
                  <p className="text-sm text-gray-400">Version {integration.version} • Maintained by {integration.owner}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold transition-colors text-white border border-white/10 flex items-center gap-2">
                  <Play size={14} /> Test Connection
                </button>
                <button className="px-4 py-2 bg-[#3b82f6] hover:bg-[#2563eb] rounded-lg text-xs font-bold transition-colors text-white flex items-center gap-2">
                  <RefreshCw size={14} /> Sync Now
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Auth Details */}
              <div className="bg-[#111] border border-white/10 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Key size={18} className="text-yellow-400" />
                  <h3 className="font-bold text-white">Authentication & Scopes</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-black/40 border border-white/5 rounded-lg">
                    <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Method</span>
                    <span className="text-sm font-bold text-white">OAuth 2.0</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-black/40 border border-white/5 rounded-lg">
                    <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Status</span>
                    <span className="text-xs font-bold px-2 py-1 bg-green-500/10 text-green-400 rounded uppercase">Token Valid</span>
                  </div>
                  
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 mt-4">Granted Scopes</h4>
                    <div className="flex flex-wrap gap-2">
                      {['read:issues', 'read:projects', 'write:comments', 'read:users'].map(scope => (
                        <span key={scope} className="text-[10px] px-2 py-1 bg-white/5 border border-white/10 rounded text-gray-300 font-mono">
                          {scope}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Sync Health */}
              <div className="bg-[#111] border border-white/10 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Server size={18} className="text-blue-400" />
                  <h3 className="font-bold text-white">Sync Configuration</h3>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-black/40 border border-white/5 rounded-lg">
                    <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Strategy</span>
                    <span className="text-sm font-bold text-white">{integration.syncFrequency}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="p-4 bg-black/40 border border-white/5 rounded-lg text-center">
                      <p className="text-2xl font-black text-white">42.5k</p>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-1">Objects Imported</p>
                    </div>
                    <div className="p-4 bg-black/40 border border-white/5 rounded-lg text-center">
                      <p className="text-2xl font-black text-white">1.2k</p>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-1">Objects Exported</p>
                    </div>
                  </div>

                  {integration.status === 'Failed' && (
                    <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-start gap-3 text-red-400">
                      <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                      <div>
                        <p className="text-xs font-bold mb-1">Sync Pipeline Blocked</p>
                        <p className="text-[10px] leading-relaxed">The target API is rejecting requests with 429 Too Many Requests. Rate limit resets in 14 minutes.</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
