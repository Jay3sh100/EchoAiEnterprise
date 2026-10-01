import { useNavigate, useLocation, useParams } from 'react-router-dom';

export default function CopilotNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { projectId } = useParams();
  const base = projectId ? `/projects/${projectId}/copilot` : '/copilot';

  const tabs = [
    { label: 'Workspace', href: base },
    { label: 'Explore Knowledge', href: `${base}/explore` },
    { label: 'Investigate', href: `${base}/investigate` },
    { label: 'Planner', href: `${base}/plan` },
    { label: 'History', href: `${base}/history` },
    { label: 'Prompts', href: `${base}/prompts` },
    { label: 'Explainability', href: `${base}/explain` },
    { label: 'Memory', href: `${base}/memory` },
    { label: 'Collaborate', href: `${base}/collaborate` },
    { label: 'Commands', href: `${base}/commands` },
  ];

  return (
    <div className="border-b px-6 flex items-center gap-6 overflow-x-auto custom-scrollbar whitespace-nowrap shrink-0" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}>
      {tabs.map((tab) => {
        const isActive = location.pathname === tab.href;
        return (
          <button 
            key={tab.label} 
            type="button" 
            onClick={() => navigate(tab.href)} 
            className={`py-3 border-b-2 text-xs font-medium transition-colors ${isActive ? 'border-[#3b82f6] text-[#3b82f6] font-bold' : 'border-transparent text-gray-400 hover:text-white'}`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
