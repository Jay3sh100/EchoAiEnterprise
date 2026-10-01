// ── Copilot Workspace Page ────────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import CopilotNav from '../../components/copilot/CopilotNav';
import ChatWindow from '../../components/copilot/ChatWindow';
import ConversationCard from '../../components/copilot/ConversationCard';
import RelationshipPreview from '../../components/copilot/RelationshipPreview';
import { getConversationHistory, sendCopilotQuery } from '../../api/copilot';
import type { CopilotMessage, Conversation } from '../../types/copilot';
import { Plus, Search } from 'lucide-react';
import { AiFeatureWrapper } from '../../components/ui/AiFeatureWrapper';

export default function CopilotWorkspacePage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId = 'prj_001' } = useParams();
  const [history, setHistory] = useState<Conversation[]>([]);
  const [messages, setMessages] = useState<CopilotMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    getConversationHistory(projectId).then(setHistory);
  }, [projectId]);

  const handleSendMessage = async (query: string) => {
    const userMsg: CopilotMessage = {
      id: `user_${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: 'Just now'
    };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    const aiMsg = await sendCopilotQuery(projectId, query);
    setMessages(prev => [...prev, aiMsg]);
    setIsTyping(false);
  };

  return (
    <div className="min-h-screen flex bg-[#050505] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        <CopilotNav />
        
        <AiFeatureWrapper features={['Contextual Copilot Chat', 'Live Graph Analysis', 'Real-time Project Insights']}>
          <div className="flex-1 flex overflow-hidden">
            
            {/* Left: History Sidebar */}
            <div className="w-64 border-r border-white/10 bg-[#0a0a0a] flex flex-col hidden md:flex shrink-0">
              <div className="p-4 border-b border-white/10 flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 bg-[#3b82f6] hover:bg-[#2563eb] text-white rounded-lg py-2 text-xs font-bold transition-colors">
                  <Plus size={14} /> New Chat
                </button>
              </div>
              <div className="p-3 border-b border-white/10 relative">
                <Search size={12} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="text" placeholder="Search chats..." className="w-full bg-[#111] border border-white/10 rounded pl-7 pr-3 py-1.5 text-xs text-white outline-none focus:border-[#3b82f6]" />
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-1 custom-scrollbar">
                <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 px-1">Pinned</div>
                {history.filter(h => h.isPinned).map(h => <ConversationCard key={h.id} conversation={h} />)}
                
                <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 px-1 mt-6">Recent</div>
                {history.filter(h => !h.isPinned).map(h => <ConversationCard key={h.id} conversation={h} />)}
              </div>
            </div>

            {/* Center: Chat Window */}
            <div className="flex-1 min-w-0 h-full">
              <ChatWindow messages={messages} onSendMessage={handleSendMessage} isTyping={isTyping} />
            </div>

            {/* Right: Project Context */}
            <div className="w-80 border-l border-white/10 bg-[#0a0a0a] flex flex-col hidden xl:flex shrink-0">
               <div className="p-4 border-b border-white/10">
                 <h3 className="text-sm font-bold text-white mb-1">Project Phoenix</h3>
                 <div className="text-[10px] text-gray-500 flex items-center gap-2">
                   <span className="w-2 h-2 rounded-full bg-yellow-500" /> At Risk • Sprint 42
                 </div>
               </div>
               <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
                 {messages.length > 0 && messages[messages.length - 1].metadata ? (
                   <RelationshipPreview objects={messages[messages.length - 1].metadata!.relatedObjects} />
                 ) : (
                   <div className="text-xs text-gray-500 text-center p-4">Context graph will build as you chat.</div>
                 )}
                 
                 <div className="space-y-2">
                    <div className="text-[10px] font-bold uppercase text-gray-500">Live Context Alerts</div>
                    <div className="p-3 border border-red-500/20 bg-red-500/5 rounded-lg text-xs text-red-500">
                      Warning: 3 new unresolved dependencies detected in last 24h.
                    </div>
                 </div>
               </div>
            </div>

          </div>
        </AiFeatureWrapper>
      </div>
    </div>
  );
}
