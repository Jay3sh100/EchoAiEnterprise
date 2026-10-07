import { Routes, Route, Navigate, Outlet, useNavigate } from 'react-router-dom'
import OrganizationCreatePage from './pages/organization/OrganizationCreatePage'
import OrganizationDashboardPage from './pages/organization/OrganizationDashboardPage'
import BusinessAnalystDashboardPage from './pages/dashboard/business-analyst/BusinessAnalystDashboardPage'
import ProductManagerDashboardPage from './pages/dashboard/product-manager/ProductManagerDashboardPage'
import ProjectManagerDashboardPage from './pages/dashboard/project-manager/ProjectManagerDashboardPage'
import DeveloperDashboardLayout from './pages/dashboard/developer/DeveloperDashboardLayout'
import DeveloperHome from './pages/dashboard/developer/views/DeveloperHome'
import DeveloperTasks from './pages/dashboard/developer/views/DeveloperTasks'
import DeveloperSprint from './pages/dashboard/developer/views/DeveloperSprint'
import DeveloperRequirements from './pages/dashboard/developer/views/DeveloperRequirements'
import DeveloperTechnical from './pages/dashboard/developer/views/DeveloperTechnical'
import DeveloperAIAssistant from './pages/dashboard/developer/views/DeveloperAIAssistant'
import DeveloperActivity from './pages/dashboard/developer/views/DeveloperActivity'
import QADashboardLayout from './pages/dashboard/qa/QADashboardLayout'
import QAHome from './pages/dashboard/qa/views/QAHome'
import QATestingCenter from './pages/dashboard/qa/views/QATestingCenter'
import QAAITestGenerator from './pages/dashboard/qa/views/QAAITestGenerator'
import QABugCenter from './pages/dashboard/qa/views/QABugCenter'
import QAReleaseAndRegression from './pages/dashboard/qa/views/QAReleaseAndRegression'
import QACoverageAndUAT from './pages/dashboard/qa/views/QACoverageAndUAT'
import QAReportsAndInsights from './pages/dashboard/qa/views/QAReportsAndInsights'
import ExecutiveDashboardLayout from './pages/dashboard/executive/ExecutiveDashboardLayout';
import ExecutiveMissionControl from './pages/dashboard/executive/views/ExecutiveMissionControl';
import ExecutivePortfolio from './pages/dashboard/executive/views/ExecutivePortfolio';
import ExecutiveForecast from './pages/dashboard/executive/views/ExecutiveForecast';
import ExecutiveRecommendations from './pages/dashboard/executive/views/ExecutiveRecommendations';
import ExecutiveReports from './pages/dashboard/executive/views/ExecutiveReports';

import ClientDashboardLayout from './pages/dashboard/client/ClientDashboardLayout';
import ClientHome from './pages/dashboard/client/views/ClientHome';
import ClientProjects from './pages/dashboard/client/views/ClientProjects';
import ClientMeetings from './pages/dashboard/client/views/ClientMeetings';
import ClientDocuments from './pages/dashboard/client/views/ClientDocuments';
import ClientApprovals from './pages/dashboard/client/views/ClientApprovals';
import ClientDeliverables from './pages/dashboard/client/views/ClientDeliverables';
import ClientTimeline from './pages/dashboard/client/views/ClientTimeline';
import ClientSupport from './pages/dashboard/client/views/ClientSupport';
import ClientNotifications from './pages/dashboard/client/views/ClientNotifications';
import ClientProfile from './pages/dashboard/client/views/ClientProfile';

import AdminLayout from './pages/admin/AdminLayout';
import SuperAdminDashboardPage from './pages/dashboard/super-admin/SuperAdminDashboardPage';
import SuperAdminAIPlatformPage from './pages/admin/SuperAdminAIPlatformPage';

import LandingPage from './pages/public/LandingPage';
import EnterpriseLoginPage from './pages/public/EnterpriseLoginPage';

