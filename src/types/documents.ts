// ── Types — AI Document Studio ────────────────────────────────────────────────

export type DocumentStatus = 'Draft' | 'Under Review' | 'Approved' | 'Published' | 'Archived';

export type DocumentType =
  | 'BRD'
  | 'FRD'
  | 'PRD'
  | 'SRS'
  | 'Meeting Minutes'
  | 'Scope Document'
  | 'Business Proposal'
  | 'Project Charter'
  | 'API Documentation'
  | 'Technical Design'
  | 'User Stories'
  | 'Acceptance Criteria'
  | 'Sprint Plan'
  | 'Release Notes'
  | 'Test Cases'
  | 'UAT'
  | 'Custom Document';

export interface DocumentVersion {
  versionNumber: string; // e.g. "v1.0.0", "v1.1.0"
  createdAt: string;
  createdBy: string;
  reason: string; // e.g., "AI generation completed" or "Client feedback integration"
  content: string;
  changeSummary?: string;
}

export type ApprovalDecision = 'Pending' | 'Approved' | 'Rejected';

export type ApproverRole =
  | 'Business Analyst'
  | 'Product Manager'
  | 'Client'
  | 'Project Manager';

export interface ApprovalStep {
  id: string;
  role: ApproverRole;
  name: string;
  decision: ApprovalDecision;
  comment?: string;
  date?: string;
}

export interface DocumentComment {
  id: string;
  author: string;
  role: string;
  text: string;
  createdAt: string;
}

export interface LinkedData {
  meetingId?: string;
  meetingTitle?: string;
  requirements?: string[];
  decisions?: string[];
  actionItems?: string[];
  risks?: string[];
  dependencies?: string[];
}

export interface Document {
  id: string;
  projectId: string;
  title: string;
  documentType: DocumentType;
  version: string;
  status: DocumentStatus;
  createdBy: string;
  createdAt: string;
  lastModified: string;
  content: string; // Markdown formatted document content
  versions: DocumentVersion[];
  approvals: ApprovalStep[];
  comments: DocumentComment[];
  linkedData?: LinkedData;
  aiConfidence?: number; // E.g., 0.94 (represented as 94% confidence)
  wordCount?: number;
  readingTime?: number; // In minutes
}

export interface Template {
  id: string;
  name: string;
  description: string;
  documentType: DocumentType;
  content: string; // Default template outline content
  category: 'Business' | 'Technical' | 'Product' | 'Project' | 'QA' | 'Custom';
  isFavorite?: boolean;
}
