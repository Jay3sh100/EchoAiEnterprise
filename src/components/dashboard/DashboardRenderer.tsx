import React from 'react';
import { PermissionEngine } from '../../services/auth/PermissionEngine';
import { DashboardWidget } from '../../config/dashboard.config';
import { cn } from '../../utils/helpers';
import { DashboardDataProvider } from '../../context/DashboardDataContext';

// PM Widgets
import PMHealthAndDelivery from '../../pages/dashboard/project-manager/components/PMHealthAndDelivery';
import PMInsightsAndRisks from '../../pages/dashboard/project-manager/components/PMInsightsAndRisks';
import PMTeamAndSprints from '../../pages/dashboard/project-manager/components/PMTeamAndSprints';
import PMActivityAndReports from '../../pages/dashboard/project-manager/components/PMActivityAndReports';
import PMForecastAndCopilot from '../../pages/dashboard/project-manager/components/PMForecastAndCopilot';

// SUPER ADMIN
import SuperAdminWelcomeWidget from '../../pages/dashboard/super-admin/components/SuperAdminWelcomeWidget';
import SuperAdminAIPlatformWidget from '../../pages/dashboard/super-admin/components/SuperAdminAIPlatformWidget';
import SuperAdminPlatformStatsWidget from '../../pages/dashboard/super-admin/components/SuperAdminPlatformStatsWidget';
import SuperAdminOrgsTableWidget from '../../pages/dashboard/super-admin/components/SuperAdminOrgsTableWidget';
import SuperAdminSystemHealthWidget from '../../pages/dashboard/super-admin/components/SuperAdminSystemHealthWidget';
import SuperAdminThemeConfigWidget from '../../pages/dashboard/super-admin/components/SuperAdminThemeConfigWidget';

// Product Manager Widgets
import PMWelcomeAndOverview from '../../pages/dashboard/product-manager/components/PMWelcomeAndOverview';
import PMRoadmapAndFeatures from '../../pages/dashboard/product-manager/components/PMRoadmapAndFeatures';
import PMSprintAndRelease from '../../pages/dashboard/product-manager/components/PMSprintAndRelease';
import PMIntelligence from '../../pages/dashboard/product-manager/components/PMIntelligence';
import PMCustomerVoice from '../../pages/dashboard/product-manager/components/PMCustomerVoice';
import PMMetricsAndActivity from '../../pages/dashboard/product-manager/components/PMMetricsAndActivity';
import PMAssistant from '../../pages/dashboard/product-manager/components/PMAssistant';
import PMRightSidebarInfo from '../../pages/dashboard/product-manager/components/PMRightSidebarInfo';

// Business Analyst Widgets
import BAWelcomeAndKPIs from '../../pages/dashboard/business-analyst/components/BAWelcomeAndKPIs';
import BAMeetings from '../../pages/dashboard/business-analyst/components/BAMeetings';
import BARequirements from '../../pages/dashboard/business-analyst/components/BARequirements';
import BADocumentsAndDecisions from '../../pages/dashboard/business-analyst/components/BADocumentsAndDecisions';
import BAActionItemsAndRisks from '../../pages/dashboard/business-analyst/components/BAActionItemsAndRisks';
import BAAIFeatures from '../../pages/dashboard/business-analyst/components/BAAIFeatures';
import BARightSidebar from '../../pages/dashboard/business-analyst/components/BARightSidebar';

// Executive Widgets
import ExecKPIsWidget from '../../pages/dashboard/executive/components/ExecKPIsWidget';
import ExecAlertsWidget from '../../pages/dashboard/executive/components/ExecAlertsWidget';
import ExecDecisionsAndMilestonesWidget from '../../pages/dashboard/executive/components/ExecDecisionsAndMilestonesWidget';
import ExecCopilotWidget from '../../pages/dashboard/executive/components/ExecCopilotWidget';

