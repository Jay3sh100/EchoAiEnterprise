import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../../../components/dashboard/Sidebar';
import DashboardHeader from '../../../components/dashboard/DashboardHeader';
import { useAppData } from '../../../hooks/useAppData';
import { useDashboardData, DashboardDataProvider } from '../../../context/DashboardDataContext';
import { useAuth } from '../../../authentication/hooks/useAuth';
import { ShieldCheck, TestTube, Bug, ArrowUpCircle, CheckSquare, BarChart2, RefreshCw, Download, BrainCircuit, Activity, FileCheck2, BarChart3, AlertCircle } from 'lucide-react';
import Button from '../../../components/ui/Button';

function QADashboardContent() {
  const { org } = useAppData();
  const location = useLocation();
  const navigate = useNavigate();
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const { user } = data;

  const tabs = [
    { id: '', label: 'Dashboard', icon: <Activity size={14} /> },
    { id: 'testing', label: 'Testing Center', icon: <CheckSquare size={14} /> },
    { id: 'test-cases', label: 'Test Library', icon: <FileCheck2 size={14} /> },
    { id: 'bugs', label: 'Bug Center', icon: <Bug size={14} /> },
    { id: 'releases', label: 'Regression & Release', icon: <ShieldCheck size={14} /> },
    { id: 'uat', label: 'Coverage & UAT', icon: <AlertCircle size={14} /> },
    { id: 'reports', label: 'Reports & Insights', icon: <BarChart3 size={14} /> }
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
          
          {/* QA Header & Tabs */}
          <div className="px-6 pt-6 pb-0 border-b bg-[var(--color-bg-card)] shrink-0 relative overflow-hidden" style={{ borderColor: 'var(--color-border)' }}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-accent-teal)] opacity-5 rounded-full blur-3xl pointer-events-none"></div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 relative z-10">
              <div>
                <h1 className="text-2xl font-bold flex items-center gap-2" style={{ color: 'var(--color-text-primary)' }}>
                  Quality Command Center
                </h1>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-sm font-medium text-[var(--color-text-secondary)]">{user.name}</span>
                  <span className="text-[var(--color-text-muted)] mx-1">•</span>
                  <span className="px-2 py-0.5 rounded bg-[var(--color-bg-secondary)] border text-xs font-medium" style={{ borderColor: 'var(--color-border)' }}>
                    {user.project}
                  </span>
                  <span className="text-[var(--color-text-muted)] mx-1">•</span>
                  <span className="text-sm font-medium text-[var(--color-accent-teal)]">{user.sprint}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="ghost" size="sm" className="bg-[var(--color-bg-secondary)] border text-xs text-[var(--color-accent-violet)]" style={{ borderColor: 'var(--color-accent-violet)/30' }} icon={<BrainCircuit size={14} />}>
                  {user.aiStatus}
                </Button>
                <Button variant="primary" size="sm" className="bg-[var(--color-accent-teal)] hover:bg-[var(--color-accent-teal)]/90 border-none text-xs" icon={<Bug size={14} />}>
                  Log Bug
                </Button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-6 overflow-x-auto scrollbar-hide relative z-10">
              {tabs.map(tab => {
                const isActive = tab.id === '' 
                  ? location.pathname === '/dashboard/qa' || location.pathname === '/dashboard/qa/'
                  : location.pathname.includes(`/dashboard/qa/${tab.id}`);
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => navigate(tab.id ? `/dashboard/qa/${tab.id}` : '/dashboard/qa')}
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

export default function QADashboardLayout() {
  const { currentUser } = useAuth();
  const role = currentUser?.currentOrganization?.role || 'QA';

  return (
    <DashboardDataProvider role={role}>
      <QADashboardContent />
    </DashboardDataProvider>
  );
}
