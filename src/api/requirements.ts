import type {
  Requirement,
  RequirementChangeRequest,
  RequirementComment,
} from '../types/requirements';
import { AiRuntime } from '../services/ai/AiRuntime';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock Requirements Store database
let requirementsStore: Requirement[] = [];

// Mock Change Requests Store Database
let changeRequestsStore: RequirementChangeRequest[] = [];

export interface ListRequirementsFilters {
  search?: string;
  status?: string;
  priority?: string;
  type?: string;
  source?: string;
  sprint?: string;
  sortBy?: 'id' | 'title' | 'priority' | 'status' | 'lastUpdated' | 'version';
  sortOrder?: 'asc' | 'desc';
}

// ── GET REQUIREMENTS ──
export async function getRequirements(
  projectId: string,
  filters: ListRequirementsFilters = {}
): Promise<Requirement[]> {
  await delay(300);
  let filtered = requirementsStore.filter((r) => r.projectId === projectId);

  if (filters.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter(
      (r) =>
        r.id.toLowerCase().includes(q) ||
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.owner.toLowerCase().includes(q)
    );
  }

  if (filters.status) {
    filtered = filtered.filter((r) => r.status === filters.status);
  }

  if (filters.priority) {
    filtered = filtered.filter((r) => r.priority === filters.priority);
  }

  if (filters.type) {
    filtered = filtered.filter((r) => r.type === filters.type);
  }

  if (filters.source) {
    filtered = filtered.filter((r) => r.source === filters.source);
  }

  if (filters.sprint) {
    filtered = filtered.filter((r) => r.sprint === filters.sprint);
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

// ── GET REQUIREMENT BY ID ──
export async function getRequirementById(id: string): Promise<Requirement | null> {
  await delay(200);
  const found = requirementsStore.find((r) => r.id === id);
  return found ? JSON.parse(JSON.stringify(found)) : null;
}

// ── CREATE REQUIREMENT ──
export async function createRequirement(
  projectId: string,
  payload: Partial<Requirement>
): Promise<Requirement> {
  await delay(400);
  const now = new Date().toISOString();

  const nextId = `REQ-${100 + requirementsStore.length + 1}`;
  const newReq: Requirement = {
    id: nextId,
    projectId,
    title: payload.title || 'Untitled Requirement',
    description: payload.description || '',
    type: payload.type || 'Functional',
    status: 'Draft',
    priority: payload.priority || 'Medium',
    source: payload.source || 'Manual',
    owner: payload.owner || 'Sarah Connor',
    sprint: payload.sprint || 'Sprint 24',
    release: payload.release || 'v2.4.0',
    version: 'v1.0.0',
    createdAt: now,
    lastUpdated: now,
    aiConfidence: payload.aiConfidence || 0.90,
    businessValue: payload.businessValue || '',
    acceptanceCriteria: payload.acceptanceCriteria || [],
    successMetrics: payload.successMetrics || [],
    complexity: payload.complexity || 'Medium',
    storyPoints: payload.storyPoints || 3,
    versions: [
      {
        versionNumber: 'v1.0.0',
        createdAt: now,
        createdBy: payload.owner || 'Sarah Connor',
        reason: 'Initial Requirement Formulation',
        content: payload.description || '',
      },
    ],
    comments: [],
    approvals: [
      { id: `ap_c_1`, role: 'Business Analyst', name: 'Marcus Webb', decision: 'Pending' },
      { id: `ap_c_2`, role: 'Product Manager', name: 'Sarah Connor', decision: 'Pending' },
      { id: `ap_c_3`, role: 'Client', name: 'Bruce Wayne', decision: 'Pending' },
      { id: `ap_c_4`, role: 'Project Manager', name: 'Diana Prince', decision: 'Pending' },
    ],
    linkedData: payload.linkedData || {},
    aiInsights: payload.aiInsights || {
      generatedFrom: { type: 'Manual', sourceTitle: 'User Creator Form' },
      missingInfo: ['Add detailed testing setups.'],
      potentialRisks: ['Complexity values might be underestimated.'],
      improvements: ['Break requirement down into smaller sub-tasks.'],
      similarRequirements: [],
    },
    aiSuggestions: payload.aiSuggestions || {
      betterTitle: payload.title || 'Refined Specification',
      improvedDescription: payload.description || '',
      missingCriteria: ['Requirement criteria checks.'],
      edgeCases: ['Boundary condition parameters.'],
      assumptions: ['Standard operating system parameters.'],
      technicalConcerns: ['Performance latency parameters.'],
      businessConcerns: ['Operational guidelines.'],
      securityConcerns: ['Data encryption parameters.'],
      complianceConcerns: ['Compliance audit standards.'],
      testingRecommendations: ['Unit tests and manual verification.'],
      estimatedEffort: 'Small (1-3 pts)',
    },
  };

  requirementsStore.unshift(newReq);
  return newReq;
}

// ── UPDATE REQUIREMENT ──
export async function updateRequirement(
  id: string,
  payload: Partial<Requirement>,
  changeReason: string = 'Requirement parameters updated'
): Promise<Requirement> {
  await delay(300);
  const idx = requirementsStore.findIndex((r) => r.id === id);
  if (idx === -1) throw new Error('REQUIREMENT_NOT_FOUND');

  const current = requirementsStore[idx];
  const now = new Date().toISOString();

  let nextDescription = payload.description !== undefined ? payload.description : current.description;
  let nextVersions = [...current.versions];
  let nextVersionString = current.version;

  if (payload.description !== undefined && payload.description !== current.description) {
    const parts = current.version.replace('v', '').split('.');
    const patch = parseInt(parts[2]) + 1;
    nextVersionString = `v${parts[0]}.${parts[1]}.${patch}`;

    nextVersions.push({
      versionNumber: nextVersionString,
      createdAt: now,
      createdBy: payload.owner || current.owner,
      reason: changeReason,
      content: nextDescription,
    });
  }

  const updatedReq: Requirement = {
    ...current,
    ...payload,
    description: nextDescription,
    version: nextVersionString,
    versions: nextVersions,
    lastUpdated: now,
  };

  requirementsStore[idx] = updatedReq;
  return updatedReq;
}

// ── RESTORE REQUIREMENT VERSION ──
export async function restoreRequirementVersion(
  id: string,
  versionNumber: string
): Promise<Requirement> {
  await delay(300);
  const idx = requirementsStore.findIndex((r) => r.id === id);
  if (idx === -1) throw new Error('REQUIREMENT_NOT_FOUND');

  const req = requirementsStore[idx];
  const foundVersion = req.versions.find((v) => v.versionNumber === versionNumber);
  if (!foundVersion) throw new Error('VERSION_NOT_FOUND');

  return updateRequirement(
    id,
    { description: foundVersion.content },
    `Restored version ${versionNumber}`
  );
}

// ── ADD REQUIREMENT COMMENT ──
export async function addRequirementComment(
  requirementId: string,
  author: string,
  role: string,
  text: string
): Promise<RequirementComment> {
  await delay(200);
  const idx = requirementsStore.findIndex((r) => r.id === requirementId);
  if (idx === -1) throw new Error('REQUIREMENT_NOT_FOUND');

  const newComment: RequirementComment = {
    id: `com_${Date.now()}`,
    author,
    role,
    text,
    createdAt: new Date().toISOString(),
  };

  requirementsStore[idx].comments.push(newComment);
  return newComment;
}

// ── SUBMIT APPROVAL SIGN ──
export async function submitRequirementApproval(
  requirementId: string,
  stepId: string,
  decision: 'Approved' | 'Rejected',
  comment?: string
): Promise<Requirement> {
  await delay(300);
  const idx = requirementsStore.findIndex((r) => r.id === requirementId);
  if (idx === -1) throw new Error('REQUIREMENT_NOT_FOUND');

  const req = requirementsStore[idx];
  const sIdx = req.approvals.findIndex((s) => s.id === stepId);
  if (sIdx === -1) throw new Error('APPROVAL_STEP_NOT_FOUND');

  const updatedSteps = [...req.approvals];
  updatedSteps[sIdx] = {
    ...updatedSteps[sIdx],
    decision,
    comment,
    date: new Date().toISOString(),
  };

  // Recalculate status
  let nextStatus = req.status;
  const approvedCount = updatedSteps.filter((s) => s.decision === 'Approved').length;
  const rejectedCount = updatedSteps.filter((s) => s.decision === 'Rejected').length;

  if (rejectedCount > 0) {
    nextStatus = 'Rejected';
  } else if (approvedCount === updatedSteps.length) {
    nextStatus = 'Approved';
  } else {
    nextStatus = 'Review';
  }

  const updatedReq: Requirement = {
    ...req,
    approvals: updatedSteps,
    status: nextStatus,
    lastUpdated: new Date().toISOString(),
  };

  requirementsStore[idx] = updatedReq;
  return updatedReq;
}

// ── GET CHANGE REQUESTS ──
export async function getChangeRequests(projectId: string): Promise<RequirementChangeRequest[]> {
  await delay(200);
  return changeRequestsStore.filter((cr) => cr.projectId === projectId);
}

// ── PROCESS CHANGE REQUEST WORKFLOWS ──
export async function acceptChangeRequest(changeRequestId: string): Promise<RequirementChangeRequest> {
    await new Promise(r => setTimeout(r, 200));
    throw new Error(`AI Error: ${null.message}`);
}

export async function rejectChangeRequest(changeRequestId: string): Promise<RequirementChangeRequest> {
  await delay(200);
  const idx = changeRequestsStore.findIndex((cr) => cr.id === changeRequestId);
  if (idx === -1) throw new Error('CHANGE_REQUEST_NOT_FOUND');

  changeRequestsStore[idx].status = 'Rejected';
  return changeRequestsStore[idx];
}

export async function reviewChangeRequest(changeRequestId: string): Promise<RequirementChangeRequest> {
  await delay(200);
  const idx = changeRequestsStore.findIndex((cr) => cr.id === changeRequestId);
  if (idx === -1) throw new Error('CHANGE_REQUEST_NOT_FOUND');

  changeRequestsStore[idx].status = 'Reviewed';
  return changeRequestsStore[idx];
}

// ── DELETE REQUIREMENT ──
export async function deleteRequirement(id: string): Promise<void> {
  await delay(200);
  requirementsStore = requirementsStore.filter((r) => r.id !== id);
}

// ── DUPLICATE REQUIREMENT ──
export async function duplicateRequirement(id: string): Promise<Requirement> {
  await delay(300);
  const found = requirementsStore.find((r) => r.id === id);
  if (!found) throw new Error('REQUIREMENT_NOT_FOUND');

  const now = new Date().toISOString();
  const dupReq: Requirement = {
    ...JSON.parse(JSON.stringify(found)),
    id: `REQ-${Date.now().toString().slice(-3)}`,
    title: `${found.title} (Copy)`,
    status: 'Draft',
    version: 'v1.0.0',
    createdAt: now,
    lastUpdated: now,
    versions: [
      {
        versionNumber: 'v1.0.0',
        createdAt: now,
        createdBy: found.owner,
        reason: 'Duplicated from existing requirement',
        content: found.description,
      },
    ],
    approvals: found.approvals.map((s) => ({
      ...s,
      decision: 'Pending',
      comment: undefined,
      date: undefined,
    })),
    comments: [],
  };

  requirementsStore.unshift(dupReq);
  return dupReq;
}
