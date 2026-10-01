// ── Meeting Intelligence Types ────────────────────────────────────────────────

export type MeetingType =
  | 'Client'
  | 'Sprint Planning'
  | 'Daily Stand-up'
  | 'Retrospective'
  | 'Backlog Grooming'
  | 'Demo'
  | 'Internal'
  | 'One-on-One';

export type MeetingStatus = 'Upcoming' | 'Completed' | 'Cancelled';
export type RecordingStatus = 'Available' | 'Missing' | 'Recording';
export type TranscriptStatus = 'Available' | 'Missing' | 'Processing';
export type AiStatus = 'Pending' | 'Processing' | 'Completed';

export interface MeetingParticipant {
  id: string;
  name: string;
  avatar?: string;
  role: string;
  joinedTime?: string;
  leftTime?: string;
  speakingTime?: number; // In seconds
}

export interface MeetingTimelineItem {
  id: string;
  timestamp: string; // MM:SS format
  type: 'start' | 'speaker_change' | 'discussion' | 'end';
  message: string;
}

export interface TranscriptUtterance {
  id: string;
  speaker: string;
  text: string;
  timestamp: string; // MM:SS or HH:MM:SS format
  confidence: number; // 0-1 confidence score
}

export interface MeetingRecordingInfo {
  fileName: string;
  fileSize: string;
  audioQuality: string;
  recordedBy: string;
  uploadedBy: string;
  recordingSource: string;
}

export interface Meeting {
  id: string;
  projectId: string;
  title: string;
  description: string;
  agenda: string;
  meetingType: MeetingType;
  status: MeetingStatus;
  date: string;
  time: string;
  expectedDuration: number; // In minutes
  actualDuration?: number; // In minutes
  meetingLink?: string;
  platform: 'Google Meet' | 'Microsoft Teams' | 'Zoom' | 'In Person';
  owner: string;
  participantsCount: number;

  // Status flags
  recordingStatus: RecordingStatus;
  transcriptStatus: TranscriptStatus;
  aiStatus: AiStatus;

  // Recording Info
  recordingInfo?: MeetingRecordingInfo;

  // Child collections
  participants: MeetingParticipant[];
  timeline: MeetingTimelineItem[];
  transcript?: TranscriptUtterance[];
  aiSummary?: {
    overview: string;
    keyPoints: string[];
    actionItems: { assignee: string; task: string; dueDate?: string }[];
  };

  createdAt: string;
  updatedAt: string;
}

export interface CreateMeetingPayload {
  title: string;
  meetingType: MeetingType;
  description: string;
  agenda: string;
  date: string;
  time: string;
  expectedDuration: number;
  meetingLink?: string;
  platform: 'Google Meet' | 'Microsoft Teams' | 'Zoom' | 'In Person';
  owner: string;
  participants: { name: string; role: string }[];
  enableRecording: boolean;
  enableAi: boolean;
  generateTranscript: boolean;
  generateSummary: boolean;
  generateActionItems: boolean;
}
