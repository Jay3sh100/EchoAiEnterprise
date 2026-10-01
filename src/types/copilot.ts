// ── AI Project Copilot Types ──────────────────────────────────────────────────

export interface CopilotMessage {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: string;
  isStreaming?: boolean;
  metadata?: AIResponseStructure;
}

export interface AIResponseStructure {
  summary: string;
  confidence: number;
  reasoningChain: ReasoningStep[];
  evidence: Citation[];
  relatedObjects: RelatedObject[];
  recommendations: CopilotRecommendation[];
  suggestedFollowUps: string[];
}

export interface ReasoningStep {
  step: number;
  assertion: string;
  confidence: number;
}

export interface Citation {
  id: string;
  title: string;
  type: 'Meeting' | 'Requirement' | 'Decision' | 'Risk' | 'Document';
  snippet: string;
  url?: string;
}

export interface RelatedObject {
  id: string;
  title: string;
  type: 'Meeting' | 'Requirement' | 'Decision' | 'Risk' | 'Document' | 'Sprint' | 'Member';
}

export interface CopilotRecommendation {
  id: string;
  action: string;
  impact: string;
  effort: 'Low' | 'Medium' | 'High';
}

export interface Conversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  isPinned: boolean;
  isShared: boolean;
  messageCount: number;
}

export interface PromptTemplate {
  id: string;
  category: 'Business Analysis' | 'Product Management' | 'Engineering' | 'QA' | 'Leadership' | 'Client Management' | 'Custom';
  title: string;
  prompt: string;
}

export interface CopilotMemory {
  frequentQuestions: string[];
  recentKnowledge: string[];
  favoriteProjects: string[];
  pinnedReports: string[];
  savedSearches: string[];
  preferredFormats: string[];
}
