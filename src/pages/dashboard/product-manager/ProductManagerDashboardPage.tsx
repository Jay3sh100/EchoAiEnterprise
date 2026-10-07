import React from 'react';
import { useDashboardData, DashboardDataProvider } from '../../../context/DashboardDataContext';
import Sidebar from '../../../components/dashboard/Sidebar';
import DashboardHeader from '../../../components/dashboard/DashboardHeader';
import { useAppData } from '../../../hooks/useAppData';
import { Sparkles, Bell, CheckCircle2, Search, Plus, Map, Target } from 'lucide-react';
import Button from '../../../components/ui/Button';

import DashboardRenderer from '../../../components/dashboard/DashboardRenderer';
import { DASHBOARD_REGISTRY } from '../../../config/dashboard.config';
import { useAuth } from '../../../authentication/hooks/useAuth';

function ProductManagerDashboardContent() {
  const { currentUser } = useAuth();
  const { org } = useAppData();
  
  const role = currentUser?.currentOrganization?.role || 'Product Manager';
  const layout = DASHBOARD_REGISTRY.find(l => l.role === 'Product Manager') || { role: 'Product Manager', widgets: [] };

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
            
            {/* Quick Actions (Floating or inline) */}
            <div className="flex items-center gap-2 overflow-x-auto py-2 pt-3 shrink-0 scrollbar-hide">
              <Button variant="primary" size="sm" icon={<Plus size={14} />}>New Feature</Button>
              <Button variant="secondary" size="sm" icon={<Map size={14} />}>Update Roadmap</Button>
              <Button variant="ghost" size="sm" className="bg-[var(--color-bg-secondary)]" icon={<Target size={14} />}>Plan Sprint</Button>
              <div className="flex-1"></div>
              <div className="relative hidden sm:block w-64">
                <input 
                  type="text" 
                  placeholder="Search Products, Features (Ctrl+K)..." 
                  className="w-full h-8 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-[var(--radius-sm)] py-1.5 pl-8 pr-3 text-xs focus:outline-none focus:border-[var(--color-accent-teal)] transition-colors text-[var(--color-text-primary)]"
                />
                <Search size={14} className="absolute left-2.5 top-2 text-[var(--color-text-muted)]" />
              </div>
            </div>

            <DashboardRenderer role={role} widgets={layout.widgets} layoutArea="main" />
            
            <div className="h-10"></div> {/* Bottom padding */}
          </main>

          {/* RIGHT SIDEBAR */}
          <aside className="w-80 border-l flex flex-col hidden 2xl:flex bg-[var(--color-bg-card)] overflow-y-auto custom-scrollbar" style={{ borderColor: 'var(--color-border)' }}>
            <DashboardRenderer role={role} widgets={layout.widgets} layoutArea="aside" />
          </aside>
          
        </div>
      </div>
    </div>
  );
}

export default function ProductManagerDashboardPage() {
  const { currentUser } = useAuth();
  const role = currentUser?.currentOrganization?.role || 'Product Manager';

  return (
    <DashboardDataProvider role={role}>
      <ProductManagerDashboardContent />
    </DashboardDataProvider>
  );
}
