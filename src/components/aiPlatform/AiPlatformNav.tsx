import { Link, useLocation } from 'react-router-dom';
import { 
  Activity, Settings, Cpu, Workflow, GitMerge, 
  TerminalSquare, DollarSign, ShieldCheck, Library, Scale
} from 'lucide-react';
import { cn } from '../../utils/helpers';

export default function AiPlatformNav() {
  const location = useLocation();

  const links = [
    { to: '/settings/ai', label: 'Dashboard', icon: <Activity size={15} /> },
    { to: '/settings/ai/providers', label: 'Providers', icon: <Settings size={15} /> },
    { to: '/settings/ai/models', label: 'Models', icon: <Cpu size={15} /> },
    { to: '/settings/ai/capabilities', label: 'Capabilities', icon: <Workflow size={15} /> },
    { to: '/settings/ai/runtime', label: 'Runtime', icon: <GitMerge size={15} /> },
    { to: '/settings/ai/telemetry', label: 'Telemetry', icon: <TerminalSquare size={15} /> },
    { to: '/settings/ai/costs', label: 'Costs', icon: <DollarSign size={15} /> },
    { to: '/settings/ai/governance', label: 'Governance', icon: <Scale size={15} /> },
    { to: '/settings/ai/prompts', label: 'Prompts', icon: <Library size={15} /> },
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
