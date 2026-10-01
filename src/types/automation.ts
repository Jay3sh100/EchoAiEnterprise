export type WorkflowStatus = 'Running' | 'Paused' | 'Failed' | 'Draft';
export type ExecutionStatus = 'Running' | 'Queued' | 'Completed' | 'Failed';

export interface Workflow {
  id: string;
  name: string;
  description: string;
  status: WorkflowStatus;
  trigger: string;
  lastExecution?: string;
  successRate: number;
  executionCount: number;
  owner: string;
}

export interface WorkflowExecution {
  id: string;
  workflowId: string;
  workflowName: string;
  status: ExecutionStatus;
  startTime: string;
  durationMs?: number;
  triggerSource: string;
  logs: string[];
  evidence: string[];
  reasoning: string;
}

export interface WorkflowTemplate {
  id: string;
  title: string;
  description: string;
  category: string;
  nodesCount: number;
  installCount: number;
}

export interface NotificationTemplate {
  id: string;
  name: string;
  channels: string[];
  conditions: string;
  priority: 'High' | 'Medium' | 'Low';
}

export interface WorkflowNode {
  id: string;
  type: string;
  label: string;
  x: number;
  y: number;
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
}
