// ── Mock API — AI Document Studio ────────────────────────────────────────────
import type {
  Document,
  DocumentComment,
  Template,
} from '../types/documents';
import { AiRuntime } from '../services/ai/AiRuntime';

// Default mock templates
let templatesStore: Template[] = [];

// Initial mock documents store
let documentsStore: Document[] = [];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export interface ListDocumentsFilters {
  search?: string;
  documentType?: string;
  status?: string;
  author?: string;
  meetingId?: string;
  sortBy?: 'title' | 'lastModified' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
}

// ── GET DOCUMENTS FOR PROJECT ──
export async function getDocuments(
  projectId: string,
  filters: ListDocumentsFilters = {}
): Promise<Document[]> {
  await delay(300);

  let filtered = documentsStore.filter((d) => d.projectId === projectId);

  if (filters.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.content.toLowerCase().includes(q) ||
        d.createdBy.toLowerCase().includes(q)
    );
  }

  if (filters.documentType) {
    filtered = filtered.filter((d) => d.documentType === filters.documentType);
  }

  if (filters.status) {
    filtered = filtered.filter((d) => d.status === filters.status);
  }

  if (filters.author) {
    filtered = filtered.filter((d) => d.createdBy === filters.author);
  }

  if (filters.meetingId) {
    filtered = filtered.filter((d) => d.linkedData?.meetingId === filters.meetingId);
  }

  if (filters.sortBy) {
    const field = filters.sortBy;
    const isAsc = filters.sortOrder !== 'desc';
    filtered.sort((a, b) => {
      let valA = a[field] || '';
      let valB = b[field] || '';
      if (valA < valB) return isAsc ? -1 : 1;
      if (valA > valB) return isAsc ? 1 : -1;
      return 0;
    });
  }

  return filtered;
}

// ── GET DOCUMENT BY ID ──
export async function getDocumentById(id: string): Promise<Document | null> {
  await delay(200);
  const found = documentsStore.find((d) => d.id === id);
  return found ? JSON.parse(JSON.stringify(found)) : null;
}

// ── CREATE DOCUMENT ──
export async function createDocument(
  projectId: string,
  payload: Partial<Document>
): Promise<Document> {
    await new Promise(r => setTimeout(r, 200));
    throw new Error(`AI Error: ${null.message}`);
}

// ── UPDATE DOCUMENT ──
export async function updateDocument(
  id: string,
  payload: Partial<Document>,
  changeReason: string = 'Content update'
): Promise<Document> {
  await delay(300);
  const idx = documentsStore.findIndex((d) => d.id === id);
  if (idx === -1) throw new Error('DOCUMENT_NOT_FOUND');

  const now = new Date().toISOString();
  const current = documentsStore[idx];

  let nextContent = payload.content !== undefined ? payload.content : current.content;
  let wordCount = nextContent.split(/\s+/).length;
  let readingTime = Math.max(1, Math.round(wordCount / 200));

  let nextVersions = [...current.versions];
  let nextVersionString = current.version;

  // Create a new version if content is changing
  if (payload.content !== undefined && payload.content !== current.content) {
    const parts = current.version.replace('v', '').split('.');
    const patch = parseInt(parts[2]) + 1;
    nextVersionString = `v${parts[0]}.${parts[1]}.${patch}`;

    nextVersions.push({
      versionNumber: nextVersionString,
      createdAt: now,
      createdBy: current.createdBy,
      reason: changeReason,
      content: nextContent,
    });
  }

  const updatedDoc: Document = {
    ...current,
    ...payload,
    content: nextContent,
    version: nextVersionString,
    versions: nextVersions,
    wordCount,
    readingTime,
    lastModified: now,
  };

  documentsStore[idx] = updatedDoc;
  return updatedDoc;
}

// ── RESTORE VERSION ──
export async function restoreVersion(
  id: string,
  versionNumber: string
): Promise<Document> {
  await delay(300);
  const idx = documentsStore.findIndex((d) => d.id === id);
  if (idx === -1) throw new Error('DOCUMENT_NOT_FOUND');

  const doc = documentsStore[idx];
  const foundVersion = doc.versions.find((v) => v.versionNumber === versionNumber);
  if (!foundVersion) throw new Error('VERSION_NOT_FOUND');

  return updateDocument(
    id,
    { content: foundVersion.content },
    `Restored version ${versionNumber}`
  );
}

