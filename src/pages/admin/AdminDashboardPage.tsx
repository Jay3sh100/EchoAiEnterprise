import React from 'react';
import { MOCK_ADMIN_DATA } from './mockAdminData';

import AdminHeader from './components/AdminHeader';
import AdminKPICards from './components/AdminKPICards';
import AdminOrganizationsTable from './components/AdminOrganizationsTable';
import AdminRevenueCharts from './components/AdminRevenueCharts';
import AdminPlatformHealth from './components/AdminPlatformHealth';
import AdminAIPlatform from './components/AdminAIPlatform';
import AdminSubscriptions from './components/AdminSubscriptions';
import AdminCustomerSuccess from './components/AdminCustomerSuccess';
import AdminSupportTickets from './components/AdminSupportTickets';
import AdminFeatureFlags from './components/AdminFeatureFlags';
import AdminSecurityCenter from './components/AdminSecurityCenter';
import AdminRecentActivity from './components/AdminRecentActivity';

export default function AdminDashboardPage() {
  const data = MOCK_ADMIN_DATA;

  return (
    <div className="p-6 md:p-8 max-w-[1600px] mx-auto flex flex-col gap-8 animate-fadeIn pb-24">
      <AdminHeader data={data.header} />
      
      <AdminKPICards data={data.kpis} />
      
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2">
          <AdminOrganizationsTable data={data.organizations} />
        </div>
        <div>
          <AdminPlatformHealth data={data.platformHealth} />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <AdminRevenueCharts data={data.revenueData} />
        <AdminSubscriptions data={data.subscriptions} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <AdminAIPlatform data={data.aiPlatform} />
        <AdminSupportTickets data={data.supportTickets} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2">
          <AdminFeatureFlags data={data.featureFlags} />
        </div>
        <div>
          <AdminCustomerSuccess data={data.customerSuccess} />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <AdminSecurityCenter data={data.securityEvents} />
        <AdminRecentActivity data={data.recentActivities} />
      </div>
    </div>
  );
}
