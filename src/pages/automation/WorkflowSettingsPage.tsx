import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import AutomationNav from '../../components/automation/AutomationNav';
import { Settings, Shield, Zap, Database } from 'lucide-react';

export default function WorkflowSettingsPage() {
  const { org: MOCK_ORG } = useAppData();

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <AutomationNav />
          
          <div className="p-6 max-w-[1200px] mx-auto w-full">
            <div className="mb-8">
              <h1 className="text-2xl font-black flex items-center gap-2">
                <Settings size={24} className="text-gray-400" /> Automation Settings
              </h1>
              <p className="text-sm text-gray-400 mt-2">Configure global workflow parameters, retries, and execution limits.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Execution Engine */}
              <div className="bg-[#111] border border-white/10 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4 text-[#3b82f6]">
                  <Zap size={18} />
                  <h3 className="font-bold text-sm text-white">Execution Engine</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-bold block mb-1">Max Retries</label>
                    <select className="w-full bg-[#1a1a1a] border border-white/10 rounded p-2 text-xs text-white outline-none">
                      <option>0 (Fail Immediately)</option>
                      <option>1 Retry</option>
                      <option>3 Retries (Recommended)</option>
                      <option>5 Retries</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-bold block mb-1">Global Timeout</label>
                    <select className="w-full bg-[#1a1a1a] border border-white/10 rounded p-2 text-xs text-white outline-none">
                      <option>5 Minutes</option>
                      <option>15 Minutes</option>
                      <option>60 Minutes</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-bold block mb-1">AI Model for Nodes</label>
                    <select className="w-full bg-[#1a1a1a] border border-white/10 rounded p-2 text-xs text-white outline-none">
                      <option>EchoAI Flash (Fastest)</option>
                      <option>EchoAI Pro (Balanced)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Security & Audit */}
              <div className="bg-[#111] border border-white/10 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4 text-green-400">
                  <Shield size={18} />
                  <h3 className="font-bold text-sm text-white">Security & Audit</h3>
                </div>
                <div className="space-y-4">
                  <label className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold">Strict Audit Logging</div>
                      <div className="text-xs text-gray-500">Log all input/output payloads</div>
                    </div>
                    <input type="checkbox" defaultChecked className="accent-[#3b82f6]" />
                  </label>
                  <label className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold">Require Code Review</div>
                      <div className="text-xs text-gray-500">For workflow publication</div>
                    </div>
                    <input type="checkbox" className="accent-[#3b82f6]" />
                  </label>
                </div>
              </div>

              {/* Data Retention */}
              <div className="bg-[#111] border border-white/10 rounded-xl p-6 md:col-span-2">
                <div className="flex items-center gap-2 mb-4 text-purple-400">
                  <Database size={18} />
                  <h3 className="font-bold text-sm text-white">Data Retention</h3>
                </div>
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="text-sm font-bold block mb-1">Execution History Retention</label>
                    <select className="w-full bg-[#1a1a1a] border border-white/10 rounded p-2 text-xs text-white outline-none">
                      <option>7 Days</option>
                      <option>30 Days</option>
                      <option>90 Days</option>
                      <option>1 Year</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
