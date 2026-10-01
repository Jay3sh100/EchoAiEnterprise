import React from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { MOCK_ORG_OWNER_DATA } from './mockOrgOwnerData';

import DashboardRenderer from '../../components/dashboard/DashboardRenderer';
import { DASHBOARD_REGISTRY } from '../../config/dashboard.config';

export default function OrganizationDashboardPage() {
  const data = MOCK_ORG_OWNER_DATA;
  const mockOrg = { id: 'org_1', name: data.orgName, role: 'Organization Owner', plan: 'Enterprise' };
  const layout = DASHBOARD_REGISTRY.find(l => l.role === 'Organization Owner') || { role: 'Organization Owner', widgets: [] };

  const widgetProps = {
    'OrgWelcomeSection': { data },
    'OrgKPICards': { data: data.kpis },
    'OrgHealthOverview': { data: data.healthOverview },
    'OrgProjectsTable': { data: data.projectsTable },
    'OrgTeamOverview': { data: data.teamOverview },
    'OrgAIIntelligence': { data: data.aiIntelligence },
    'OrgRecentActivity': { data: data.recentActivity },
    'OrgUpcomingEvents': { data: data.upcomingEvents },
    'OrgRecentDocuments': { data: data.recentDocuments },
    'OrgAnalytics': { data: data.analytics },
    'OrgSubscriptionOverview': { data: data.subscription },
    'OrgNotificationsCenter': { data: data.notifications },
    'OrgQuickAccess': {}, // takes no props
    'OrgRecentProjects': { data: data.recentProjects },
    'OrgRecentTeamMembers': { data: data.recentMembers },
    'OrgInsightsPanel': { data: data.insightsPanel },
  };

  return (
    <div className="min-h-screen flex bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
      {/* Left Sidebar */}
      <Sidebar org={mockOrg as any} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={mockOrg as any} />

        <div className="flex-1 p-6 flex flex-col xl:flex-row gap-6 max-w-[1800px] w-full mx-auto animate-fadeIn">
          
          {/* Scrollable Main Dashboard */}
          <main className="flex-1 flex flex-col min-w-0 gap-8 pb-12">
            <DashboardRenderer role="Organization Owner" widgets={layout.widgets} layoutArea="main" widgetProps={widgetProps} />
          </main>

          {/* Sticky Right Insight Panel */}
          <aside className="w-full xl:w-80 shrink-0">
            <div className="sticky top-6">
              <DashboardRenderer role="Organization Owner" widgets={layout.widgets} layoutArea="aside" widgetProps={widgetProps} />
            </div>
          </aside>
          
        </div>
      </div>
    </div>
  );
}