import OrganizationProjectsPage from './pages/organization/projects/OrganizationProjectsPage';
import OrganizationProjectCreatePage from './pages/organization/projects/OrganizationProjectCreatePage';
import OrganizationProjectDetailsPage from './pages/organization/projects/OrganizationProjectDetailsPage';
import OrganizationTeamPage from './pages/organization/team/OrganizationTeamPage';
import OrganizationTeamInvitePage from './pages/organization/team/OrganizationTeamInvitePage';
import OrganizationWorkspacesPage from './pages/organization/OrganizationWorkspacesPage';
import OrganizationReportsPage from './pages/organization/OrganizationReportsPage';
import OrganizationAIPage from './pages/organization/OrganizationAIPage';
import OrganizationIntegrationsPage from './pages/organization/OrganizationIntegrationsPage';
import OrganizationBillingPage from './pages/organization/OrganizationBillingPage';

import OrganizationSettingsPage from './pages/organization/OrganizationSettingsPage'
import OrganizationMembersPage from './pages/organization/OrganizationMembersPage'
import OrganizationRolesPage from './pages/organization/OrganizationRolesPage'
import WorkspacesPage from './pages/organization/WorkspacesPage'
import ProjectsListPage from './pages/project/ProjectsListPage'
import ProjectCreatePage from './pages/project/ProjectCreatePage'
import ProjectOverviewPage from './pages/project/ProjectOverviewPage'
import ProjectSettingsPage from './pages/project/ProjectSettingsPage'
import MeetingsListPage from './pages/meeting/MeetingsListPage'
import MeetingCreatePage from './pages/meeting/MeetingCreatePage'
import MeetingDetailsPage from './pages/meeting/MeetingDetailsPage'
import MeetingTranscriptPage from './pages/meeting/MeetingTranscriptPage'
import MeetingRecordingPage from './pages/meeting/MeetingRecordingPage'
import DocumentsListPage from './pages/document/DocumentsListPage'
import DocumentEditorPage from './pages/document/DocumentEditorPage'
import DocumentViewerPage from './pages/document/DocumentViewerPage'
import DocumentTemplatesPage from './pages/document/DocumentTemplatesPage'
import RequirementsDashboardPage from './pages/requirement/RequirementsDashboardPage'
import RequirementCreatePage from './pages/requirement/RequirementCreatePage'
import RequirementDetailsPage from './pages/requirement/RequirementDetailsPage'
import RequirementHistoryPage from './pages/requirement/RequirementHistoryPage'
import RequirementTraceabilityPage from './pages/requirement/RequirementTraceabilityPage'
import RequirementChangeRequestsPage from './pages/requirement/RequirementChangeRequestsPage'
import DecisionsDashboardPage from './pages/decision/DecisionsDashboardPage'
import DecisionCreatePage from './pages/decision/DecisionCreatePage'
import DecisionDetailsPage from './pages/decision/DecisionDetailsPage'
import DecisionHistoryPage from './pages/decision/DecisionHistoryPage'
import DecisionImpactPage from './pages/decision/DecisionImpactPage'
import RisksDashboardPage from './pages/risk/RisksDashboardPage'
import RiskDetailsPage from './pages/risk/RiskDetailsPage'
import RiskHistoryPage from './pages/risk/RiskHistoryPage'
import RiskRegisterPage from './pages/risk/RiskRegisterPage'
import RiskHeatmapPage from './pages/risk/RiskHeatmapPage'
import RiskPredictionsPage from './pages/risk/RiskPredictionsPage'
import ProjectHealthPage from './pages/health/ProjectHealthPage'
import HealthHistoryPage from './pages/health/HealthHistoryPage'
import HealthPredictionsPage from './pages/health/HealthPredictionsPage'
import HealthRecommendationsPage from './pages/health/HealthRecommendationsPage'


// --- Onboarding Imports ---
import { OnboardingProvider } from './organization/context/OnboardingContext'
import OnboardingGuard from './organization/components/OnboardingGuard'
import OnboardingLayout from './organization/pages/onboarding/OnboardingLayout'
import OnboardingWelcomePage from './organization/pages/onboarding/OnboardingWelcomePage'
import OnboardingCompanyPage from './organization/pages/onboarding/OnboardingCompanyPage'
import OnboardingWorkspacePage from './organization/pages/onboarding/OnboardingWorkspacePage'
import OnboardingPreferencesPage from './organization/pages/onboarding/OnboardingPreferencesPage'
import OnboardingReviewPage from './organization/pages/onboarding/OnboardingReviewPage'
import OnboardingCompletePage from './organization/pages/onboarding/OnboardingCompletePage'