// Developer Widgets
import DevKPIsWidget from '../../pages/dashboard/developer/components/DevKPIsWidget';
import DevTodayFocusWidget from '../../pages/dashboard/developer/components/DevTodayFocusWidget';
import DevSprintBoardWidget from '../../pages/dashboard/developer/components/DevSprintBoardWidget';
import DevActivityWidget from '../../pages/dashboard/developer/components/DevActivityWidget';
import DevAIRecommendationsWidget from '../../pages/dashboard/developer/components/DevAIRecommendationsWidget';

// QA Widgets
import QAQuickActionsWidget from '../../pages/dashboard/qa/components/QAQuickActionsWidget';
import QASummaryCardsWidget from '../../pages/dashboard/qa/components/QASummaryCardsWidget';
import QAAITestPrioritiesWidget from '../../pages/dashboard/qa/components/QAAITestPrioritiesWidget';
import QAQuickWidgets from '../../pages/dashboard/qa/components/QAQuickWidgets';
import QARecentUpdatesWidget from '../../pages/dashboard/qa/components/QARecentUpdatesWidget';

// Client Widgets
import ClientWelcomeWidget from '../../pages/dashboard/client/components/ClientWelcomeWidget';
import ClientSummaryCardsWidget from '../../pages/dashboard/client/components/ClientSummaryCardsWidget';
import ClientProjectOverviewWidget from '../../pages/dashboard/client/components/ClientProjectOverviewWidget';
import ClientPendingApprovalsWidget from '../../pages/dashboard/client/components/ClientPendingApprovalsWidget';
import ClientUpcomingMeetingsWidget from '../../pages/dashboard/client/components/ClientUpcomingMeetingsWidget';
import ClientSharedDocumentsWidget from '../../pages/dashboard/client/components/ClientSharedDocumentsWidget';
import ClientActivityFeedWidget from '../../pages/dashboard/client/components/ClientActivityFeedWidget';

// Org Widgets



















import AiSettingsWidget from '../../pages/organization/components/dashboard/AiSettingsWidget';

const DummyWidget = () => <div>Coming Soon</div>;

