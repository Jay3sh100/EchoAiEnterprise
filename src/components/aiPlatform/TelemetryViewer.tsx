import type { AITelemetryLog } from '../../types/aiPlatform';
import { Search, Filter, Cpu, DollarSign, Clock } from 'lucide-react';

interface TelemetryViewerProps {
  logs: AITelemetryLog[];
}

export default function TelemetryViewer({ logs }: TelemetryViewerProps) {
  return (
    <div className="bg-[#111] border border-white/10 rounded-xl overflow-hidden flex flex-col h-[600px]">
      <div className="p-4 border-b border-white/10 flex items-center gap-4 bg-black/20">
        <div className="flex-1 relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search telemetry by capability, model, or status..." 
            className="w-full bg-black/50 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-[#3b82f6] transition-colors"
          />
        </div>
        <button className="flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs font-bold text-gray-300 transition-colors">
          <Filter size={14} /> Filter
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-2">
        {logs.map(log => (
          <div key={log.id} className="bg-black/40 border border-white/5 rounded-lg p-4 hover:border-white/10 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-500 font-mono">{new Date(log.timestamp).toLocaleTimeString()}</span>
                <span className="text-sm font-bold text-white">{log.capability}</span>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                  log.status === 'Success' ? 'bg-green-500/10 text-green-400' : 
                  log.status === 'Error' ? 'bg-red-500/10 text-red-400' : 'bg-yellow-500/10 text-yellow-400'
                }`}>
                  {log.status}
                </span>
                {log.errorType && (
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                    {log.errorType}
                  </span>
                )}
                {log.retryCount > 0 && (
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-400 uppercase tracking-wider">
                    Retries: {log.retryCount}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-gray-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded-full">
                  {log.project} • {log.workspace}
                </span>
                <span className="text-[10px] text-gray-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded-full">
                  {log.user}
                </span>
                <div className="text-[10px] text-gray-500 font-bold bg-white/5 px-2 py-0.5 rounded ml-2 border border-white/10">
                  Prompt: {log.promptVersion}
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 bg-black/40 p-3 rounded-lg border border-white/5">
              <div>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1 flex items-center gap-1.5"><Cpu size={12} /> Model</p>
                <p className="text-xs font-bold text-gray-300">{log.model}</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1 flex items-center gap-1.5"><Clock size={12} /> Exec Time</p>
                <p className="text-xs font-mono text-gray-300">{log.executionTimeMs}ms</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1 flex items-center gap-1.5">Latency TTFB</p>
                <p className="text-xs font-mono text-gray-300">{log.latencyMs}ms</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Tokens (In/Out)</p>
                <p className="text-xs font-mono text-gray-300">{log.inputTokens} / {log.outputTokens}</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1 flex items-center gap-1.5"><DollarSign size={12} /> Est. Cost</p>
                <p className="text-xs font-mono text-gray-300">${log.estimatedCost.toFixed(4)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
