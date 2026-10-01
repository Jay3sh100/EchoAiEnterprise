import type { WorkflowExecution } from '../../types/automation';
import { Terminal, CheckCircle2, AlertCircle, Clock } from 'lucide-react';

interface ExecutionTimelineProps {
  executions: WorkflowExecution[];
}

export default function ExecutionTimeline({ executions }: ExecutionTimelineProps) {
  return (
    <div className="space-y-4">
      {executions.map(exec => (
        <div key={exec.id} className="bg-[#111] border border-white/10 rounded-xl overflow-hidden flex flex-col">
          <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/20">
            <div className="flex items-center gap-3">
              {exec.status === 'Completed' && <CheckCircle2 size={16} className="text-green-500" />}
              {exec.status === 'Failed' && <AlertCircle size={16} className="text-red-500" />}
              {exec.status === 'Running' && <Clock size={16} className="text-blue-500" />}
              
              <div>
                <h4 className="font-bold text-sm text-white">{exec.workflowName}</h4>
                <p className="text-[10px] text-gray-500 mt-0.5">ID: {exec.id} • Trigger: {exec.triggerSource}</p>
              </div>
            </div>
            <div className="text-right">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${exec.status === 'Completed' ? 'bg-green-500/10 text-green-400' : exec.status === 'Failed' ? 'bg-red-500/10 text-red-400' : 'bg-blue-500/10 text-blue-400'}`}>
                {exec.status}
              </span>
              <p className="text-[10px] text-gray-500 mt-1">{new Date(exec.startTime).toLocaleString()} {exec.durationMs && `• ${exec.durationMs}ms`}</p>
            </div>
          </div>
          
          <div className="p-4 bg-black/40 font-mono text-[10px] text-gray-400 leading-relaxed overflow-x-auto">
            <div className="flex items-center gap-2 mb-2 pb-2 border-b border-white/10 text-gray-500">
              <Terminal size={12} /> Execution Logs
            </div>
            {exec.logs.map((log, i) => (
              <div key={i} className={log.includes('ERROR') ? 'text-red-400' : 'text-gray-300'}>{log}</div>
            ))}
            
            <div className="mt-4 pt-4 border-t border-white/10 text-gray-300">
              <strong className="text-white block mb-1">AI Reasoning:</strong>
              {exec.reasoning}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
