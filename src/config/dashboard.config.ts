import { PermissionAction } from './permission.config';

export type WidgetSize = 'full' | 'half' | 'third' | 'quarter' | 'twothirds';

export interface DashboardWidget {
  id: string;
  componentName: string;
  requiredPermission: PermissionAction;
  size: WidgetSize;
  layoutArea: 'main' | 'aside'; // Whether it belongs in the main scrollable area or the sticky right sidebar
}

export interface DashboardLayout {
  role: string;
  widgets: DashboardWidget[];
}

export const DASHBOARD_REGISTRY: DashboardLayout[] = [
  {
    role: 'Super Admin',
    widgets: [
      { id: 'w-sa-welcome', componentName: 'SuperAdminWelcomeWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-sa-ai-platform', componentName: 'SuperAdminAIPlatformWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-sa-stats', componentName: 'SuperAdminPlatformStatsWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-sa-orgs', componentName: 'SuperAdminOrgsTableWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-sa-theme', componentName: 'SuperAdminThemeConfigWidget', requiredPermission: 'manage_organization', size: 'full', layoutArea: 'main' },
      { id: 'w-sa-health', componentName: 'SuperAdminSystemHealthWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'aside' },
    ]
  },
  {
    role: 'Organization Owner',
    widgets: [
      { id: 'w-org-welcome', componentName: 'OrgWelcomeSection', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-org-kpis', componentName: 'OrgKPICards', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-org-health', componentName: 'OrgHealthOverview', requiredPermission: 'manage_organization', size: 'full', layoutArea: 'main' },
      { id: 'w-org-projects', componentName: 'OrgProjectsTable', requiredPermission: 'view_all_projects', size: 'full', layoutArea: 'main' },
      { id: 'w-org-billing', componentName: 'OrgBillingOverview', requiredPermission: 'manage_organization', size: 'full', layoutArea: 'main' },
      
      { id: 'w-org-ai-settings', componentName: 'AiSettingsWidget', requiredPermission: 'manage_ai_platform', size: 'full', layoutArea: 'main' },

      { id: 'w-org-system', componentName: 'OrgSystemStatus', requiredPermission: 'manage_organization', size: 'full', layoutArea: 'aside' },
      { id: 'w-org-team', componentName: 'OrgTeamOverview', requiredPermission: 'manage_team', size: 'full', layoutArea: 'main' },
      { id: 'w-org-ai', componentName: 'OrgAIIntelligence', requiredPermission: 'manage_ai_platform', size: 'full', layoutArea: 'main' },
      { id: 'w-org-activity', componentName: 'OrgRecentActivity', requiredPermission: 'view_dashboard', size: 'half', layoutArea: 'main' },
      { id: 'w-org-events', componentName: 'OrgUpcomingEvents', requiredPermission: 'view_dashboard', size: 'half', layoutArea: 'main' },
      { id: 'w-org-docs', componentName: 'OrgRecentDocuments', requiredPermission: 'view_documents', size: 'full', layoutArea: 'main' },
      { id: 'w-org-analytics', componentName: 'OrgAnalytics', requiredPermission: 'view_reports', size: 'full', layoutArea: 'main' },
      { id: 'w-org-sub', componentName: 'OrgSubscriptionOverview', requiredPermission: 'manage_billing', size: 'twothirds', layoutArea: 'main' },
      { id: 'w-org-notif', componentName: 'OrgNotificationsCenter', requiredPermission: 'view_dashboard', size: 'third', layoutArea: 'main' },
      { id: 'w-org-quick', componentName: 'OrgQuickAccess', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-org-rec-proj', componentName: 'OrgRecentProjects', requiredPermission: 'view_all_projects', size: 'full', layoutArea: 'main' },
      { id: 'w-org-rec-team', componentName: 'OrgRecentTeamMembers', requiredPermission: 'manage_team', size: 'full', layoutArea: 'main' },
      
      { id: 'w-org-insights', componentName: 'OrgInsightsPanel', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'aside' },
    ]
  },
  {
    role: 'Client',
    widgets: [
      { id: 'w-client-welcome', componentName: 'ClientWelcomeWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-client-summary', componentName: 'ClientSummaryCardsWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      
      { id: 'w-client-projects', componentName: 'ClientProjectOverviewWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-client-approvals', componentName: 'ClientPendingApprovalsWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      
      { id: 'w-client-meetings', componentName: 'ClientUpcomingMeetingsWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'aside' },
      { id: 'w-client-docs', componentName: 'ClientSharedDocumentsWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'aside' },
      { id: 'w-client-activity', componentName: 'ClientActivityFeedWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'aside' },
    ]
  },
  {
    role: 'QA',
    widgets: [
      { id: 'w-qa-actions', componentName: 'QAQuickActionsWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-qa-summary', componentName: 'QASummaryCardsWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-qa-priorities', componentName: 'QAAITestPrioritiesWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-qa-quick', componentName: 'QAQuickWidgets', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },

      { id: 'w-qa-updates', componentName: 'QARecentUpdatesWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'aside' },
    ]
  },
  {
    role: 'Developer',
    widgets: [
      { id: 'w-dev-kpis', componentName: 'DevKPIsWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-dev-focus', componentName: 'DevTodayFocusWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-dev-sprint', componentName: 'DevSprintBoardWidget', requiredPermission: 'view_all_projects', size: 'full', layoutArea: 'main' },
      { id: 'w-dev-activity', componentName: 'DevActivityWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },

      { id: 'w-dev-ai-recs', componentName: 'DevAIRecommendationsWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'aside' },
    ]
  },
  {
    role: 'Executive',
    widgets: [
      { id: 'w-exec-kpis', componentName: 'ExecKPIsWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-exec-alerts', componentName: 'ExecAlertsWidget', requiredPermission: 'view_reports', size: 'twothirds', layoutArea: 'main' },
      { id: 'w-exec-decisions', componentName: 'ExecDecisionsAndMilestonesWidget', requiredPermission: 'view_reports', size: 'twothirds', layoutArea: 'main' },

      { id: 'w-exec-copilot', componentName: 'ExecCopilotWidget', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'aside' },
    ]
  },
  {
    role: 'Business Analyst',
    widgets: [
      { id: 'w-ba-welcome', componentName: 'BAWelcomeAndKPIs', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-ba-meetings', componentName: 'BAMeetings', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-ba-reqs', componentName: 'BARequirements', requiredPermission: 'view_documents', size: 'full', layoutArea: 'main' },
      { id: 'w-ba-docs', componentName: 'BADocumentsAndDecisions', requiredPermission: 'view_documents', size: 'full', layoutArea: 'main' },
      { id: 'w-ba-risks', componentName: 'BAActionItemsAndRisks', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-ba-ai', componentName: 'BAAIFeatures', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },

      { id: 'w-ba-right', componentName: 'BARightSidebar', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'aside' },
    ]
  },
  {
    role: 'Product Manager',
    widgets: [
      { id: 'w-prod-welcome', componentName: 'PMWelcomeAndOverview', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-prod-roadmap', componentName: 'PMRoadmapAndFeatures', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-prod-intel', componentName: 'PMIntelligence', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-prod-sprint', componentName: 'PMSprintAndRelease', requiredPermission: 'view_all_projects', size: 'full', layoutArea: 'main' },
      { id: 'w-prod-voice', componentName: 'PMCustomerVoice', requiredPermission: 'view_reports', size: 'full', layoutArea: 'main' },
      { id: 'w-prod-metrics', componentName: 'PMMetricsAndActivity', requiredPermission: 'view_reports', size: 'full', layoutArea: 'main' },

      { id: 'w-prod-assistant', componentName: 'PMAssistant', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'aside' },
      { id: 'w-prod-right', componentName: 'PMRightSidebarInfo', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'aside' },
    ]
  },
  {
    role: 'Project Manager',
    widgets: [
      { id: 'w-pm-health', componentName: 'PMHealthAndDelivery', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'main' },
      { id: 'w-pm-risks', componentName: 'PMInsightsAndRisks', requiredPermission: 'view_reports', size: 'full', layoutArea: 'main' },
      { id: 'w-pm-teams', componentName: 'PMTeamAndSprints', requiredPermission: 'manage_team', size: 'full', layoutArea: 'main' },
      { id: 'w-pm-activity', componentName: 'PMActivityAndReports', requiredPermission: 'view_reports', size: 'full', layoutArea: 'main' },
      { id: 'w-pm-aside', componentName: 'PMForecastAndCopilot', requiredPermission: 'view_dashboard', size: 'full', layoutArea: 'aside' },
    ]
  },
];
