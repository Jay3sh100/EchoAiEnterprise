import type { IntegrationLog } from '../../types/integration';
import { Terminal, Search, Filter } from 'lucide-react';

interface LogViewerProps {
  logs: IntegrationLog[];
}

export default function LogViewer({ logs }: LogViewerProps) {
  return (
    <div className="bg-[#111] border border-white/10 rounded-xl overflow-hidden flex flex-col h-[600px]">
      {/* Toolbar */}
      <div className="p-4 border-b border-white/10 flex items-center gap-4 bg-black/20">
        <div className="flex-1 relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search request payloads, endpoints, or error codes..." 
            className="w-full bg-black/50 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-[#3b82f6] transition-colors"
          />
        </div>
        <button className="flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs font-bold text-gray-300 transition-colors">
          <Filter size={14} /> Filter
        </button>
      </div>
      
      {/* Log Feed */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-2">
        {logs.map(log => (
          <div key={log.id} className="font-mono text-[10px] bg-black/40 border border-white/5 rounded-lg p-3 hover:border-white/10 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-gray-500">{new Date(log.timestamp).toISOString()}</span>
                <span className="px-1.5 py-0.5 rounded bg-white/10 text-gray-300 font-bold">{log.platform}</span>
                <span className="text-gray-400">{log.objectType}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-500">{log.executionTimeMs}ms</span>
                <span className={`px-2 py-0.5 rounded font-bold uppercase tracking-wider ${log.status === 'Success' ? 'text-green-400 bg-green-500/10' : log.status === 'Error' ? 'text-red-400 bg-red-500/10' : 'text-yellow-400 bg-yellow-500/10'}`}>
                  {log.status}
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
              <div>
                <div className="text-gray-500 mb-1 flex items-center gap-1.5"><Terminal size={10} /> Request</div>
                <div className="text-blue-300 break-all">{log.request}</div>
              </div>
              <div>
                <div className="text-gray-500 mb-1 flex items-center gap-1.5"><Terminal size={10} /> Response</div>
                <div className={log.status === 'Error' ? 'text-red-300 break-all' : 'text-green-300 break-all'}>{log.response}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
