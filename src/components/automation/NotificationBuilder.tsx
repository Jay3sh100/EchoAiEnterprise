import type { NotificationTemplate } from '../../types/automation';
import { Bell, Hash, Mail, Settings } from 'lucide-react';

interface NotificationBuilderProps {
  templates: NotificationTemplate[];
}

export default function NotificationBuilder({ templates }: NotificationBuilderProps) {
  return (
    <div className="space-y-4">
      {templates.map(t => (
        <div key={t.id} className="bg-[#111] border border-white/10 rounded-xl p-5 flex items-center justify-between group">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <Bell size={16} className={t.priority === 'High' ? 'text-red-400' : 'text-blue-400'} />
              <h3 className="font-bold text-sm text-white">{t.name}</h3>
              <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-white/5 uppercase text-gray-400">
                {t.priority} Priority
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-2">Condition: <span className="font-mono text-gray-300 bg-black/50 px-1 py-0.5 rounded">{t.conditions}</span></p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {t.channels.map(c => (
                <span key={c} className="flex items-center gap-1 text-[10px] text-gray-300 bg-white/5 px-2 py-1 rounded border border-white/10">
                  {c.includes('Slack') || c.includes('Teams') ? <Hash size={10} /> : <Mail size={10} />}
                  {c}
                </span>
              ))}
            </div>
            <button className="p-2 rounded bg-white/5 hover:bg-white/10 text-gray-400 transition-colors">
              <Settings size={14} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
