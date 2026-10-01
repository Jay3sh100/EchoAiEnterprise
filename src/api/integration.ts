import type { Integration, SyncJob, IntegrationLog, Webhook, MarketplaceApp } from '../types/integration';

const MOCK_INTEGRATIONS: Integration[] = [];

export async function getIntegrations(): Promise<Integration[]> {
  return Promise.resolve(MOCK_INTEGRATIONS);
}

export async function getSyncJobs(): Promise<SyncJob[]> {
  return Promise.resolve([
    { id: 'sync_1', integrationId: 'int_jira', platform: 'Jira', objectType: 'Issue', status: 'Completed', timestamp: '2026-07-28T10:00:00Z', durationMs: 450, itemsProcessed: 12 },
    { id: 'sync_2', integrationId: 'int_github', platform: 'GitHub', objectType: 'Pull Request', status: 'Running', timestamp: '2026-07-28T10:05:00Z', itemsProcessed: 4 },
    { id: 'sync_3', integrationId: 'int_slack', platform: 'Slack', objectType: 'Thread', status: 'Queued', timestamp: '2026-07-28T10:10:00Z' },
    { id: 'sync_4', integrationId: 'int_azure', platform: 'Azure DevOps', objectType: 'Work Item', status: 'Failed', timestamp: '2026-07-28T08:00:00Z', durationMs: 12000, itemsProcessed: 0 },
  ]);
}

export async function getIntegrationLogs(): Promise<IntegrationLog[]> {
  return Promise.resolve([
    { id: 'log_1', timestamp: '2026-07-28T10:00:00Z', platform: 'Jira', objectType: 'Issue', request: 'GET /rest/api/3/issue/PROJ-123', response: '200 OK - {"id":"10001","key":"PROJ-123"}', status: 'Success', executionTimeMs: 142 },
    { id: 'log_2', timestamp: '2026-07-28T08:00:00Z', platform: 'Azure DevOps', objectType: 'Work Item', request: 'GET /_apis/wit/workitems/1234', response: '401 Unauthorized - Invalid Token', status: 'Error', executionTimeMs: 85 },
    { id: 'log_3', timestamp: '2026-07-28T10:02:00Z', platform: 'GitHub', objectType: 'Pull Request', request: 'POST /graphql', response: '200 OK - Rate limit remaining: 4995', status: 'Success', executionTimeMs: 310 },
  ]);
}

export async function getWebhooks(): Promise<Webhook[]> {
  return Promise.resolve([
    { id: 'wh_1', name: 'Jira Issue Updates', type: 'Incoming', url: 'https://api.echoai.com/hooks/jira/xyz', status: 'Active', lastDelivery: '2 mins ago', successRate: 100 },
    { id: 'wh_2', name: 'Slack Notifications', type: 'Outgoing', url: 'https://hooks.slack.com/services/abc', status: 'Active', lastDelivery: '1 hr ago', successRate: 99.5 },
    { id: 'wh_3', name: 'Legacy CRM Sync', type: 'Incoming', url: 'https://api.echoai.com/hooks/crm/123', status: 'Inactive', successRate: 0 },
  ]);
}

export async function getMarketplaceApps(): Promise<MarketplaceApp[]> {
  return Promise.resolve([
    { id: 'app_1', name: 'ServiceNow', category: 'ITSM', description: 'Two-way sync for incidents and changes.', installs: 4500, rating: 4.8, isInstalled: false },
    { id: 'app_2', name: 'Linear', category: 'Project Management', description: 'Real-time issue and cycle sync.', installs: 12000, rating: 4.9, isInstalled: false },
    { id: 'app_3', name: 'Datadog', category: 'Monitoring', description: 'Correlate alerts with project health.', installs: 8200, rating: 4.7, isInstalled: false },
    { id: 'app_4', name: 'Figma', category: 'Design', description: 'Link designs to requirements.', installs: 15400, rating: 4.9, isInstalled: false },
    { id: 'app_5', name: 'Salesforce', category: 'CRM', description: 'Sync accounts and opportunities.', installs: 9100, rating: 4.5, isInstalled: false },
  ]);
}
