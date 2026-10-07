import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Building2, Users, CreditCard, DollarSign, 
  Activity, Zap, ToggleLeft, ShieldCheck, LifeBuoy, 
  Puzzle, FileText, Bell, Settings, BrainCircuit 
} from 'lucide-react';

export default function AdminSidebar() {
  const navItems = [
    { label: 'Dashboard', icon: <LayoutDashboard size={20} />, href: '/admin', exact: true },
    { label: 'Organizations', icon: <Building2 size={20} />, href: '/admin/organizations' },
    { label: 'Users', icon: <Users size={20} />, href: '/admin/users' },
    { label: 'Subscriptions', icon: <CreditCard size={20} />, href: '/admin/subscriptions' },
    { label: 'Revenue', icon: <DollarSign size={20} />, href: '/admin/revenue' },
    { label: 'Platform Health', icon: <Activity size={20} />, href: '/admin/platform' },
    { label: 'AI Platform', icon: <BrainCircuit size={20} />, href: '/admin/ai-platform' },
    { label: 'Feature Flags', icon: <ToggleLeft size={20} />, href: '/admin/feature-flags' },
    { label: 'Security', icon: <ShieldCheck size={20} />, href: '/admin/security' },
    { label: 'Support Center', icon: <LifeBuoy size={20} />, href: '/admin/support' },
    { label: 'Integrations', icon: <Puzzle size={20} />, href: '/admin/integrations' },
    { label: 'Audit Logs', icon: <FileText size={20} />, href: '/admin/audit' },
    { label: 'Announcements', icon: <Bell size={20} />, href: '/admin/announcements' },
    { label: 'Settings', icon: <Settings size={20} />, href: '/admin/settings' },
  ];

  return (
    <aside className="w-64 bg-[#0a101d] border-r border-white/10 flex flex-col h-screen shrink-0 sticky top-0 z-50 transition-all">
      <div className="h-16 flex items-center px-6 border-b border-white/10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.3)] border border-white/20">
            <span className="text-white font-black text-lg font-mono">E</span>
          </div>
          <span className="font-black text-white text-lg tracking-tight">EchoAI Admin</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-3 flex flex-col gap-1 custom-scrollbar">
        <div className="px-3 mb-2 text-xs font-bold tracking-wider text-[#64748b] uppercase">Platform Control</div>
        
        {navItems.map((item, idx) => (
          <NavLink
            key={idx}
            to={item.href}
            end={item.exact}
            className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group relative overflow-hidden ${
              isActive 
                ? 'bg-[#1e293b]/50 text-white border border-white/10 shadow-sm' 
                : 'text-[#94a3b8] hover:bg-[#1e293b]/30 hover:text-white border border-transparent'
            }`}
          >
            {({ isActive }) => (
              <>
                <div className={`shrink-0 z-10 transition-colors ${isActive ? 'text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'group-hover:text-white'}`}>
                  {item.icon}
                </div>
                <span className="font-medium whitespace-nowrap z-10">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
