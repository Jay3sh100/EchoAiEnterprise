import React from 'react';
import { Bell, AlertTriangle, CheckSquare, Settings } from 'lucide-react';

interface NotificationItem {
  type: string;
  text: string;
}

interface OrgNotificationsCenterProps {
  data: NotificationItem[];
}

export default function OrgNotificationsCenter({ data }: OrgNotificationsCenterProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'Risk': return <AlertTriangle size={16} className="text-red-400" />;
      case 'Approval': return <CheckSquare size={16} className="text-emerald-400" />;
      case 'System': return <Settings size={16} className="text-blue-400" />;
      default: return <Bell size={16} className="text-[var(--color-accent-violet)]" />;
    }
  };

  return (
    <div className="bg-[var(--color-bg-card)] border border-white/5 rounded-3xl p-6 h-full flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <Bell size={20} className="text-[var(--color-accent-teal)]" />
        <h2 className="text-xl font-bold text-white tracking-tight">Notifications</h2>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto custom-scrollbar">
        {data.map((notification, idx) => (
          <div key={idx} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
            <div className="w-8 h-8 rounded-full bg-black/40 border border-white/5 flex items-center justify-center shrink-0">
              {getIcon(notification.type)}
            </div>
            <div>
              <p className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-1">{notification.type}</p>
              <p className="text-sm text-white/90 leading-relaxed">{notification.text}</p>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-sm font-medium text-white transition-colors">
        View All Notifications
      </button>
    </div>
  );
}
