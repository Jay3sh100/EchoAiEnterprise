import React from 'react';
import DashboardRenderer from '../../../../components/dashboard/DashboardRenderer';
import { DASHBOARD_REGISTRY } from '../../../../config/dashboard.config';
import { useAuth } from '../../../../authentication/hooks/useAuth';

export default function DeveloperHome() {
  const { currentUser } = useAuth();
  const role = currentUser?.currentOrganization?.role || 'Developer';
  const layout = DASHBOARD_REGISTRY.find(l => l.role === 'Developer') || { role: 'Developer', widgets: [] };

  return (
    <div className="p-6 flex flex-col gap-8 animate-fadeIn max-w-[1400px] mx-auto w-full">
      <DashboardRenderer role={role} widgets={layout.widgets} layoutArea="main" />
      
      {/* Right Column Layout mapping could go here if we used a strict 2-col CSS grid.
          For now, 'main' handles the stacked content. If we wanted the 2-col look for widgets,
          we would map them using layoutArea="mainLeft" and layoutArea="aside".
          Since Developer is completely dynamic, we'll just stack them in 'main' and 'aside' as before. */}
          
      <div className="flex flex-col">
        <DashboardRenderer role={role} widgets={layout.widgets} layoutArea="aside" />
      </div>
    </div>
  );
}
