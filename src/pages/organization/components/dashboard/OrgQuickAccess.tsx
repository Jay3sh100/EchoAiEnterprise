import React from 'react';
import { PlusCircle, UserPlus, FileBarChart, Bot, CalendarPlus, FolderPlus, CreditCard, Puzzle } from 'lucide-react';

export default function OrgQuickAccess() {
  const actions = [
    { icon: <PlusCircle size={24} />, label: 'Create Project', color: 'text-emerald-400' },
    { icon: <UserPlus size={24} />, label: 'Invite Employee', color: 'text-blue-400' },
    { icon: <FileBarChart size={24} />, label: 'Generate Report', color: 'text-[var(--color-accent-teal)]' },
    { icon: <Bot size={24} />, label: 'Open AI Copilot', color: 'text-[var(--color-accent-violet)]' },
    { icon: <CalendarPlus size={24} />, label: 'Create Meeting', color: 'text-white' },
    { icon: <FolderPlus size={24} />, label: 'Create Workspace', color: 'text-amber-400' },
    { icon: <CreditCard size={24} />, label: 'Manage Billing', color: 'text-white' },
    { icon: <Puzzle size={24} />, label: 'Integrations', color: 'text-white' },
  ];

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-bold text-white tracking-tight px-1">Quick Access</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {actions.map((action, idx) => (
          <button key={idx} className="bg-[var(--color-bg-card)] border border-white/5 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 hover:bg-white/5 hover:border-white/20 transition-all group">
            <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center transition-transform group-hover:scale-110 group-hover:bg-white/10 ${action.color}`}>
              {action.icon}
            </div>
            <span className="text-xs font-bold text-[var(--color-text-secondary)] text-center group-hover:text-white transition-colors">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
