// ── Mock API — Meeting Intelligence ──────────────────────────────────────────
import type {
  Meeting,
  CreateMeetingPayload,
  MeetingType,
} from '../types/meetings';
import { AiRuntime } from '../services/ai/AiRuntime';

const DEFAULT_MEETINGS: Meeting[] = [
  {
    id: 'mtg_101',
    projectId: 'prj_001',
    title: 'Sprint 14 Architecture Sync & Scope Review',
    description: 'Review system architecture, payment refund API contracts, and QA test plan for Sprint 14.',
    agenda: '1. Payment API Contracts\n2. Idempotency Keys\n3. Release Confidence Metrics',
    meetingType: 'Sprint Planning',
    status: 'Upcoming',
    date: '2026-10-07',
    time: '10:00 AM',
    expectedDuration: 45,
    actualDuration: 45,
    platform: 'Zoom',
    owner: 'Sarah Connor (BA)',
    participantsCount: 4,
    recordingStatus: 'Missing',
    transcriptStatus: 'Missing',
    aiStatus: 'Pending',
    participants: [
      { id: 'p1', name: 'Sarah Connor', role: 'Business Analyst', speakingTime: 300 },
      { id: 'p2', name: 'Mike Johnson', role: 'Lead Developer', speakingTime: 450 },
      { id: 'p3', name: 'Lisa Chen', role: 'QA Lead', speakingTime: 200 },
      { id: 'p4', name: 'Jessica Miller', role: 'Product Manager', speakingTime: 150 },
    ],
    timeline: [
      { id: 't1', timestamp: '00:00', type: 'start', message: 'Meeting started by Sarah Connor.' },
    ],
    createdAt: '2026-10-07T09:00:00Z',
    updatedAt: '2026-10-07T09:00:00Z',
  },
  {
    id: 'mtg_102',
    projectId: 'prj_001',
    title: 'Client Stakeholder Requirements Gathering',
    description: 'Initial discovery call with Acme Corp to capture functional requirements.',
    agenda: '1. User Roles\n2. Security Requirements\n3. Integration Scope',
    meetingType: 'Client',
    status: 'Completed',
    date: '2026-10-06',
    time: '02:00 PM',
    expectedDuration: 60,
    actualDuration: 55,
    platform: 'Google Meet',
    owner: 'Sarah Connor (BA)',
    participantsCount: 3,
    recordingStatus: 'Available',
    transcriptStatus: 'Available',
    aiStatus: 'Completed',
    recordingInfo: {
      fileName: 'acme_corp_discovery.mp3',
      fileSize: '14.2 MB',
      audioQuality: 'HD Stereo',
      recordedBy: 'Sarah Connor',
      uploadedBy: 'Sarah Connor',
      recordingSource: 'Google Meet',
    },
    participants: [
      { id: 'p10', name: 'Sarah Connor', role: 'Business Analyst', speakingTime: 600 },
      { id: 'p11', name: 'David Smith', role: 'Client Executive', speakingTime: 800 },
      { id: 'p12', name: 'Emma Davis', role: 'Product Owner', speakingTime: 400 },
    ],
    timeline: [
      { id: 't10', timestamp: '00:00', type: 'start', message: 'Discovery call initiated.' },
    ],
    createdAt: '2026-10-06T14:00:00Z',
    updatedAt: '2026-10-06T15:00:00Z',
  }
];

function loadMeetingsStore(): Meeting[] {
  try {
    const saved = localStorage.getItem('echoai_meetings_store');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {}
  return DEFAULT_MEETINGS;
}

function saveMeetingsStore(meetings: Meeting[]) {
  meetingsStore = meetings;
  try {
    localStorage.setItem('echoai_meetings_store', JSON.stringify(meetings));
  } catch {}
}

let meetingsStore: Meeting[] = loadMeetingsStore();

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
  saveMeetingsStore(meetingsStore);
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
  saveMeetingsStore(meetingsStore);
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

  saveMeetingsStore(meetingsStore);
  return meetingsStore[idx];
}

// ── DELETE MEETING ──
export async function deleteMeeting(meetingId: string): Promise<void> {
  await delay(300);
  meetingsStore = meetingsStore.filter((m) => m.id !== meetingId);
  saveMeetingsStore(meetingsStore);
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
    throw new Error(`AI Error: ${('error')}`);
}