import ProjectIntelligenceDashboardPage from './pages/intelligence/ProjectIntelligenceDashboardPage'
import KnowledgeTimelinePage from './pages/intelligence/KnowledgeTimelinePage'
import KnowledgeGraphPage from './pages/intelligence/KnowledgeGraphPage'
import AIReasoningExplorerPage from './pages/intelligence/AIReasoningExplorerPage'
import AIPredictionsPage from './pages/intelligence/AIPredictionsPage'
import KnowledgeCoveragePage from './pages/intelligence/KnowledgeCoveragePage'
import IntelligenceSearchPage from './pages/intelligence/IntelligenceSearchPage'
import RelationshipExplorerPage from './pages/intelligence/RelationshipExplorerPage'
import IntelligenceReportsPage from './pages/intelligence/IntelligenceReportsPage'
import AILearningCenterPage from './pages/intelligence/AILearningCenterPage'

import ExecutiveOverviewPage from './pages/executive/ExecutiveOverviewPage'
import PortfolioViewPage from './pages/executive/PortfolioViewPage'
import OrganizationIntelligencePage from './pages/executive/OrganizationIntelligencePage'
import ForecastCenterPage from './pages/executive/ForecastCenterPage'
import ResourceIntelligencePage from './pages/executive/ResourceIntelligencePage'
import ExecutiveRecommendationsPage from './pages/executive/ExecutiveRecommendationsPage'
import PortfolioTimelinePage from './pages/executive/PortfolioTimelinePage'
import ExecutiveReportsPage from './pages/executive/ExecutiveReportsPage'
import OrganizationHeatmapPage from './pages/executive/OrganizationHeatmapPage'
import MissionControlPage from './pages/executive/MissionControlPage'

import CopilotWorkspacePage from './pages/copilot/CopilotWorkspacePage'
import KnowledgeExplorerPage from './pages/copilot/KnowledgeExplorerPage'
import ProjectInvestigationPage from './pages/copilot/ProjectInvestigationPage'
import ProjectPlannerPage from './pages/copilot/ProjectPlannerPage'
import ConversationHistoryPage from './pages/copilot/ConversationHistoryPage'
import SavedPromptsPage from './pages/copilot/SavedPromptsPage'
import AIExplainabilityPage from './pages/copilot/AIExplainabilityPage'
import CopilotMemoryPage from './pages/copilot/CopilotMemoryPage'
import CollaborationPage from './pages/copilot/CollaborationPage'
import CommandPalettePage from './pages/copilot/CommandPalettePage'

import AgentHubPage from './pages/agents/AgentHubPage'
import AgentDetailsPage from './pages/agents/AgentDetailsPage'
import AgentCollaborationPage from './pages/agents/AgentCollaborationPage'
import AutomationCenterPage from './pages/agents/AutomationCenterPage'
import AgentActivityTimelinePage from './pages/agents/AgentActivityTimelinePage'
import AgentMarketplacePage from './pages/agents/AgentMarketplacePage'
import AgentSettingsPage from './pages/agents/AgentSettingsPage'

import AutomationDashboardPage from './pages/automation/AutomationDashboardPage'
import VisualWorkflowBuilderPage from './pages/automation/VisualWorkflowBuilderPage'
import TriggerLibraryPage from './pages/automation/TriggerLibraryPage'
import WorkflowTemplatesPage from './pages/automation/WorkflowTemplatesPage'
import ExecutionMonitorPage from './pages/automation/ExecutionMonitorPage'
import ApprovalWorkflowsPage from './pages/automation/ApprovalWorkflowsPage'
import NotificationCenterPage from './pages/automation/NotificationCenterPage'
import WorkflowAnalyticsPage from './pages/automation/WorkflowAnalyticsPage'
import WorkflowMarketplacePage from './pages/automation/WorkflowMarketplacePage'
import WorkflowSettingsPage from './pages/automation/WorkflowSettingsPage'

