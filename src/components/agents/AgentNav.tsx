import { Link, useLocation } from 'react-router-dom';
import { Users, GitPullRequest, Settings, Clock, Zap, ShoppingBag } from 'lucide-react';
import { cn } from '../../utils/helpers';

export default function AgentNav() {
  const location = useLocation();

  const links = [
    { to: '/agents', label: 'Agent Hub', icon: <Users size={15} /> },
    { to: '/agents/collaboration', label: 'Collaboration', icon: <GitPullRequest size={15} /> },
    { to: '/agents/automation', label: 'Automation Center', icon: <Zap size={15} /> },
    { to: '/agents/history', label: 'Activity Timeline', icon: <Clock size={15} /> },
    { to: '/agents/marketplace', label: 'Marketplace', icon: <ShoppingBag size={15} /> },
    { to: '/agents/settings', label: 'Settings', icon: <Settings size={15} /> },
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
