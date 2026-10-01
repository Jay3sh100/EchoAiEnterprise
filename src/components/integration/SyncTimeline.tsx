import type { SyncJob } from '../../types/integration';
import { CheckCircle2, AlertCircle, Clock, RefreshCw } from 'lucide-react';

interface SyncTimelineProps {
  jobs: SyncJob[];
}

export default function SyncTimeline({ jobs }: SyncTimelineProps) {
  return (
    <div className="relative pl-4 border-l border-white/10 space-y-6">
      {jobs.map(job => (
        <div key={job.id} className="relative">
          <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full ring-4 ring-[#0a0a0a] flex items-center justify-center">
            {job.status === 'Completed' ? (
              <div className="w-2.5 h-2.5 bg-green-500 rounded-full" />
            ) : job.status === 'Failed' ? (
              <div className="w-2.5 h-2.5 bg-red-500 rounded-full" />
            ) : job.status === 'Running' ? (
              <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-pulse" />
            ) : (
              <div className="w-2.5 h-2.5 bg-gray-500 rounded-full" />
            )}
          </div>
          
          <div className="pl-4">
            <div className="bg-[#111] border border-white/10 rounded-xl p-4 hover:border-white/20 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-sm text-white">{job.platform} Sync</h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/5 text-gray-400">
                    {job.objectType}
                  </span>
                </div>
                <span className="text-[10px] text-gray-500 font-bold">{new Date(job.timestamp).toLocaleTimeString()}</span>
              </div>
              
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1.5 text-gray-400">
                  {job.status === 'Completed' && <CheckCircle2 size={14} className="text-green-500" />}
                  {job.status === 'Failed' && <AlertCircle size={14} className="text-red-500" />}
                  {job.status === 'Running' && <RefreshCw size={14} className="text-blue-500 animate-spin" />}
                  {job.status === 'Queued' && <Clock size={14} className="text-gray-500" />}
                  <span className="font-bold">{job.status}</span>
                </div>
                
                {job.durationMs && (
                  <div className="text-gray-500">
                    Duration: {job.durationMs}ms
                  </div>
                )}
                
                {job.itemsProcessed !== undefined && (
                  <div className="text-gray-500">
                    Processed: <span className="text-white font-bold">{job.itemsProcessed} objects</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