import IntegrationDashboardPage from './pages/integration/IntegrationDashboardPage'
import IntegrationDetailsPage from './pages/integration/IntegrationDetailsPage'
import SynchronizationCenterPage from './pages/integration/SynchronizationCenterPage'
import DataMappingStudioPage from './pages/integration/DataMappingStudioPage'
import WebhookCenterPage from './pages/integration/WebhookCenterPage'
import IntegrationLogsPage from './pages/integration/IntegrationLogsPage'
import IntegrationMarketplacePage from './pages/integration/IntegrationMarketplacePage'
import ApiManagementPage from './pages/integration/ApiManagementPage'
import HealthMonitorPage from './pages/integration/HealthMonitorPage'
import DeveloperCenterPage from './pages/integration/DeveloperCenterPage'

import OrganizationAIPlatformPage from './pages/settings/ai-platform/OrganizationAIPlatformPage'

import { SidebarProvider } from './contexts/SidebarContext'
import { HelpProvider } from './contexts/HelpContext'
import HelpDrawer from './components/help/HelpDrawer'
import HelpSearchModal from './components/help/HelpSearchModal'

import { AuthProvider } from './authentication/context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import { useAuth } from './authentication/hooks/useAuth'
import ProtectedRoute from './authentication/components/ProtectedRoute'
import RoleGuard from './components/common/RoleGuard'
import LoginPage from './authentication/pages/LoginPage'
import ForgotPasswordPage from './authentication/pages/ForgotPasswordPage'
import InvitationPage from './authentication/pages/InvitationPage'
import SelectOrganizationPage from './authentication/pages/SelectOrganizationPage'

