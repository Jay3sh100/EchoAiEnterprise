import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDashboardData, DashboardDataProvider } from '../../../context/DashboardDataContext';
import Sidebar from '../../../components/dashboard/Sidebar';
import DashboardHeader from '../../../components/dashboard/DashboardHeader';
import { useAppData } from '../../../hooks/useAppData';
import { BrainCircuit, CheckCircle2, ChevronRight, MessageSquare, Search, Plus, Mic } from 'lucide-react';
import Button from '../../../components/ui/Button';

import DashboardRenderer from '../../../components/dashboard/DashboardRenderer';
import { DASHBOARD_REGISTRY } from '../../../config/dashboard.config';
import { useAuth } from '../../../authentication/hooks/useAuth';

function BusinessAnalystDashboardContent() {
  const navigate = useNavigate();
  const { org } = useAppData();
  const { currentUser } = useAuth();
  const role = currentUser?.currentOrganization?.role || 'Business Analyst';
  const layout = DASHBOARD_REGISTRY.find(l => l.role === 'Business Analyst') || { role: 'Business Analyst', widgets: [] };

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}
    >
      {/* LEFT SIDEBAR (Reused from existing organization structure) */}
      <Sidebar org={org} />

      {/* CENTER & RIGHT LAYOUT */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* TOP HEADER */}
        <DashboardHeader org={org} />

        <div className="flex-1 flex overflow-hidden relative">
          
          {/* MAIN DASHBOARD CONTENT (Center Scrollable Area) */}
          <main className="flex-1 overflow-y-auto p-6 flex flex-col gap-8 custom-scrollbar">
            
            {/* Quick Actions (Floating or inline, placing them here as pills above the dashboard) */}
            <div className="flex items-center gap-2 overflow-x-auto py-2 pt-3 shrink-0 scrollbar-hide">
              <Button variant="primary" size="sm" className="bg-rose-600 hover:bg-rose-700 text-white border-none shrink-0" icon={<Mic size={14} />} onClick={() => navigate('/projects/prj_001/meetings/mtg_101/recording')}>Start Recording</Button>
              <Button variant="secondary" size="sm" icon={<Plus size={14} />}>Create Requirement</Button>
              <Button variant="ghost" size="sm" className="bg-[var(--color-bg-secondary)]">Generate BRD</Button>
              <Button variant="ghost" size="sm" className="bg-[var(--color-bg-secondary)]" onClick={() => navigate('/projects/prj_001/meetings/create')}>Create Meeting</Button>
              <div className="flex-1"></div>
              <div className="relative hidden sm:block w-64">
                <input 
                  type="text" 
                  placeholder="Global Search (Ctrl+K)..." 
                  className="w-full h-8 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-[var(--radius-sm)] py-1.5 pl-8 pr-3 text-xs focus:outline-none focus:border-[var(--color-accent-teal)] transition-colors text-[var(--color-text-primary)]"
                />
                <Search size={14} className="absolute left-2.5 top-2 text-[var(--color-text-muted)]" />
              </div>
            </div>

            {/* SECTIONS */}
            <DashboardRenderer role={role} widgets={layout.widgets} layoutArea="main" />
            
            <div className="h-10"></div> {/* Bottom padding */}
          </main>

          {/* RIGHT AI PANEL (Sticky Sidebar) */}
          <aside className="w-80 border-l flex flex-col hidden 2xl:flex bg-[var(--color-bg-card)] overflow-y-auto custom-scrollbar" style={{ borderColor: 'var(--color-border)' }}>
            <DashboardRenderer role={role} widgets={layout.widgets} layoutArea="aside" />
          </aside>
          
        </div>
      </div>
    </div>
  );
}

export default function BusinessAnalystDashboardPage() {
  const { currentUser } = useAuth();
  const role = currentUser?.currentOrganization?.role || 'Business Analyst';

  return (
    <DashboardDataProvider role={role}>
      <BusinessAnalystDashboardContent />
    </DashboardDataProvider>
  );
}
