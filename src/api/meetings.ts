// ── Mock API — Meeting Intelligence ──────────────────────────────────────────
import type {
  Meeting,
  CreateMeetingPayload,
  MeetingType,
} from '../types/meetings';
import { AiRuntime } from '../services/ai/AiRuntime';

let meetingsStore: Meeting[] = [];

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export interface ListMeetingsFilters {
  search?: string;
  status?: string;
  recordingStatus?: string;
  aiStatus?: string;
  meetingType?: string;
  sortBy?: 'title' | 'date' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
}

// ── GET MEETINGS FOR PROJECT ──
export async function getMeetings(
  projectId: string,
  filters: ListMeetingsFilters = {},
): Promise<Meeting[]> {
  await delay(300);

  let filtered = meetingsStore.filter((m) => m.projectId === projectId);

  if (filters.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.owner.toLowerCase().includes(q),
    );
  }

  if (filters.status) {
    filtered = filtered.filter((m) => m.status === filters.status);
  }

  if (filters.recordingStatus) {
    filtered = filtered.filter((m) => m.recordingStatus === filters.recordingStatus);
  }

  if (filters.aiStatus) {
    filtered = filtered.filter((m) => m.aiStatus === filters.aiStatus);
  }

  if (filters.meetingType) {
    filtered = filtered.filter((m) => m.meetingType === filters.meetingType);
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

// ── GET MEETING BY ID ──
export async function getMeetingById(meetingId: string): Promise<Meeting | null> {
  await delay(200);
  const found = meetingsStore.find((m) => m.id === meetingId);
  return found ? JSON.parse(JSON.stringify(found)) : null;
}

// ── CREATE MEETING ──
export async function createMeeting(
  projectId: string,
  payload: CreateMeetingPayload,
): Promise<Meeting> {
  await delay(500);

  const now = new Date().toISOString();
  const newMeeting: Meeting = {
    id: `mtg_${Date.now()}`,
    projectId,
    title: payload.title,
    description: payload.description,
    agenda: payload.agenda,
    meetingType: payload.meetingType,
    status: 'Upcoming',
    date: payload.date,
    time: payload.time,
    expectedDuration: payload.expectedDuration,
    meetingLink: payload.meetingLink,
    platform: payload.platform,
    owner: payload.owner || 'Sarah Connor',
    participantsCount: payload.participants.length,
    recordingStatus: payload.enableRecording ? 'Recording' : 'Missing',
    transcriptStatus: payload.generateTranscript ? 'Processing' : 'Missing',
    aiStatus: payload.enableAi ? 'Processing' : 'Pending',
    participants: payload.participants.map((p, idx) => ({
      id: `p_new_${idx}`,
      name: p.name,
      role: p.role,
    })),
    timeline: [
      { id: `t_new_1`, timestamp: '00:00', type: 'start', message: 'Meeting scheduled.' },
    ],
    createdAt: now,
    updatedAt: now,
  };

  meetingsStore.unshift(newMeeting);
  return newMeeting;
}

// ── DUPLICATE MEETING ──
export async function duplicateMeeting(meetingId: string): Promise<Meeting> {
  await delay(400);
  const found = meetingsStore.find((m) => m.id === meetingId);
  if (!found) throw new Error('MEETING_NOT_FOUND');

  const now = new Date().toISOString();
  const dup: Meeting = {
    ...JSON.parse(JSON.stringify(found)),
    id: `mtg_${Date.now()}`,
    title: `${found.title} (Copy)`,
    status: 'Upcoming',
    recordingStatus: 'Missing',
    transcriptStatus: 'Missing',
    aiStatus: 'Pending',
    recordingInfo: undefined,
    timeline: [
      { id: `t_dup_1`, timestamp: '00:00', type: 'start', message: 'Meeting duplicated.' },
    ],
    createdAt: now,
    updatedAt: now,
  };

  meetingsStore.unshift(dup);
  return dup;
}

// ── UPDATE MEETING ──
export async function updateMeeting(
  meetingId: string,
  payload: Partial<Meeting>,
): Promise<Meeting> {
  await delay(300);
  const idx = meetingsStore.findIndex((m) => m.id === meetingId);
  if (idx === -1) throw new Error('MEETING_NOT_FOUND');

  meetingsStore[idx] = {
    ...meetingsStore[idx],
    ...payload,
    updatedAt: new Date().toISOString(),
  };

  return meetingsStore[idx];
}

// ── DELETE MEETING ──
export async function deleteMeeting(meetingId: string): Promise<void> {
  await delay(300);
  meetingsStore = meetingsStore.filter((m) => m.id !== meetingId);
}

// ── IMPORT MEETING ──
export async function importMeeting(
  projectId: string,
  title: string,
  meetingType: MeetingType,
  fileName: string,
  fileSize: string
): Promise<Meeting> {
    await new Promise(r => setTimeout(r, 200));
    throw new Error(`AI Error: ${null.message}`);
}