// ── ADD COMMENT ──
export async function addComment(
  documentId: string,
  author: string,
  role: string,
  text: string
): Promise<DocumentComment> {
  await delay(200);
  const idx = documentsStore.findIndex((d) => d.id === documentId);
  if (idx === -1) throw new Error('DOCUMENT_NOT_FOUND');

  const newComment: DocumentComment = {
    id: `com_${Date.now()}`,
    author,
    role,
    text,
    createdAt: new Date().toISOString(),
  };

  documentsStore[idx].comments.push(newComment);
  return newComment;
}

// ── SUBMIT APPROVAL DECISION ──
export async function submitApprovalDecision(
  documentId: string,
  stepId: string,
  decision: 'Approved' | 'Rejected',
  comment?: string
): Promise<Document> {
  await delay(300);
  const idx = documentsStore.findIndex((d) => d.id === documentId);
  if (idx === -1) throw new Error('DOCUMENT_NOT_FOUND');

  const doc = documentsStore[idx];
  const sIdx = doc.approvals.findIndex((s) => s.id === stepId);
  if (sIdx === -1) throw new Error('APPROVAL_STEP_NOT_FOUND');

  const updatedSteps = [...doc.approvals];
  updatedSteps[sIdx] = {
    ...updatedSteps[sIdx],
    decision,
    comment,
    date: new Date().toISOString(),
  };

  // Determine aggregate document status
  let nextStatus = doc.status;
  const totalSteps = updatedSteps.length;
  const approvedSteps = updatedSteps.filter((s) => s.decision === 'Approved').length;
  const rejectedSteps = updatedSteps.filter((s) => s.decision === 'Rejected').length;

  if (rejectedSteps > 0) {
    nextStatus = 'Draft'; // Recoil back to draft on rejection
  } else if (approvedSteps === totalSteps) {
    nextStatus = 'Approved';
  } else {
    nextStatus = 'Under Review';
  }

  const updatedDoc: Document = {
    ...doc,
    approvals: updatedSteps,
    status: nextStatus,
    lastModified: new Date().toISOString(),
  };

  documentsStore[idx] = updatedDoc;
  return updatedDoc;
}

// ── DUPLICATE DOCUMENT ──
export async function duplicateDocument(id: string): Promise<Document> {
  await delay(300);
  const found = documentsStore.find((d) => d.id === id);
  if (!found) throw new Error('DOCUMENT_NOT_FOUND');

  const now = new Date().toISOString();
  const dupDoc: Document = {
    ...JSON.parse(JSON.stringify(found)),
    id: `doc_${Date.now()}`,
    title: `${found.title} (Copy)`,
    version: 'v1.0.0',
    status: 'Draft',
    createdAt: now,
    lastModified: now,
    versions: [
      {
        versionNumber: 'v1.0.0',
        createdAt: now,
        createdBy: found.createdBy,
        reason: 'Duplicated from existing file',
        content: found.content,
      },
    ],
    approvals: found.approvals.map((s, i) => ({
      ...s,
      id: `app_dup_${Date.now()}_${i}`,
      decision: 'Pending',
      comment: undefined,
      date: undefined,
    })),
    comments: [],
  };

  documentsStore.unshift(dupDoc);
  return dupDoc;
}

// ── DELETE DOCUMENT ──
export async function deleteDocument(id: string): Promise<void> {
  await delay(200);
  documentsStore = documentsStore.filter((d) => d.id !== id);
}

// ── TEMPLATES LIBRARY CRUD ──
export async function getTemplates(): Promise<Template[]> {
  await delay(200);
  return [];
}

export async function toggleTemplateFavorite(id: string): Promise<Template> {
  await delay(100);
  const idx = templatesStore.findIndex((t) => t.id === id);
  if (idx === -1) throw new Error('TEMPLATE_NOT_FOUND');

  templatesStore[idx] = {
    ...templatesStore[idx],
    isFavorite: !templatesStore[idx].isFavorite,
  };

  return templatesStore[idx];
}

export async function createTemplate(payload: Partial<Template>): Promise<Template> {
  await delay(300);
  const newTpl: Template = {
    id: `tpl_${Date.now()}`,
    name: payload.name || 'Custom Specification Template',
    description: payload.description || 'Custom corporate standard template description.',
    documentType: payload.documentType || 'Custom Document',
    content: payload.content || '',
    category: payload.category || 'Custom',
    isFavorite: false,
  };

  templatesStore.push(newTpl);
  return newTpl;
}

export async function deleteTemplate(id: string): Promise<void> {
  await delay(200);
  templatesStore = templatesStore.filter((t) => t.id !== id);
}
