import { Link, useLocation } from 'react-router-dom';
import { 
  Network, Settings, Activity, Workflow, Webhook, 
  TerminalSquare, ShoppingBag, Key, ShieldCheck, Code2
} from 'lucide-react';
import { cn } from '../../utils/helpers';

export default function IntegrationNav() {
  const location = useLocation();

  const links = [
    { to: '/integrations', label: 'Dashboard', icon: <Network size={15} /> },
    { to: '/integrations/sync', label: 'Sync Center', icon: <Activity size={15} /> },
    { to: '/integrations/mapping', label: 'Data Mapping', icon: <Workflow size={15} /> },
    { to: '/integrations/webhooks', label: 'Webhooks', icon: <Webhook size={15} /> },
    { to: '/integrations/logs', label: 'Logs', icon: <TerminalSquare size={15} /> },
    { to: '/integrations/catalog', label: 'Marketplace', icon: <ShoppingBag size={15} /> },
    { to: '/integrations/api', label: 'API Keys', icon: <Key size={15} /> },
    { to: '/integrations/health', label: 'Health', icon: <ShieldCheck size={15} /> },
    { to: '/integrations/developer', label: 'Developer', icon: <Code2 size={15} /> },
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
