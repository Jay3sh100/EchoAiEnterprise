import React from 'react';
import { useAuth } from '../../../authentication/hooks/useAuth';
import DashboardRenderer from '../../../components/dashboard/DashboardRenderer';
import { DASHBOARD_REGISTRY } from '../../../config/dashboard.config';

export default function SuperAdminDashboardPage() {
  const { currentUser } = useAuth();

  const role = currentUser?.currentOrganization?.role || 'Super Admin';
  const layout = DASHBOARD_REGISTRY.find(l => l.role === 'Super Admin') || { role: 'Super Admin', widgets: [] };

  return (
    <div className="flex-1 flex overflow-hidden relative w-full h-full p-6">
      {/* MAIN DASHBOARD CONTENT */}
      <main className="flex-1 overflow-y-auto pr-6 flex flex-col gap-6 custom-scrollbar">
        <DashboardRenderer role={role} widgets={layout.widgets} layoutArea="main" />
      </main>

      {/* RIGHT SIDEBAR */}
      <aside className="w-80 flex flex-col hidden xl:flex overflow-y-auto custom-scrollbar gap-6">
        <DashboardRenderer role={role} widgets={layout.widgets} layoutArea="aside" />
      </aside>
    </div>
  );
}
