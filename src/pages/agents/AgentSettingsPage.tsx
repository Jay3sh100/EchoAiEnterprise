import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import AgentNav from '../../components/agents/AgentNav';
import { Settings, Shield, Brain, Clock } from 'lucide-react';

export default function AgentSettingsPage() {
  const { org: MOCK_ORG } = useAppData();

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <AgentNav />
          
          <div className="p-6 max-w-[1200px] mx-auto w-full">
            <div className="mb-8">
              <h1 className="text-2xl font-black flex items-center gap-2">
                <Settings size={24} className="text-gray-400" /> Workforce Settings
              </h1>
              <p className="text-sm text-gray-400 mt-2">Configure permissions, autonomy levels, and global agent behaviors.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Permissions */}
              <div className="bg-[#111] border border-white/10 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4 text-[#3b82f6]">
                  <Shield size={18} />
                  <h3 className="font-bold text-sm text-white">Permissions & Access</h3>
                </div>
                <div className="space-y-4">
                  <label className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold">PIE Knowledge Access</div>
                      <div className="text-xs text-gray-500">Allow agents to read all project data</div>
                    </div>
                    <input type="checkbox" defaultChecked className="accent-[#3b82f6]" />
                  </label>
                  <label className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold">Jira Integration</div>
                      <div className="text-xs text-gray-500">Allow agents to create and modify tickets</div>
                    </div>
                    <input type="checkbox" defaultChecked className="accent-[#3b82f6]" />
                  </label>
                </div>
              </div>

              {/* Autonomy */}
              <div className="bg-[#111] border border-white/10 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4 text-purple-400">
                  <Brain size={18} />
                  <h3 className="font-bold text-sm text-white">Autonomy & Approvals</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-bold block mb-1">Global Autonomy Level</label>
                    <select className="w-full bg-[#1a1a1a] border border-white/10 rounded p-2 text-xs text-white outline-none">
                      <option>Level 1: Suggest Only (Requires Human Approval)</option>
                      <option>Level 2: Execute Non-Destructive Actions</option>
                      <option>Level 3: Full Autonomy (Monitored)</option>
                    </select>
                  </div>
                  <label className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold">Strict Handoff Rules</div>
                      <div className="text-xs text-gray-500">Agents must justify every workflow handoff</div>
                    </div>
                    <input type="checkbox" defaultChecked className="accent-[#3b82f6]" />
                  </label>
                </div>
              </div>

              {/* Execution */}
              <div className="bg-[#111] border border-white/10 rounded-xl p-6 md:col-span-2">
                <div className="flex items-center gap-2 mb-4 text-yellow-400">
                  <Clock size={18} />
                  <h3 className="font-bold text-sm text-white">Execution & Resources</h3>
                </div>
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="text-sm font-bold block mb-1">Default Model</label>
                    <select className="w-full bg-[#1a1a1a] border border-white/10 rounded p-2 text-xs text-white outline-none">
                      <option>EchoAI Flash (Fastest)</option>
                      <option>EchoAI Pro (Balanced)</option>
                      <option>EchoAI Ultra (Complex Reasoning)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-bold block mb-1">Memory Limit per Agent</label>
                    <select className="w-full bg-[#1a1a1a] border border-white/10 rounded p-2 text-xs text-white outline-none">
                      <option>1M Tokens (Standard)</option>
                      <option>4M Tokens (Enterprise)</option>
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
