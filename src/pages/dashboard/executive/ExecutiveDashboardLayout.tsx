import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../../../components/dashboard/Sidebar';
import DashboardHeader from '../../../components/dashboard/DashboardHeader';
import { useAppData } from '../../../hooks/useAppData';
import { useDashboardData, DashboardDataProvider } from '../../../context/DashboardDataContext';
import { useAuth } from '../../../authentication/hooks/useAuth';
import { LayoutDashboard, PieChart, TrendingUp, Lightbulb, FileText, BrainCircuit, Activity, RefreshCw, Download } from 'lucide-react';
import Button from '../../../components/ui/Button';

function ExecutiveDashboardContent() {
  const { org } = useAppData();
  const location = useLocation();
  const navigate = useNavigate();
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const { user, kpis } = data;

  const tabs = [
    { id: '', label: 'Mission Control', icon: <LayoutDashboard size={14} /> },
    { id: 'portfolio', label: 'Portfolio Overview', icon: <PieChart size={14} /> },
    { id: 'forecast', label: 'Forecast & Analytics', icon: <TrendingUp size={14} /> },
    { id: 'recommendations', label: 'AI Recommendations', icon: <Lightbulb size={14} /> },
    { id: 'reports', label: 'Executive Reports', icon: <FileText size={14} /> }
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
          
          {/* Executive Hero & Tabs */}
          <div className="px-6 pt-6 pb-0 border-b bg-[var(--color-bg-card)] shrink-0 relative overflow-hidden" style={{ borderColor: 'var(--color-border)' }}>
            <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-accent-violet)] opacity-5 rounded-full blur-3xl pointer-events-none"></div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 relative z-10">
              <div>
                <h1 className="text-2xl font-bold flex items-center gap-2 mb-1" style={{ color: 'var(--color-text-primary)' }}>
                  Good Morning, {user.name.split(' ')[0]}
                </h1>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-[var(--color-text-secondary)]">{user.role}</span>
                  <span className="text-[var(--color-text-muted)]">•</span>
                  <span className="px-2 py-0.5 rounded bg-[var(--color-bg-secondary)] border text-xs font-medium" style={{ borderColor: 'var(--color-border)' }}>
                    {user.company}
                  </span>
                  <span className="text-[var(--color-text-muted)]">•</span>
                  <span className="text-sm font-bold text-[var(--color-accent-teal)]">{user.quarter}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-6">
                
                {/* High Level KPIs in Header */}
                <div className="flex gap-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] flex items-center gap-1"><Activity size={12}/> Org Health</span>
                    <span className="text-xl font-bold text-[var(--color-text-primary)]">{kpis.orgHealth.current}%</span>
                  </div>
                  <div className="w-px h-8 bg-[var(--color-border)] self-center"></div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] flex items-center gap-1"><PieChart size={12}/> Delivery</span>
                    <span className="text-xl font-bold text-[var(--color-text-primary)]">{kpis.portfolioHealth.current}%</span>
                  </div>
                  <div className="w-px h-8 bg-[var(--color-border)] self-center"></div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-accent-violet)] flex items-center gap-1"><BrainCircuit size={12}/> AI Confidence</span>
                    <span className="text-xl font-bold text-[var(--color-accent-violet)]">{kpis.aiConfidence.current}%</span>
                  </div>
                </div>

                <div className="flex gap-2 items-center">
                  <Button variant="ghost" size="sm" className="bg-[var(--color-bg-secondary)] border text-xs" style={{ borderColor: 'var(--color-border)' }} icon={<RefreshCw size={14} />}>
                    Refresh
                  </Button>
                  <Button variant="primary" size="sm" className="bg-[var(--color-accent-teal)] hover:bg-[var(--color-accent-teal)]/90 border-none text-xs text-black" icon={<Download size={14} />}>
                    Export Brief
                  </Button>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-6 overflow-x-auto scrollbar-hide relative z-10">
              {tabs.map(tab => {
                const isActive = tab.id === '' 
                  ? location.pathname === '/dashboard/executive' || location.pathname === '/dashboard/executive/'
                  : location.pathname.includes(`/dashboard/executive/${tab.id}`);
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => navigate(tab.id ? `/dashboard/executive/${tab.id}` : '/dashboard/executive')}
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

export default function ExecutiveDashboardLayout() {
  const { currentUser } = useAuth();
  const role = currentUser?.currentOrganization?.role || 'Executive';

  return (
    <DashboardDataProvider role={role}>
      <ExecutiveDashboardContent />
    </DashboardDataProvider>
  );
}
