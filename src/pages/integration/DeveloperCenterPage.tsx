import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import IntegrationNav from '../../components/integration/IntegrationNav';
import { Code2, BookOpen, Terminal, Box } from 'lucide-react';

export default function DeveloperCenterPage() {
  const { org: MOCK_ORG } = useAppData();

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <IntegrationNav />
          
          <div className="p-6 max-w-[1200px] mx-auto w-full">
            <div className="mb-8">
              <h1 className="text-2xl font-black flex items-center gap-2">
                <Code2 size={24} className="text-indigo-500" /> Developer Center
              </h1>
              <p className="text-sm text-gray-400 mt-2">Resources for building custom integrations and interacting with the EchoAI API.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#111] border border-white/10 rounded-xl p-6 hover:border-indigo-500/50 transition-colors cursor-pointer group">
                <BookOpen size={32} className="text-indigo-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-lg text-white mb-2">API Documentation</h3>
                <p className="text-sm text-gray-400">Comprehensive guides and reference for the REST and GraphQL APIs.</p>
              </div>

              <div className="bg-[#111] border border-white/10 rounded-xl p-6 hover:border-green-500/50 transition-colors cursor-pointer group">
                <Terminal size={32} className="text-green-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-lg text-white mb-2">REST Explorer</h3>
                <p className="text-sm text-gray-400">Interactive API explorer. Test endpoints and view responses directly in the browser.</p>
              </div>

              <div className="bg-[#111] border border-white/10 rounded-xl p-6 hover:border-orange-500/50 transition-colors cursor-pointer group">
                <Box size={32} className="text-orange-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-lg text-white mb-2">SDK Downloads</h3>
                <p className="text-sm text-gray-400">Official client libraries for Node.js, Python, Go, and Java.</p>
              </div>

              <div className="bg-[#111] border border-white/10 rounded-xl p-6 hover:border-pink-500/50 transition-colors cursor-pointer group">
                <Code2 size={32} className="text-pink-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-lg text-white mb-2">Developer Sandbox</h3>
                <p className="text-sm text-gray-400">Provision an isolated workspace to test your integrations safely.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
