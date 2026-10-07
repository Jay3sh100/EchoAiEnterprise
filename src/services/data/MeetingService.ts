import { ApiClient } from '../api/apiClient';
import { SpeechService } from '../speech/SpeechService';
import { SpeechTranscript } from '../speech/SpeechProvider';

export interface MeetingModel {
  id: string;
  projectId: string;
  organizationId: string;
  title: string;
  date: string;
  time?: string;
  duration?: string;
  attendees?: string[];
  type?: string;
  status?: string;
  recordingStatus?: 'Available' | 'Processing' | 'Missing';
  transcript?: SpeechTranscript;
  recordingInfo?: {
    fileName: string;
    durationSeconds: number;
    recordingSource: string;
  };
}

let mockMeetingsStore: MeetingModel[] = [
  {
    id: 'mtg_101',
    projectId: 'prj_001',
    organizationId: 'org_echoai',
    title: 'Sprint 14 Architecture Sync & Scope Review',
    date: '2026-10-07',
    time: '10:00 AM',
    duration: '45 mins',
    attendees: ['Jessica PM', 'Mike Dev', 'Lisa QA', 'Sarah BA'],
    type: 'Sprint Planning',
    status: 'Completed',
    recordingStatus: 'Available',
    recordingInfo: {
      fileName: 'sprint_14_architecture_sync.mp3',
      durationSeconds: 2700,
      recordingSource: 'Zoom Integration',
    },
    transcript: {
      id: 'tr_101',
      text: 'Discussion focused on refund API contracts, idempotency keys, and release confidence metrics.',
      provider: 'ElevenLabs Speech-to-Text',
      createdAt: '2026-10-07T10:45:00Z',
    },
  },
];

export class MeetingService {
  public static async getMeetings(projectId?: string, organizationId?: string): Promise<MeetingModel[]> {
    try {
      const query = projectId ? `?projectId=${projectId}` : organizationId ? `?organizationId=${organizationId}` : '';
      return await ApiClient.get<MeetingModel[]>(`/meetings${query}`);
    } catch {
      if (projectId) {
        return mockMeetingsStore.filter(m => m.projectId === projectId);
      }
      return mockMeetingsStore;
    }
  }

  public static async getMeetingById(id: string): Promise<MeetingModel | null> {
    try {
      return await ApiClient.get<MeetingModel>(`/meetings/${id}`);
    } catch {
      return mockMeetingsStore.find(m => m.id === id) || null;
    }
  }

  public static async transcribeMeetingAudio(meetingId: string, audio: Blob | File | string, providerId?: string): Promise<SpeechTranscript> {
    const transcript = await SpeechService.transcribe(audio, providerId);

    try {
      await ApiClient.post(`/meetings/${meetingId}/transcript`, { transcript });
    } catch {
      const idx = mockMeetingsStore.findIndex(m => m.id === meetingId);
      if (idx !== -1) {
        mockMeetingsStore[idx].transcript = transcript;
        mockMeetingsStore[idx].recordingStatus = 'Available';
      }
    }

    return transcript;
  }
}
