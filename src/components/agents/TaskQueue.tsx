import { CheckCircle2, Clock, PlayCircle, AlertCircle } from 'lucide-react';
import type { AgentTask } from '../../types/agents';

interface TaskQueueProps {
  tasks: AgentTask[];
}

export default function TaskQueue({ tasks }: TaskQueueProps) {
  return (
    <div className="flex flex-col gap-3">
      {tasks.length === 0 ? (
        <div className="text-center p-8 bg-[#111] border border-white/10 rounded-xl text-gray-500 text-sm">
          No tasks currently in queue.
        </div>
      ) : (
        tasks.map(task => (
          <div key={task.id} className="bg-[#111] border border-white/10 rounded-xl p-4 flex flex-col gap-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                {task.status === 'Completed' && <CheckCircle2 size={16} className="text-green-500" />}
                {task.status === 'In Progress' && <PlayCircle size={16} className="text-blue-500" />}
                {task.status === 'Pending' && <Clock size={16} className="text-gray-400" />}
                {task.status === 'Failed' && <AlertCircle size={16} className="text-red-500" />}
                <h4 className="font-bold text-sm text-white">{task.title}</h4>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/5 text-gray-400">
                {task.confidence}% CONFIDENCE
              </span>
            </div>
            
            <p className="text-xs text-gray-400">{task.description}</p>
            
            {task.reasoning && (
              <div className="mt-2 p-3 rounded-lg bg-white/5 text-xs text-gray-300 border border-white/5">
                <span className="font-bold text-white mb-1 block">AI Reasoning:</span>
                {task.reasoning}
              </div>
            )}
            
            {task.evidence && task.evidence.length > 0 && (
              <div className="flex gap-2 mt-1">
                {task.evidence.map((ev, i) => (
                  <span key={i} className="text-[10px] px-2 py-1 rounded bg-white/5 text-gray-400 border border-white/10">
                    {ev}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}
