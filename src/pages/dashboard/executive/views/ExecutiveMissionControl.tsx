import React from 'react';
import DashboardRenderer from '../../../../components/dashboard/DashboardRenderer';
import { DASHBOARD_REGISTRY } from '../../../../config/dashboard.config';
import { useAuth } from '../../../../authentication/hooks/useAuth';

export default function ExecutiveMissionControl() {
  const { currentUser } = useAuth();
  const role = currentUser?.currentOrganization?.role || 'Executive';
  const layout = DASHBOARD_REGISTRY.find(l => l.role === 'Executive') || { role: 'Executive', widgets: [] };

  return (
    <div className="p-6 flex flex-col gap-8 animate-fadeIn max-w-[1400px] mx-auto w-full">
      <DashboardRenderer role={role} widgets={layout.widgets} layoutArea="main" />
          
      <div className="flex flex-col">
        <DashboardRenderer role={role} widgets={layout.widgets} layoutArea="aside" />
      </div>
    </div>
  );
}
