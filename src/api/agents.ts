import type { Agent, AgentTask, AgentActivity, AutomationRule, AgentHandoff } from '../types/agents';
import { AiRuntime } from '../services/ai/AiRuntime';

const MOCK_AGENTS: Agent[] = [];

export async function getAgents(): Promise<Agent[]> {
    await new Promise(r => setTimeout(r, 200));
    return [];
}

export async function getAgentById(id: string): Promise<Agent | undefined> {
    await new Promise(r => setTimeout(r, 200));
    return undefined;
}

export async function getAgentTasks(agentId: string): Promise<AgentTask[]> {
    await new Promise(r => setTimeout(r, 200));
    return [];
}

export async function getAgentActivities(): Promise<AgentActivity[]> {
    await new Promise(r => setTimeout(r, 200));
    return [];
}

export async function getAutomationRules(): Promise<AutomationRule[]> {
    await new Promise(r => setTimeout(r, 200));
    return [];
}

export async function getAgentCollaborationGraph(): Promise<AgentHandoff[]> {
    await new Promise(r => setTimeout(r, 200));
    return [];
}
