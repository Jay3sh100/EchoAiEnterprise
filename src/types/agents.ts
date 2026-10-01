export type AgentStatus = 'Active' | 'Idle' | 'Paused' | 'Analyzing';

export interface AgentTask {
  id: string;
  title: string;
  description: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Failed';
  confidence: number;
  reasoning?: string;
  evidence?: string[];
  createdAt: string;
  completedAt?: string;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  status: AgentStatus;
  currentTask?: string;
  confidence: number;
  completedTasks: number;
  performanceScore: number;
  color: string;
  icon: string;
  responsibilities: string[];
  recentActivity: string[];
  suggestedActions: string[];
}

export interface AgentActivity {
  id: string;
  agentId: string;
  agentName: string;
  action: string;
  timestamp: string;
  details: string;
  color: string;
}

export interface AutomationRule {
  id: string;
  title: string;
  description: string;
  isEnabled: boolean;
  frequency: string;
  category: string;
}

export interface AgentHandoff {
  id: string;
  fromAgentId: string;
  toAgentId: string;
  reason: string;
  dataShared: string[];
  evidence: string;
  status: 'Pending' | 'Completed';
}
