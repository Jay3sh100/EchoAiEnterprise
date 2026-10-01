// ── Meeting Transcript Page ──────────────────────────────────────────────────
// Route: /projects/:projectId/meetings/:meetingId/transcript

import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  MessageSquare,
  ChevronLeft,
  BookOpen,
  Info,
} from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';
import TranscriptViewer from '../../components/meeting/TranscriptViewer';

import { useAppData } from '../../hooks/useAppData';
import { getMeetingById } from '../../api/meetings';
import type { Meeting } from '../../types/meetings';

export default function MeetingTranscriptPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId, meetingId } = useParams<{ projectId: string; meetingId: string }>();
  const navigate = useNavigate();

  const [meeting, setMeeting] = useState<Meeting | null>(null);
  const [loading, setLoading] = useState(true);

  // Load meeting details
  const fetchMeetingDetails = useCallback(async () => {
    if (!meetingId) return;
    setLoading(true);
    try {
      const res = await getMeetingById(meetingId);
      setMeeting(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [meetingId]);

  useEffect(() => {
    fetchMeetingDetails();
  }, [fetchMeetingDetails]);

  if (loading) {
    return (
      <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)' }}>
        <Sidebar org={MOCK_ORG} />
        <div className="flex-1 flex flex-col h-screen overflow-y-auto">
          <DashboardHeader org={MOCK_ORG} />
          <div className="flex-1 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border-4 border-[var(--color-accent-teal)]/20 border-t-[var(--color-accent-teal)] animate-spin" />
          </div>
        </div>
      </div>
    );
  }

  if (!meeting) {
    return (
      <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)' }}>
        <Sidebar org={MOCK_ORG} />
        <div className="flex-1 flex flex-col h-screen overflow-y-auto">
          <DashboardHeader org={MOCK_ORG} />
          <main className="flex-1 flex items-center justify-center p-6 text-center">
            <h2 className="text-xl font-bold">Meeting Not Found</h2>
            <Button variant="primary" className="mt-4" onClick={() => navigate(`/projects/${projectId}/meetings`)}>
              Back to Meetings
            </Button>
          </main>
        </div>
      </div>
    );
  }

  const hasTranscript = meeting.transcriptStatus === 'Available' && meeting.transcript;

  // Calculate statistics
  const wordCount = hasTranscript
    ? meeting.transcript!.reduce((acc, u) => acc + u.text.split(' ').length, 0)
    : 0;

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}
    >
      <Sidebar org={MOCK_ORG} />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />

        <main className="flex-1 p-6 flex flex-col gap-6 max-w-5xl w-full mx-auto animate-fadeIn">
          {/* Header row navigation */}
          <div className="flex items-center gap-3 border-b pb-4" style={{ borderColor: 'var(--color-border)' }}>
            <Button
              id="btn-back-to-cockpit"
              variant="ghost"
              size="sm"
              icon={<ChevronLeft size={14} />}
              onClick={() => navigate(`/projects/${projectId}/meetings/${meeting.id}`)}
            >
              Back to Details
            </Button>
            <div className="h-6 w-px" style={{ background: 'var(--color-border)' }} />
            <div>
              <h2 className="text-xl font-bold tracking-tight">Speech Transcript Studio</h2>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Explore utterances and speaker breakdown stats for <strong>{meeting.title}</strong>.
              </p>
            </div>
          </div>

          {/* Grid Layout (Left: Transcript utterances list, Right: Metadata metrics) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Utterance list column */}
            <div className="md:col-span-2 flex flex-col gap-4">
              {hasTranscript ? (
                <TranscriptViewer
                  transcript={meeting.transcript!}
                  onPlayTimestamp={(timestamp) => alert(`Jumping playback scrubber to timestamp: ${timestamp}`)}
                />
              ) : (
                <div className="rounded-[var(--radius-lg)] border p-12 text-center" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                  <MessageSquare size={36} className="mx-auto mb-2 opacity-30" />
                  <h4 className="font-bold text-xs" style={{ color: 'var(--color-text-primary)' }}>Transcript Missing</h4>
                  <p className="text-[10px] mt-1" style={{ color: 'var(--color-text-muted)' }}>We are currently waiting for transcription triggers or audio processing queues.</p>
                </div>
              )}
            </div>

            {/* Diagnostics Stats column */}
            <div className="flex flex-col gap-4">
              <div
                className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-4"
                style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
              >
                <h3 className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5" style={{ color: 'var(--color-accent-teal)' }}>
                  <BookOpen size={14} />
                  Metadata & Stats
                </h3>

                <div className="flex flex-col gap-3 text-xs leading-normal">
                  <div>
                    <span style={{ color: 'var(--color-text-muted)' }}>Word Count</span>
                    <p className="font-semibold mt-0.5" style={{ color: 'var(--color-text-primary)' }}>
                      {wordCount.toLocaleString()} Words
                    </p>
                  </div>

                  <div>
                    <span style={{ color: 'var(--color-text-muted)' }}>Language Detected</span>
                    <p className="font-semibold mt-0.5" style={{ color: 'var(--color-text-primary)' }}>
                      English (US)
                    </p>
                  </div>

                  <div>
                    <span style={{ color: 'var(--color-text-muted)' }}>AI Summary Status</span>
                    <p className="font-semibold mt-0.5" style={{ color: 'var(--color-text-primary)' }}>
                      {meeting.aiStatus}
                    </p>
                  </div>

                  <div>
                    <span style={{ color: 'var(--color-text-muted)' }}>Speech-to-Text Engine</span>
                    <p className="font-semibold mt-0.5" style={{ color: 'var(--color-text-primary)' }}>
                      Whisper Large v3 (OpenAI)
                    </p>
                  </div>
                </div>
              </div>

              {/* Tips banner card */}
              <div
                className="p-4 rounded-[var(--radius-md)] border flex gap-2 text-xs leading-normal"
                style={{ background: 'var(--color-accent-teal)/5'.replace('/5', '0d'), borderColor: 'var(--color-accent-teal)/20'.replace('/20', '33') }}
              >
                <Info size={14} className="shrink-0 mt-0.5 text-[var(--color-accent-teal)]" />
                <p style={{ color: 'var(--color-text-secondary)' }}>
                  Clicking the blue timestamps next to speakers will automatically align the audio playback scrubber.
                </p>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
