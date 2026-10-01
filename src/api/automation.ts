import type { Workflow, WorkflowExecution, WorkflowTemplate, NotificationTemplate } from '../types/automation';

const MOCK_WORKFLOWS: Workflow[] = [];

export async function getWorkflows(): Promise<Workflow[]> {
  return Promise.resolve(MOCK_WORKFLOWS);
}

export async function getWorkflowExecutions(): Promise<WorkflowExecution[]> {
  return Promise.resolve([
    {
      id: 'exec_1042',
      workflowId: 'wf_1',
      workflowName: 'Auto-Generate BRD',
      status: 'Completed',
      startTime: '2026-07-28T10:00:00Z',
      durationMs: 4500,
      triggerSource: 'Meeting: Project Alpha Kickoff',
      logs: [
        '[INFO] Triggered by Meeting End event.',
        '[INFO] Extracted 34 requirements from transcript.',
        '[INFO] Generated BRD draft.',
        '[INFO] Sent approval request to Product Manager.'
      ],
      evidence: ['Transcript ID: TR-00921'],
      reasoning: 'Met condition: Meeting type = Kickoff AND duration > 30m.'
    },
    {
      id: 'exec_1043',
      workflowId: 'wf_5',
      workflowName: 'Auto-Assign UAT',
      status: 'Failed',
      startTime: '2026-07-28T11:30:00Z',
      durationMs: 1200,
      triggerSource: 'Jira Webhook: Sprint 4 End',
      logs: [
        '[INFO] Triggered by Sprint End event.',
        '[ERROR] Failed to fetch Jira assignee pool. Rate limit exceeded.',
      ],
      evidence: ['Jira API Response: 429 Too Many Requests'],
      reasoning: 'Could not complete assignment due to external API failure.'
    },
    {
      id: 'exec_1044',
      workflowId: 'wf_2',
      workflowName: 'Jira Action Items',
      status: 'Running',
      startTime: '2026-07-28T13:45:00Z',
      triggerSource: 'Meeting: Daily Standup',
      logs: [
        '[INFO] Triggered by Transcript Ready.',
        '[INFO] Analyzing action items using EchoAI Flash...',
      ],
      evidence: ['Transcript ID: TR-00922'],
      reasoning: 'Processing.'
    }
  ]);
}

export async function getWorkflowTemplates(): Promise<WorkflowTemplate[]> {
  return Promise.resolve([
    { id: 'tmpl_1', title: 'Generate BRD after client meeting', description: 'Automatically draft Business Requirements.', category: 'Business Analysis', nodesCount: 5, installCount: 4500 },
    { id: 'tmpl_2', title: 'Create Jira tasks from action items', description: 'Parse meeting transcripts for tasks.', category: 'Engineering', nodesCount: 4, installCount: 8200 },
    { id: 'tmpl_3', title: 'Notify PM on health drop', description: 'Slack alert if project health drops below 70.', category: 'Leadership', nodesCount: 3, installCount: 3100 },
    { id: 'tmpl_4', title: 'Escalate critical risks', description: 'Multi-channel escalation for High risks.', category: 'Project Management', nodesCount: 6, installCount: 2150 },
    { id: 'tmpl_5', title: 'Create sprint retrospective', description: 'Summarize Jira data into a retro document.', category: 'Agile', nodesCount: 7, installCount: 5400 },
  ]);
}

export async function getNotificationTemplates(): Promise<NotificationTemplate[]> {
  return Promise.resolve([
    { id: 'nt_1', name: 'Critical Risk Alert', channels: ['Slack', 'Email'], conditions: 'Risk Level == Critical', priority: 'High' },
    { id: 'nt_2', name: 'Daily Standup Summary', channels: ['Slack'], conditions: 'Time == 10:00 AM', priority: 'Low' },
    { id: 'nt_3', name: 'Requirement Approval Request', channels: ['Microsoft Teams', 'In-App'], conditions: 'Approval Status == Pending', priority: 'Medium' },
  ]);
}
