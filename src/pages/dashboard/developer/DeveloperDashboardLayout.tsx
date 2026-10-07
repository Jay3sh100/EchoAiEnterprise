import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../../../components/dashboard/Sidebar';
import DashboardHeader from '../../../components/dashboard/DashboardHeader';
import { useAppData } from '../../../hooks/useAppData';
import { useDashboardData, DashboardDataProvider } from '../../../context/DashboardDataContext';
import { useAuth } from '../../../authentication/hooks/useAuth';
import { Home, Activity, ListTodo, KanbanSquare, FileCode2, BookOpen, BrainCircuit } from 'lucide-react';
import Button from '../../../components/ui/Button';

function DeveloperDashboardContent() {
  const { org } = useAppData();
  const location = useLocation();
  const navigate = useNavigate();
  const { data, loading } = useDashboardData();

  if (loading || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg-primary)]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin" />
          <span className="text-xs font-semibold text-[var(--color-text-muted)]">Loading Developer Workspace...</span>
        </div>
      </div>
    );
  }

  const user = data.user || { name: 'Mike Dev', project: 'Payment Gateway Platform', sprint: 'Sprint 24', duration: '2 weeks remaining' };

  const tabs = [
    { id: '', label: 'Home', icon: <Home size={14} /> },
    { id: 'tasks', label: 'Tasks', icon: <ListTodo size={14} /> },
    { id: 'sprint', label: 'Sprint', icon: <KanbanSquare size={14} /> },
    { id: 'requirements', label: 'Requirements', icon: <FileCode2 size={14} /> },
    { id: 'technical', label: 'Technical Docs', icon: <BookOpen size={14} /> },
    { id: 'ai-assistant', label: 'AI Assistant', icon: <BrainCircuit size={14} /> },
    { id: 'activity', label: 'Activity', icon: <Activity size={14} /> }
  ];

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}
    >
      <Sidebar org={org} />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={org} />

        <div className="flex-1 flex flex-col overflow-hidden">
          
          {/* Developer Header & Tabs */}
          <div className="px-6 pt-6 pb-0 border-b bg-[var(--color-bg-card)] shrink-0" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
                  Welcome back, {user.name ? user.name.split(' ')[0] : 'Developer'} 💻
                </h1>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-2 py-0.5 rounded bg-[var(--color-bg-secondary)] border text-xs font-medium" style={{ borderColor: 'var(--color-border)' }}>
                    {user.project || 'Project'}
                  </span>
                  <span className="text-[var(--color-text-muted)] mx-1">•</span>
                  <span className="text-sm font-medium text-[var(--color-accent-teal)]">{user.sprint || 'Sprint 24'}</span>
                  <span className="text-[10px] text-[var(--color-text-muted)] font-medium uppercase tracking-wider ml-2 hidden sm:block">({user.duration || 'Active'})</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="ghost" size="sm" className="bg-[var(--color-bg-secondary)] border text-xs" style={{ borderColor: 'var(--color-border)' }}>
                  View Sprint
                </Button>
                <Button variant="primary" size="sm" className="bg-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/90 border-none text-xs" icon={<BrainCircuit size={14} />}>
                  Ask AI
                </Button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-6 overflow-x-auto scrollbar-hide">
              {tabs.map(tab => {
                const isActive = tab.id === '' 
                  ? location.pathname === '/developer' || location.pathname === '/dashboard/developer' 
                  : location.pathname.includes(`/developer/${tab.id}`) || location.pathname.includes(`/dashboard/developer/${tab.id}`);
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => navigate(tab.id ? `/developer/${tab.id}` : '/developer')}
                    className={`flex items-center gap-2 pb-3 px-1 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                      isActive 
                        ? 'border-[var(--color-accent-teal)] text-[var(--color-accent-teal)]' 
                        : 'border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border)]'
                    }`}
                  >
                    {tab.icon} {tab.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Sub-page Content */}
          <main className="flex-1 overflow-y-auto custom-scrollbar relative">
            <Outlet />
          </main>

        </div>
      </div>
    </div>
  );
}

export default function DeveloperDashboardLayout() {
  const { currentUser } = useAuth();
  const role = currentUser?.currentOrganization?.role || 'Developer';

  return (
    <DashboardDataProvider role={role}>
      <DeveloperDashboardContent />
    </DashboardDataProvider>
  );
}
