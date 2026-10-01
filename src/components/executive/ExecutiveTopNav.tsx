import { useNavigate, useLocation } from 'react-router-dom';

export default function ExecutiveTopNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { label: 'Overview', href: '/executive' },
    { label: 'Mission Control', href: '/executive/mission-control' },
    { label: 'Portfolio View', href: '/executive/projects' },
    { label: 'Org Intelligence', href: '/executive/organization' },
    { label: 'Forecast Center', href: '/executive/forecast' },
    { label: 'Resource Intelligence', href: '/executive/resources' },
    { label: 'Recommendations', href: '/executive/recommendations' },
    { label: 'Timeline', href: '/executive/timeline' },
    { label: 'Heatmap', href: '/executive/heatmap' },
    { label: 'Reports', href: '/executive/reports' },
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
