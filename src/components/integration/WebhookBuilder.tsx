import type { Webhook } from '../../types/integration';
import { Webhook as WebhookIcon, Settings, Trash2, Copy } from 'lucide-react';

interface WebhookBuilderProps {
  webhooks: Webhook[];
}

export default function WebhookBuilder({ webhooks }: WebhookBuilderProps) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-white">Configured Webhooks</h3>
        <button className="px-4 py-2 bg-[#3b82f6] hover:bg-[#2563eb] rounded-lg text-xs font-bold text-white transition-colors">
          Create Webhook
        </button>
      </div>

      {webhooks.map(hook => (
        <div key={hook.id} className="bg-[#111] border border-white/10 rounded-xl p-5 flex items-center justify-between group">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <WebhookIcon size={16} className={hook.type === 'Incoming' ? 'text-green-400' : 'text-blue-400'} />
              <h4 className="font-bold text-sm text-white">{hook.name}</h4>
              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${hook.type === 'Incoming' ? 'bg-green-500/10 text-green-400' : 'bg-blue-500/10 text-blue-400'}`}>
                {hook.type}
              </span>
              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${hook.status === 'Active' ? 'bg-white/10 text-white' : 'bg-gray-500/20 text-gray-500'}`}>
                {hook.status}
              </span>
            </div>
            
            <div className="flex items-center gap-2 mt-2">
              <code className="text-[10px] text-gray-400 bg-black/50 px-2 py-1 rounded truncate max-w-md">
                {hook.url}
              </code>
              <button className="text-gray-500 hover:text-white transition-colors" title="Copy URL">
                <Copy size={12} />
              </button>
            </div>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <div className="text-[10px] text-gray-500 font-bold">
              Success: <span className={hook.successRate > 90 ? 'text-green-400' : 'text-red-400'}>{hook.successRate}%</span>
            </div>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-1.5 bg-white/5 hover:bg-white/10 rounded text-gray-400"><Settings size={14} /></button>
              <button className="p-1.5 bg-white/5 hover:bg-red-500/20 rounded text-red-400"><Trash2 size={14} /></button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
