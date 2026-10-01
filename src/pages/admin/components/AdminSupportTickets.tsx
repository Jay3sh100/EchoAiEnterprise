import React from 'react';
import { LifeBuoy, ArrowRight } from 'lucide-react';

interface Ticket {
  id: string;
  org: string;
  priority: string;
  assigned: string;
  status: string;
  category: string;
  created: string;
}

interface AdminSupportTicketsProps {
  data: Ticket[];
}

export default function AdminSupportTickets({ data }: AdminSupportTicketsProps) {
  return (
    <div className="bg-[#0a101d] border border-white/5 rounded-3xl p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <LifeBuoy size={20} className="text-blue-400" />
          <h2 className="text-xl font-bold text-white tracking-tight">Support Queue</h2>
        </div>
        <button className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors">
          View All Tickets
        </button>
      </div>

      <div className="flex-1 space-y-3">
        {data.map((ticket) => (
          <div key={ticket.id} className="bg-white/5 border border-white/5 rounded-xl p-4 hover:border-white/20 transition-all group flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <span className="text-xs font-mono font-bold text-[#64748b]">{ticket.id}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                  ticket.priority === 'High' ? 'bg-red-500/10 text-red-400' :
                  ticket.priority === 'Medium' ? 'bg-amber-500/10 text-amber-400' :
                  'bg-emerald-500/10 text-emerald-400'
                }`}>
                  {ticket.priority}
                </span>
                <span className="text-xs text-white bg-white/10 px-2 py-0.5 rounded">{ticket.status}</span>
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors cursor-pointer">{ticket.category} - {ticket.org}</h3>
              <div className="flex items-center gap-2 mt-2 text-xs text-[#64748b]">
                <span>Assigned: <strong className="text-white">{ticket.assigned}</strong></span>
                <span>•</span>
                <span>{ticket.created}</span>
              </div>
            </div>
            <button className="w-8 h-8 rounded-lg bg-white/5 text-white hover:bg-blue-500 hover:text-white flex items-center justify-center transition-colors">
              <ArrowRight size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