// Placeholder pages — will be replaced as modules are built
function ComingSoon({ name }: { name: string }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative" style={{ background: 'var(--color-bg-primary)' }}>
      {/* Logout button in top right for testing */}
      <div className="absolute top-6 right-6">
        <button
          onClick={() => {
            logout();
            navigate('/login');
          }}
          className="text-xs font-bold text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
        >
          Sign Out
        </button>
      </div>

      <div className="text-center space-y-3">
        <div className="text-4xl font-bold" style={{ color: 'var(--color-accent-teal)' }}>
          EchoAI Enterprise
        </div>
        <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
          {name} — Coming Soon
        </p>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <HelpProvider>
        <SidebarProvider>
          <Routes>
            {/* Public Landing & Login */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/enterprise/login" element={<EnterpriseLoginPage />} />
            
            {/* Old Authentication Routes (Fallback) */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/invitation" element={<InvitationPage />} />
            
            {/* Protected Routes Wrapper */}
            <Route element={<ProtectedRoute><Outlet /></ProtectedRoute>}>
              
              <Route path="/select-organization" element={<SelectOrganizationPage />} />
              <Route path="/projects" element={<ProjectsListPage />} />
              <Route path="/organization/create" element={<OrganizationCreatePage />} />
        <Route path="/organization/dashboard" element={<OrganizationDashboardPage />} />

        {/* Organization Owner Workspace */}
        <Route path="/organization/projects" element={<OrganizationProjectsPage />} />
        <Route path="/organization/projects/create" element={<OrganizationProjectCreatePage />} />
        <Route path="/organization/projects/:projectId" element={<OrganizationProjectDetailsPage />} />
        <Route path="/organization/team" element={<OrganizationTeamPage />} />
        <Route path="/organization/team/invite" element={<OrganizationTeamInvitePage />} />
        <Route path="/organization/workspaces" element={<OrganizationWorkspacesPage />} />
        <Route path="/organization/reports" element={<OrganizationReportsPage />} />
        <Route path="/organization/ai" element={<OrganizationAIPage />} />
        <Route path="/organization/integrations" element={<OrganizationIntegrationsPage />} />
        <Route path="/organization/billing" element={<OrganizationBillingPage />} />

        <Route path="/organization/settings" element={<OrganizationSettingsPage />} />
        <Route path="/settings" element={<OrganizationSettingsPage />} />
        <Route path="/organization/members" element={<OrganizationMembersPage />} />
        <Route path="/teams" element={<OrganizationMembersPage />} />
        <Route path="/organization/roles" element={<OrganizationRolesPage />} />
        <Route path="/workspaces" element={<WorkspacesPage />} />
        
        {/* Executive Command Center */}
        <Route path="/executive" element={<ExecutiveOverviewPage />} />
        <Route path="/executive/projects" element={<PortfolioViewPage />} />
        <Route path="/executive/organization" element={<OrganizationIntelligencePage />} />
        <Route path="/executive/forecast" element={<ForecastCenterPage />} />
        <Route path="/executive/resources" element={<ResourceIntelligencePage />} />
        <Route path="/executive/recommendations" element={<ExecutiveRecommendationsPage />} />
        <Route path="/executive/timeline" element={<PortfolioTimelinePage />} />
        <Route path="/executive/reports" element={<ExecutiveReportsPage />} />
        <Route path="/executive/heatmap" element={<OrganizationHeatmapPage />} />
        <Route path="/executive/mission-control" element={<MissionControlPage />} />

        <Route path="/projects/create" element={<ProjectCreatePage />} />
        <Route path="/projects/:projectId" element={<ProjectOverviewPage />} />
        <Route path="/projects/:projectId/settings" element={<ProjectSettingsPage />} />
        <Route path="/projects/:projectId/meetings" element={<MeetingsListPage />} />
        <Route path="/projects/:projectId/meetings/create" element={<MeetingCreatePage />} />
        <Route path="/projects/:projectId/meetings/:meetingId" element={<MeetingDetailsPage />} />
        <Route path="/projects/:projectId/meetings/:meetingId/transcript" element={<MeetingTranscriptPage />} />
        <Route path="/projects/:projectId/meetings/:meetingId/recording" element={<MeetingRecordingPage />} />
        <Route path="/projects/:projectId/documents" element={<DocumentsListPage />} />
        <Route path="/projects/:projectId/documents/new" element={<DocumentEditorPage />} />
        <Route path="/projects/:projectId/documents/:documentId" element={<DocumentViewerPage />} />
        <Route path="/projects/:projectId/documents/:documentId/edit" element={<DocumentEditorPage />} />
        <Route path="/projects/:projectId/documents/templates" element={<DocumentTemplatesPage />} />
        <Route path="/projects/:projectId/requirements" element={<RequirementsDashboardPage />} />
        <Route path="/projects/:projectId/requirements/new" element={<RequirementCreatePage />} />
        <Route path="/projects/:projectId/requirements/:requirementId" element={<RequirementDetailsPage />} />
        <Route path="/projects/:projectId/requirements/:requirementId/history" element={<RequirementHistoryPage />} />
        <Route path="/projects/:projectId/requirements/:requirementId/traceability" element={<RequirementTraceabilityPage />} />
        <Route path="/projects/:projectId/requirements/change-requests" element={<RequirementChangeRequestsPage />} />
        <Route path="/projects/:projectId/decisions" element={<DecisionsDashboardPage />} />
        <Route path="/projects/:projectId/decisions/new" element={<DecisionCreatePage />} />
        <Route path="/projects/:projectId/decisions/:decisionId" element={<DecisionDetailsPage />} />
        <Route path="/projects/:projectId/decisions/:decisionId/history" element={<DecisionHistoryPage />} />
        <Route path="/projects/:projectId/decisions/:decisionId/impact" element={<DecisionImpactPage />} />
        <Route path="/projects/:projectId/risks" element={<RisksDashboardPage />} />
        <Route path="/projects/:projectId/risks/register" element={<RiskRegisterPage />} />
        <Route path="/projects/:projectId/risks/heatmap" element={<RiskHeatmapPage />} />
        <Route path="/projects/:projectId/risks/predictions" element={<RiskPredictionsPage />} />
        <Route path="/projects/:projectId/risks/:riskId" element={<RiskDetailsPage />} />
        <Route path="/projects/:projectId/risks/:riskId/history" element={<RiskHistoryPage />} />
        <Route path="/projects/:projectId/health" element={<ProjectHealthPage />} />
        <Route path="/projects/:projectId/health/history" element={<HealthHistoryPage />} />
        <Route path="/projects/:projectId/health/predictions" element={<HealthPredictionsPage />} />
        <Route path="/projects/:projectId/health/recommendations" element={<HealthRecommendationsPage />} />
        
        {/* Project Intelligence Engine (PIE) */}
        <Route path="/projects/:projectId/intelligence/*" element={<ProjectIntelligenceDashboardPage />} />
        
        {/* AI Project Copilot */}
        <Route path="/copilot" element={<Navigate to="/projects/prj_001/copilot" replace />} />
        <Route path="/projects/:projectId/copilot" element={<CopilotWorkspacePage />} />
        <Route path="/projects/:projectId/copilot/explore" element={<KnowledgeExplorerPage />} />
        <Route path="/projects/:projectId/copilot/investigate" element={<ProjectInvestigationPage />} />
        <Route path="/projects/:projectId/copilot/plan" element={<ProjectPlannerPage />} />
        <Route path="/projects/:projectId/copilot/history" element={<ConversationHistoryPage />} />
        <Route path="/projects/:projectId/copilot/prompts" element={<SavedPromptsPage />} />
        <Route path="/projects/:projectId/copilot/explain" element={<AIExplainabilityPage />} />
        <Route path="/projects/:projectId/copilot/memory" element={<CopilotMemoryPage />} />
        <Route path="/projects/:projectId/copilot/collaborate" element={<CollaborationPage />} />
        <Route path="/projects/:projectId/copilot/commands" element={<CommandPalettePage />} />

        {/* AI Agent Workforce */}
        <Route path="/agents" element={<AgentHubPage />} />
        <Route path="/agents/collaboration" element={<AgentCollaborationPage />} />
        <Route path="/agents/automation" element={<AutomationCenterPage />} />
        <Route path="/agents/history" element={<AgentActivityTimelinePage />} />
        <Route path="/agents/marketplace" element={<AgentMarketplacePage />} />
        <Route path="/agents/settings" element={<AgentSettingsPage />} />
        <Route path="/agents/:agentId" element={<AgentDetailsPage />} />

        {/* AI Workflow Automation Studio */}
        <Route path="/automation" element={<AutomationDashboardPage />} />
        <Route path="/automation/builder" element={<VisualWorkflowBuilderPage />} />
        <Route path="/automation/triggers" element={<TriggerLibraryPage />} />
        <Route path="/automation/templates" element={<WorkflowTemplatesPage />} />
        <Route path="/automation/executions" element={<ExecutionMonitorPage />} />
        <Route path="/automation/approvals" element={<ApprovalWorkflowsPage />} />
        <Route path="/automation/notifications" element={<NotificationCenterPage />} />
        <Route path="/automation/analytics" element={<WorkflowAnalyticsPage />} />
        <Route path="/automation/marketplace" element={<WorkflowMarketplacePage />} />
        <Route path="/automation/settings" element={<WorkflowSettingsPage />} />

        {/* Enterprise Integration Hub */}
        <Route path="/integrations" element={<IntegrationDashboardPage />} />
        <Route path="/integrations/details/:id" element={<IntegrationDetailsPage />} />
        <Route path="/integrations/sync" element={<SynchronizationCenterPage />} />
        <Route path="/integrations/mapping" element={<DataMappingStudioPage />} />
        <Route path="/integrations/webhooks" element={<WebhookCenterPage />} />
        <Route path="/integrations/logs" element={<IntegrationLogsPage />} />
        <Route path="/integrations/catalog" element={<IntegrationMarketplacePage />} />
        <Route path="/integrations/api" element={<ApiManagementPage />} />
        <Route path="/integrations/health" element={<HealthMonitorPage />} />
        <Route path="/integrations/developer" element={<DeveloperCenterPage />} />

        {/* Organization AI Platform */}
        <Route path="/settings/ai-platform" element={<OrganizationAIPlatformPage />} />

        {/* Legacy Intelligence / Placeholder pages */}
        <Route path="/projects/:projectId/intelligence/timeline" element={<KnowledgeTimelinePage />} />
        <Route path="/projects/:projectId/intelligence/graph" element={<KnowledgeGraphPage />} />
        <Route path="/projects/:projectId/intelligence/reasoning" element={<AIReasoningExplorerPage />} />
        <Route path="/projects/:projectId/intelligence/predictions" element={<AIPredictionsPage />} />
        <Route path="/projects/:projectId/intelligence/coverage" element={<KnowledgeCoveragePage />} />
        <Route path="/projects/:projectId/intelligence/search" element={<IntelligenceSearchPage />} />
        <Route path="/projects/:projectId/intelligence/relationships" element={<RelationshipExplorerPage />} />
        <Route path="/projects/:projectId/intelligence/reports" element={<IntelligenceReportsPage />} />
        <Route path="/projects/:projectId/intelligence/learning" element={<AILearningCenterPage />} />

        <Route path="/meetings" element={<Navigate to="/projects/prj_001/meetings" replace />} />
        <Route path="/documents" element={<Navigate to="/projects/prj_001/documents" replace />} />
        <Route path="/requirements" element={<Navigate to="/projects/prj_001/requirements" replace />} />
        <Route path="/decisions" element={<Navigate to="/projects/prj_001/decisions" replace />} />
        <Route path="/risks" element={<Navigate to="/projects/prj_001/risks" replace />} />
            <Route path="/health" element={<Navigate to="/projects/prj_001/health" replace />} />
            <Route path="/intelligence" element={<Navigate to="/projects/prj_001/intelligence" replace />} />
            
            <Route path="/dashboard/super-admin/ai-platform" element={<SuperAdminAIPlatformPage />} />
            <Route path="/dashboard/super-admin" element={<Navigate to="/admin" replace />} />
            
            {/* Super Admin / EchoAI Internal Platform */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<SuperAdminDashboardPage />} />
              <Route path="ai-platform" element={<SuperAdminAIPlatformPage />} />
              <Route path="ai" element={<SuperAdminAIPlatformPage />} />
              <Route path="organizations" element={<ComingSoon name="Organizations Management" />} />
              <Route path="users" element={<ComingSoon name="User Management" />} />
              <Route path="subscriptions" element={<ComingSoon name="Subscriptions" />} />
              <Route path="revenue" element={<ComingSoon name="Revenue Dashboard" />} />
              <Route path="platform" element={<ComingSoon name="Platform Health" />} />
              <Route path="security" element={<ComingSoon name="Security Center" />} />
              <Route path="support" element={<ComingSoon name="Support Center" />} />
              <Route path="feature-flags" element={<ComingSoon name="Feature Flags" />} />
              <Route path="audit" element={<ComingSoon name="Audit Logs" />} />
              <Route path="settings" element={<ComingSoon name="Platform Settings" />} />
            </Route>

            <Route
              path="/dashboard/organization-owner"
              element={
                <RoleGuard allowedRoles={['Organization Owner', 'Organization Admin']}>
                  <OnboardingGuard>
                    <OrganizationDashboardPage />
                  </OnboardingGuard>
                </RoleGuard>
              }
            />
            <Route
              path="/dashboard/business-analyst"
              element={
                <RoleGuard allowedRoles={['Business Analyst']}>
                  <BusinessAnalystDashboardPage />
                </RoleGuard>
              }
            />
            <Route
              path="/dashboard/product-manager"
              element={
                <RoleGuard allowedRoles={['Product Manager']}>
                  <ProductManagerDashboardPage />
                </RoleGuard>
              }
            />
            <Route
              path="/pm/dashboard"
              element={
                <RoleGuard allowedRoles={['Project Manager']}>
                  <ProjectManagerDashboardPage />
                </RoleGuard>
              }
            />
            <Route
              path="/dashboard/project-manager"
              element={
                <RoleGuard allowedRoles={['Project Manager']}>
                  <ProjectManagerDashboardPage />
                </RoleGuard>
              }
            />
            
            {/* Developer Nested Routes */}
            <Route
              path="/dashboard/developer"
              element={
                <RoleGuard allowedRoles={['Developer']}>
                  <DeveloperDashboardLayout />
                </RoleGuard>
              }
            >
              <Route index element={<DeveloperHome />} />
              <Route path="tasks" element={<DeveloperTasks />} />
              <Route path="sprint" element={<DeveloperSprint />} />
              <Route path="requirements" element={<DeveloperRequirements />} />
              <Route path="technical" element={<DeveloperTechnical />} />
              <Route path="ai-assistant" element={<DeveloperAIAssistant />} />
              <Route path="activity" element={<DeveloperActivity />} />
            </Route>

            <Route
              path="/developer/*"
              element={
                <RoleGuard allowedRoles={['Developer']}>
                  <DeveloperDashboardLayout />
                </RoleGuard>
              }
            >
              <Route index element={<DeveloperHome />} />
              <Route path="tasks" element={<DeveloperTasks />} />
              <Route path="sprint" element={<DeveloperSprint />} />
              <Route path="requirements" element={<DeveloperRequirements />} />
              <Route path="technical" element={<DeveloperTechnical />} />
              <Route path="ai-assistant" element={<DeveloperAIAssistant />} />
              <Route path="activity" element={<DeveloperActivity />} />
            </Route>

            {/* QA Nested Routes */}
            <Route
              path="/dashboard/qa"
              element={
                <RoleGuard allowedRoles={['QA', 'QA Engineer', 'QA Lead', 'Senior QA Engineer']}>
                  <QADashboardLayout />
                </RoleGuard>
              }
            >
              <Route index element={<QAHome />} />
              <Route path="testing" element={<QATestingCenter />} />
              <Route path="test-cases" element={<QAAITestGenerator />} />
              <Route path="bugs" element={<QABugCenter />} />
              <Route path="releases" element={<QAReleaseAndRegression />} />
              <Route path="uat" element={<QACoverageAndUAT />} />
              <Route path="reports" element={<QAReportsAndInsights />} />
            </Route>

            {/* Executive Nested Routes */}
            <Route
              path="/dashboard/executive"
              element={
                <RoleGuard allowedRoles={['Executive']}>
                  <ExecutiveDashboardLayout />
                </RoleGuard>
              }
            >
              <Route index element={<ExecutiveMissionControl />} />
              <Route path="portfolio" element={<ExecutivePortfolio />} />
              <Route path="forecast" element={<ExecutiveForecast />} />
              <Route path="recommendations" element={<ExecutiveRecommendations />} />
              <Route path="reports" element={<ExecutiveReports />} />
            </Route>
            
            {/* Client Nested Routes */}
            <Route
              path="/dashboard/client"
              element={
                <RoleGuard allowedRoles={['Client']}>
                  <ClientDashboardLayout />
                </RoleGuard>
              }
            >
              <Route index element={<ClientHome />} />
              <Route path="projects" element={<ClientProjects />} />
              <Route path="meetings" element={<ClientMeetings />} />
              <Route path="documents" element={<ClientDocuments />} />
              <Route path="approvals" element={<ClientApprovals />} />
              <Route path="deliverables" element={<ClientDeliverables />} />
              <Route path="timeline" element={<ClientTimeline />} />
              <Route path="support" element={<ClientSupport />} />
              <Route path="notifications" element={<ClientNotifications />} />
              <Route path="profile" element={<ClientProfile />} />
            </Route>
            
            <Route path="/intelligence" element={<ComingSoon name="Global Intelligence" />} />
            
            {/* Onboarding Wizard (Only accessible/relevant to Org Owners, handled internally by guard if needed, but here it's protected by AuthProvider) */}
            <Route path="/onboarding" element={
              <OnboardingProvider>
                <OnboardingLayout />
              </OnboardingProvider>
            }>
              <Route index element={<OnboardingWelcomePage />} />
              <Route path="company" element={<OnboardingCompanyPage />} />
              <Route path="workspace" element={<OnboardingWorkspacePage />} />
              <Route path="preferences" element={<OnboardingPreferencesPage />} />
              <Route path="review" element={<OnboardingReviewPage />} />
              <Route path="complete" element={<OnboardingCompletePage />} />
            </Route>

            <Route path="*" element={<ComingSoon name="404 — Not Found" />} />
            
            </Route> {/* End Protected Routes */}
          </Routes>
        </SidebarProvider>
        <HelpDrawer />
        <HelpSearchModal />
      </HelpProvider>
    </AuthProvider>
    </ThemeProvider>
  )
}
