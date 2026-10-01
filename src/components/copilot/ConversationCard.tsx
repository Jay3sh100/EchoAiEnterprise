// ── Conversation Card ─────────────────────────────────────────────────────────
import { MessageSquare, MoreHorizontal, Pin } from 'lucide-react';
import type { Conversation } from '../../types/copilot';

interface ConversationCardProps {
  conversation: Conversation;
  isActive?: boolean;
}

export default function ConversationCard({ conversation, isActive }: ConversationCardProps) {
  return (
    <div className={`p-3 rounded-lg border transition-colors cursor-pointer group ${isActive ? 'bg-[#3b82f610] border-[#3b82f630]' : 'bg-transparent border-transparent hover:bg-white/5'}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <MessageSquare size={14} className={isActive ? 'text-[#3b82f6]' : 'text-gray-500'} />
          <span className={`text-xs truncate ${isActive ? 'text-[#3b82f6] font-bold' : 'text-gray-300 font-medium group-hover:text-white'}`}>
            {conversation.title}
          </span>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          {conversation.isPinned && <Pin size={12} className="text-gray-400" />}
          <button className="text-gray-500 hover:text-white"><MoreHorizontal size={14} /></button>
        </div>
      </div>
      <div className="flex items-center justify-between mt-2 pl-6">
        <span className="text-[10px] text-gray-500">{conversation.updatedAt}</span>
        <span className="text-[9px] font-bold text-gray-500 bg-white/5 px-1.5 py-0.5 rounded">{conversation.messageCount} msgs</span>
      </div>
    </div>
  );
}
