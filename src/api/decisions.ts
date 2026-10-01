// ── Mock API Store — Decision Intelligence ────────────────────────────────────
import type {
  Decision,
  DecisionComment,
} from '../types/decisions';
import { AiRuntime } from '../services/ai/AiRuntime';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock Decisions Store database
let decisionsStore: Decision[] = [];

export interface ListDecisionsFilters {
  search?: string;
  status?: string;
  priority?: string;
  type?: string;
  source?: string;
  sprint?: string;
  sortBy?: 'id' | 'title' | 'priority' | 'status' | 'lastUpdated' | 'version' | 'impactScore';
  sortOrder?: 'asc' | 'desc';
}

// ── GET DECISIONS ──
export async function getDecisions(
  projectId: string,
  filters: ListDecisionsFilters = {}
): Promise<Decision[]> {
  await delay(300);
  let filtered = decisionsStore.filter((d) => d.projectId === projectId);

  if (filters.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter(
      (d) =>
        d.id.toLowerCase().includes(q) ||
        d.title.toLowerCase().includes(q) ||
        d.summary.toLowerCase().includes(q) ||
        d.owner.toLowerCase().includes(q)
    );
  }

  if (filters.status) {
    filtered = filtered.filter((d) => d.status === filters.status);
  }

  if (filters.priority) {
    filtered = filtered.filter((d) => d.priority === filters.priority);
  }

  if (filters.type) {
    filtered = filtered.filter((d) => d.type === filters.type);
  }

  if (filters.source) {
    filtered = filtered.filter((d) => d.source === filters.source);
  }

  if (filters.sprint) {
    filtered = filtered.filter((d) => d.sprint === filters.sprint);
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

// ── GET DECISION BY ID ──
export async function getDecisionById(id: string): Promise<Decision | null> {
  await delay(200);
  const found = decisionsStore.find((d) => d.id === id);
  return found ? JSON.parse(JSON.stringify(found)) : null;
}

// ── CREATE DECISION ──
export async function createDecision(
  projectId: string,
  payload: Partial<Decision>
): Promise<Decision> {
    await new Promise(r => setTimeout(r, 200));
    throw new Error(`AI Error: ${null.message}`);
}

// ── UPDATE DECISION ──
export async function updateDecision(
  id: string,
  payload: Partial<Decision>,
  changeReason: string = 'Decision parameters updated'
): Promise<Decision> {
  await delay(300);
  const idx = decisionsStore.findIndex((d) => d.id === id);
  if (idx === -1) throw new Error('DECISION_NOT_FOUND');

  const current = decisionsStore[idx];
  const now = new Date().toISOString();

  let nextSummary = payload.summary !== undefined ? payload.summary : current.summary;
  let nextVersions = [...current.versions];
  let nextVersionString = current.version;

  if (payload.summary !== undefined && payload.summary !== current.summary) {
    const parts = current.version.replace('v', '').split('.');
    const patch = parseInt(parts[2] || '0') + 1;
    nextVersionString = `v${parts[0] || '1'}.${parts[1] || '0'}.${patch}`;

    nextVersions.push({
      versionNumber: nextVersionString,
      createdAt: now,
      createdBy: payload.owner || current.owner,
      reason: changeReason,
      content: nextSummary,
    });
  }

  const updatedDec: Decision = {
    ...current,
    ...payload,
    summary: nextSummary,
    version: nextVersionString,
    versions: nextVersions,
    lastUpdated: now,
  };

  decisionsStore[idx] = updatedDec;
  return updatedDec;
}

// ── RESTORE DECISION VERSION ──
export async function restoreDecisionVersion(
  id: string,
  versionNumber: string
): Promise<Decision> {
  await delay(300);
  const idx = decisionsStore.findIndex((d) => d.id === id);
  if (idx === -1) throw new Error('DECISION_NOT_FOUND');

  const dec = decisionsStore[idx];
  const foundVersion = dec.versions.find((v) => v.versionNumber === versionNumber);
  if (!foundVersion) throw new Error('VERSION_NOT_FOUND');

  return updateDecision(
    id,
    { summary: foundVersion.content },
    `Restored version ${versionNumber}`
  );
}

// ── ADD DECISION COMMENT ──
export async function addDecisionComment(
  decisionId: string,
  author: string,
  role: string,
  text: string
): Promise<DecisionComment> {
  await delay(200);
  const idx = decisionsStore.findIndex((d) => d.id === decisionId);
  if (idx === -1) throw new Error('DECISION_NOT_FOUND');

  const newComment: DecisionComment = {
    id: `com_d_${Date.now()}`,
    author,
    role,
    text,
    createdAt: new Date().toISOString(),
  };

  decisionsStore[idx].comments.push(newComment);
  return newComment;
}

// ── SUBMIT DECISION APPROVAL ──
export async function submitDecisionApproval(
  decisionId: string,
  stepId: string,
  decision: 'Approved' | 'Rejected',
  comment?: string
): Promise<Decision> {
  await delay(300);
  const idx = decisionsStore.findIndex((d) => d.id === decisionId);
  if (idx === -1) throw new Error('DECISION_NOT_FOUND');

  const dec = decisionsStore[idx];
  const sIdx = dec.approvals.findIndex((s) => s.id === stepId);
  if (sIdx === -1) throw new Error('APPROVAL_STEP_NOT_FOUND');

  const updatedSteps = [...dec.approvals];
  updatedSteps[sIdx] = {
    ...updatedSteps[sIdx],
    decision,
    comment,
    date: new Date().toISOString(),
  };

  // Recalculate status
  let nextStatus = dec.status;
  const approvedCount = updatedSteps.filter((s) => s.decision === 'Approved').length;
  const rejectedCount = updatedSteps.filter((s) => s.decision === 'Rejected').length;

  if (rejectedCount > 0) {
    nextStatus = 'Rejected';
  } else if (approvedCount === updatedSteps.length) {
    nextStatus = 'Approved';
  } else {
    nextStatus = 'Approved'; // Remains active or review
  }

  const updatedDec: Decision = {
    ...dec,
    approvals: updatedSteps,
    status: nextStatus,
    lastUpdated: new Date().toISOString(),
  };

  decisionsStore[idx] = updatedDec;
  return updatedDec;
}

// ── DELETE DECISION ──
export async function deleteDecision(id: string): Promise<void> {
  await delay(200);
  decisionsStore = decisionsStore.filter((d) => d.id !== id);
}
