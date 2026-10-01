import React from 'react';
import { useDashboardData } from '../../../context/DashboardDataContext';
import Sidebar from '../../../components/dashboard/Sidebar';
import DashboardHeader from '../../../components/dashboard/DashboardHeader';
import { useAppData } from '../../../hooks/useAppData';
import { useAuth } from '../../../authentication/hooks/useAuth';

import { Share2, FileText, BrainCircuit, ChevronDown } from 'lucide-react';
import Button from '../../../components/ui/Button';

import DashboardRenderer from '../../../components/dashboard/DashboardRenderer';
import { DASHBOARD_REGISTRY } from '../../../config/dashboard.config';

export default function ProjectManagerDashboardPage() {
  const { org } = useAppData();
  const { currentUser } = useAuth();
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  user  } = data;
  const role = currentUser?.currentOrganization?.role || 'Project Manager';
  const layout = DASHBOARD_REGISTRY.find(l => l.role === 'Project Manager') || { role: 'Project Manager', widgets: [] };

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}
    >
      {/* LEFT SIDEBAR */}
      <Sidebar org={org} />

      {/* CENTER & RIGHT LAYOUT */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* TOP HEADER */}
        <DashboardHeader org={org} />

        <div className="flex-1 flex overflow-hidden relative">
          
          {/* MAIN DASHBOARD CONTENT (Center Scrollable Area) */}
          <main className="flex-1 overflow-y-auto p-6 flex flex-col gap-8 custom-scrollbar">
            
            {/* PAGE HEADER */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
                  Good Morning, {user.name.split(' ')[0]} 👋
                </h1>
                <div className="flex items-center gap-2 mt-2">
                  <Button variant="ghost" size="sm" className="bg-[var(--color-bg-secondary)] border text-xs" style={{ borderColor: 'var(--color-border)' }}>
                    {user.currentProject} <ChevronDown size={12} className="ml-1" />
                  </Button>
                  <span className="text-[var(--color-text-muted)] mx-1">•</span>
                  <span className="text-sm font-medium text-[var(--color-accent-teal)]">{user.currentSprint}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="ghost" size="sm" className="bg-[var(--color-bg-secondary)]" icon={<FileText size={14} />}>Create Report</Button>
                <Button variant="ghost" size="sm" className="bg-[var(--color-bg-secondary)]" icon={<Share2 size={14} />}>Share Status</Button>
                <Button variant="primary" size="sm" className="bg-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/90 border-none" icon={<BrainCircuit size={14} />}>Ask AI Copilot</Button>
              </div>
            </div>

            <DashboardRenderer role={role} widgets={layout.widgets} layoutArea="main" />
            
            <div className="h-10"></div> {/* Bottom padding */}
          </main>

          {/* RIGHT SIDEBAR (AI Delivery Forecast & Copilot) */}
          <aside className="w-80 border-l flex flex-col hidden 2xl:flex bg-[var(--color-bg-card)] overflow-y-auto custom-scrollbar" style={{ borderColor: 'var(--color-border)' }}>
            <DashboardRenderer role={role} widgets={layout.widgets} layoutArea="aside" />
          </aside>
          
        </div>
      </div>
    </div>
  );
}
