import { Link, useLocation } from 'react-router-dom';
import { LayoutGrid, PenTool, Zap, FileCode2, Activity, UserCheck, Bell, BarChart3, ShoppingBag, Settings } from 'lucide-react';
import { cn } from '../../utils/helpers';

export default function AutomationNav() {
  const location = useLocation();

  const links = [
    { to: '/automation', label: 'Dashboard', icon: <LayoutGrid size={15} /> },
    { to: '/automation/builder', label: 'Builder', icon: <PenTool size={15} /> },
    { to: '/automation/triggers', label: 'Triggers', icon: <Zap size={15} /> },
    { to: '/automation/templates', label: 'Templates', icon: <FileCode2 size={15} /> },
    { to: '/automation/executions', label: 'Executions', icon: <Activity size={15} /> },
    { to: '/automation/approvals', label: 'Approvals', icon: <UserCheck size={15} /> },
    { to: '/automation/notifications', label: 'Notifications', icon: <Bell size={15} /> },
    { to: '/automation/analytics', label: 'Analytics', icon: <BarChart3 size={15} /> },
    { to: '/automation/marketplace', label: 'Marketplace', icon: <ShoppingBag size={15} /> },
    { to: '/automation/settings', label: 'Settings', icon: <Settings size={15} /> },
  ];

  return (
    <div className="border-b border-white/10 mb-6 bg-[#0a0a0a] sticky top-0 z-10">
      <div className="flex items-center gap-6 px-6 max-w-[1400px] mx-auto overflow-x-auto no-scrollbar">
        {links.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                'flex items-center gap-2 py-4 text-xs font-bold border-b-2 transition-colors whitespace-nowrap',
                isActive
                  ? 'border-[#3b82f6] text-[#3b82f6]'
                  : 'border-transparent text-gray-400 hover:text-white hover:border-white/20'
              )}
            >
              {link.icon}
              {link.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