const WIDGET_REGISTRY: Record<string, React.FC<any>> = {
  // PM
  'PMHealthAndDelivery': PMHealthAndDelivery,
  'PMInsightsAndRisks': PMInsightsAndRisks,
  'PMTeamAndSprints': PMTeamAndSprints,
  'PMActivityAndReports': PMActivityAndReports,
  'PMForecastAndCopilot': PMForecastAndCopilot,
  // SUPER ADMIN
  'SuperAdminWelcomeWidget': SuperAdminWelcomeWidget,
  'SuperAdminAIPlatformWidget': SuperAdminAIPlatformWidget,
  'SuperAdminPlatformStatsWidget': SuperAdminPlatformStatsWidget,
  'SuperAdminOrgsTableWidget': SuperAdminOrgsTableWidget,
  'SuperAdminSystemHealthWidget': SuperAdminSystemHealthWidget,
  'SuperAdminThemeConfigWidget': SuperAdminThemeConfigWidget,
  // Product Manager
  'PMWelcomeAndOverview': PMWelcomeAndOverview,
  'PMRoadmapAndFeatures': PMRoadmapAndFeatures,
  'PMSprintAndRelease': PMSprintAndRelease,
  'PMIntelligence': PMIntelligence,
  'PMCustomerVoice': PMCustomerVoice,
  'PMMetricsAndActivity': PMMetricsAndActivity,
  'PMAssistant': PMAssistant,
  'PMRightSidebarInfo': PMRightSidebarInfo,
  // Business Analyst
  'BAWelcomeAndKPIs': BAWelcomeAndKPIs,
  'BAMeetings': BAMeetings,
  'BARequirements': BARequirements,
  'BADocumentsAndDecisions': BADocumentsAndDecisions,
  'BAActionItemsAndRisks': BAActionItemsAndRisks,
  'BAAIFeatures': BAAIFeatures,
  'BARightSidebar': BARightSidebar,
  // Executive
  'ExecKPIsWidget': ExecKPIsWidget,
  'ExecAlertsWidget': ExecAlertsWidget,
  'ExecDecisionsAndMilestonesWidget': ExecDecisionsAndMilestonesWidget,
  'ExecCopilotWidget': ExecCopilotWidget,
  // Developer
  'DevKPIsWidget': DevKPIsWidget,
  'DevTodayFocusWidget': DevTodayFocusWidget,
  'DevSprintBoardWidget': DevSprintBoardWidget,
  'DevActivityWidget': DevActivityWidget,
  'DevAIRecommendationsWidget': DevAIRecommendationsWidget,
  // QA
  'QAQuickActionsWidget': QAQuickActionsWidget,
  'QASummaryCardsWidget': QASummaryCardsWidget,
  'QAAITestPrioritiesWidget': QAAITestPrioritiesWidget,
  'QAQuickWidgets': QAQuickWidgets,
  'QARecentUpdatesWidget': QARecentUpdatesWidget,
  // Client
  'ClientWelcomeWidget': ClientWelcomeWidget,
  'ClientSummaryCardsWidget': ClientSummaryCardsWidget,
  'ClientProjectOverviewWidget': ClientProjectOverviewWidget,
  'ClientPendingApprovalsWidget': ClientPendingApprovalsWidget,
  'ClientUpcomingMeetingsWidget': ClientUpcomingMeetingsWidget,
  'ClientSharedDocumentsWidget': ClientSharedDocumentsWidget,
  'ClientActivityFeedWidget': ClientActivityFeedWidget,
  // Org
  'OrgWelcomeSection': DummyWidget,
  'OrgKPICards': DummyWidget,
  'OrgHealthOverview': DummyWidget,
  'OrgProjectsTable': DummyWidget,
  'OrgTeamOverview': DummyWidget,
  'OrgAIIntelligence': DummyWidget,
  'OrgRecentActivity': DummyWidget,
  'OrgUpcomingEvents': DummyWidget,
  'OrgRecentDocuments': DummyWidget,
  'OrgAnalytics': DummyWidget,
  'OrgSubscriptionOverview': DummyWidget,
  'OrgNotificationsCenter': DummyWidget,
  'OrgQuickAccess': DummyWidget,
  'OrgRecentProjects': DummyWidget,
  'OrgRecentTeamMembers': DummyWidget,
  'OrgInsightsPanel': DummyWidget,
};

interface DashboardRendererProps {
  role: string;
  widgets: DashboardWidget[];
  layoutArea: 'main' | 'aside' | 'full';
  widgetProps?: Record<string, any>;
}

export default function DashboardRenderer({ role, widgets, layoutArea, widgetProps = {} }: DashboardRendererProps) {
  // Filter widgets by layout area and user permissions
  const authorizedWidgets = widgets.filter(
    widget => widget.layoutArea === layoutArea && PermissionEngine.hasPermission(role, widget.requiredPermission)
  );

  if (authorizedWidgets.length === 0) {
    return null;
  }

  return (
    <DashboardDataProvider role={role}>
      <div className="flex flex-wrap w-full gap-y-8 gap-x-6">
        {authorizedWidgets.map(widget => {
          const WidgetComponent = WIDGET_REGISTRY[widget.componentName];

          if (!WidgetComponent) {
            console.warn(`[DashboardRenderer] Widget ${widget.componentName} not found in registry.`);
            return null;
          }

          return (
            <div key={widget.id} className={cn(
              'w-full',
              widget.size === 'half' && 'xl:w-[calc(50%-12px)]',
              widget.size === 'third' && 'xl:w-[calc(33.333%-16px)]',
              widget.size === 'quarter' && 'xl:w-[calc(25%-18px)]',
              widget.size === 'twothirds' && 'xl:w-[calc(66.666%-16px)]'
            )}>
              <WidgetComponent {...(widgetProps[widget.componentName] || {})} />
            </div>
          );
        })}
      </div>
    </DashboardDataProvider>
  );
}
