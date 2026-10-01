// ── Mock API: AI Project Copilot ─────────────────────────────────────────────
import type { 
  CopilotMessage, 
  Conversation, 
  PromptTemplate, 
  CopilotMemory,
  AIResponseStructure
} from '../types/copilot';
import { AiRuntime } from '../services/ai/AiRuntime';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function getConversationHistory(projectId: string): Promise<Conversation[]> {
  await delay(400);
  return [];
}

export async function getSavedPrompts(): Promise<PromptTemplate[]> {
  await delay(300);
  return [];
}

export async function getCopilotMemory(): Promise<CopilotMemory> {
  await delay(200);
  return {
    frequentQuestions: ['What decisions are pending?', 'Why did health decrease?', 'Show unresolved risks.'],
    recentKnowledge: ['DEC-04: Pinecone Vector DB', 'REQ-101: Real-time Transcripts', 'Meeting: Q3 Strategy'],
    favoriteProjects: ['Project Phoenix', 'Atlas Migration'],
    pinnedReports: ['Weekly Executive Report - Aug', 'Risk & Vulnerability Report'],
    savedSearches: ['status:blocked AND type:api', 'assignee:me AND priority:high'],
    preferredFormats: ['Markdown Tables', 'Bullet Points', 'Executive Summaries'],
  };
}

// Simulates a rich AI response
export async function sendCopilotQuery(
  _projectId: string,
  query: string
): Promise<CopilotMessage> {
    await new Promise(r => setTimeout(r, 200));
    return {
          id: `msg_err_${Date.now()}`,
          role: 'ai',
          content: `AI Error: ${null.message}`,
          timestamp: 'Just now',
        };
}
