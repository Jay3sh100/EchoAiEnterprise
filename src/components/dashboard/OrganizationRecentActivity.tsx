import React from 'react';
import { FileText, CheckCircle, ShieldAlert, Sparkles, UserPlus } from 'lucide-react';
import { cn } from '../../utils/helpers';

interface Activity {
  id: string;
  user: string;
  action: string;
  type: string;
  time: string;
  icon: string;
  color: string;
}

interface OrganizationRecentActivityProps {
  activities: Activity[];
}

export default function OrganizationRecentActivity({ activities }: OrganizationRecentActivityProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileText': return <FileText size={14} />;
      case 'CheckCircle': return <CheckCircle size={14} />;
      case 'ShieldAlert': return <ShieldAlert size={14} />;
      case 'Sparkles': return <Sparkles size={14} />;
      case 'UserPlus': return <UserPlus size={14} />;
      default: return <Sparkles size={14} />;
    }
  };

  return (
    <div className="w-full flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] overflow-hidden">
      <div className="flex items-center justify-between p-5 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        <h3 className="text-sm font-bold text-[var(--color-text-primary)] flex items-center gap-2">
          Activity Timeline
        </h3>
      </div>
      
      <div className="flex flex-col p-6">
        <div className="relative border-l border-[var(--color-border)] ml-3 flex flex-col gap-6">
          {activities.map((activity, index) => (
            <div key={activity.id} className="relative pl-6">
              <div 
                className="absolute -left-[13px] top-0.5 w-6 h-6 rounded-full border-4 border-[var(--color-bg-card)] flex items-center justify-center shadow-sm"
                style={{ background: activity.color, color: 'white' }}
              >
                {getIcon(activity.icon)}
              </div>
              <div className="flex flex-col gap-0.5">
                <p className="text-sm text-[var(--color-text-primary)]">
                  <span className="font-semibold">{activity.user}</span> {activity.action}
                </p>
                <p className="text-[11px] text-[var(--color-text-muted)] font-mono">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
