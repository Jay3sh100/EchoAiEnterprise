// ── Chat Window ───────────────────────────────────────────────────────────────
import { useState, useRef, useEffect } from 'react';
import { Bot, User, Sparkles, Send, Loader2 } from 'lucide-react';
import type { CopilotMessage } from '../../types/copilot';
import CitationViewer from './CitationViewer';
import ReasoningTimeline from './ReasoningTimeline';
import RecommendationCards from './RecommendationCards';
import KnowledgeCard from './KnowledgeCard';

interface ChatWindowProps {
  messages: CopilotMessage[];
  onSendMessage: (query: string) => void;
  isTyping: boolean;
}

export default function ChatWindow({ messages, onSendMessage, isTyping }: ChatWindowProps) {
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;
    onSendMessage(input);
    setInput('');
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a]">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 custom-scrollbar">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center p-6">
            <div className="w-16 h-16 rounded-full bg-[#3b82f620] flex items-center justify-center mb-6">
              <Sparkles size={32} color="#3b82f6" />
            </div>
            <h2 className="text-xl font-black text-white mb-2">I am the AI Project Copilot.</h2>
            <p className="text-sm text-gray-400 max-w-md">
              Ask me anything about the project. I have full context of all meetings, requirements, decisions, and code.
            </p>
          </div>
        )}

        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-4 max-w-4xl mx-auto ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            {/* Avatar */}
            <div className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center border" style={{ background: msg.role === 'ai' ? '#3b82f620' : 'rgba(255,255,255,0.05)', borderColor: msg.role === 'ai' ? '#3b82f630' : 'rgba(255,255,255,0.1)' }}>
              {msg.role === 'ai' ? <Bot size={16} color="#3b82f6" /> : <User size={16} color="#fff" />}
            </div>
            
            {/* Content */}
            <div className={`flex-1 space-y-4 ${msg.role === 'user' ? 'text-right' : ''}`}>
              {msg.role === 'user' ? (
                <div className="inline-block p-3 rounded-xl bg-white/10 text-sm text-white border border-white/5">
                  {msg.content}
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Summary & Citations */}
                  <div className="text-sm text-gray-200 leading-relaxed">
                    {msg.content} 
                    {msg.metadata?.evidence?.map((ev) => (
                      <CitationViewer key={ev.id} citation={ev} />
                    ))}
                  </div>

                  {msg.metadata && (
                    <div className="p-4 rounded-xl border border-white/10 bg-[#111] space-y-6">
                      
                      {/* Reasoning */}
                      <ReasoningTimeline chain={msg.metadata.reasoningChain} />
                      
                      {/* Related Knowledge */}
                      <div className="pt-4 border-t border-white/10">
                        <h4 className="text-[10px] font-bold uppercase text-gray-500 mb-3">Linked Context</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                          {msg.metadata.relatedObjects.map(obj => (
                            <KnowledgeCard key={obj.id} object={obj} />
                          ))}
                        </div>
                      </div>

                      {/* Recommendations */}
                      <RecommendationCards recommendations={msg.metadata.recommendations} />
                      
                      {/* Follow ups */}
                      {msg.metadata.suggestedFollowUps.length > 0 && (
                        <div className="pt-4 border-t border-white/10 flex flex-wrap gap-2">
                          {msg.metadata.suggestedFollowUps.map((q, i) => (
                            <button key={i} onClick={() => onSendMessage(q)} className="text-[10px] px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-gray-300 transition-colors">
                              {q}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-4 max-w-4xl mx-auto">
             <div className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center border bg-[#3b82f620] border-[#3b82f630]">
                <Loader2 size={16} className="animate-spin text-[#3b82f6]" />
             </div>
             <div className="text-xs text-gray-500 py-2">Consulting Project Intelligence Engine...</div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 sm:p-6 border-t border-white/10 bg-[#111]">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask the project anything (Press / for commands)..."
              disabled={isTyping}
              className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl pl-4 pr-12 py-4 text-sm text-white outline-none focus:border-[#3b82f6] disabled:opacity-50"
            />
            <button 
              type="submit" 
              disabled={!input.trim() || isTyping}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-[#3b82f6] text-white disabled:opacity-50 hover:bg-[#2563eb] transition-colors"
            >
              <Send size={16} />
            </button>
          </form>
          <div className="flex items-center justify-center gap-4 mt-3 text-[10px] text-gray-500 font-bold uppercase tracking-wider">
            <span>Powered by EchoAI</span>
            <span>•</span>
            <span>PIE Integration Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
