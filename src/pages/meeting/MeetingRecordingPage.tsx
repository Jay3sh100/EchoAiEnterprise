// ── Meeting Recording Page ───────────────────────────────────────────────────
// Route: /projects/:projectId/meetings/:meetingId/recording

import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  Info,
  AudioLines,
} from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';
import RecordingPlayer from '../../components/meeting/RecordingPlayer';

import { useAppData } from '../../hooks/useAppData';
import { getMeetingById } from '../../api/meetings';
import type { Meeting } from '../../types/meetings';

export default function MeetingRecordingPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId, meetingId } = useParams<{ projectId: string; meetingId: string }>();
  const navigate = useNavigate();

  const [meeting, setMeeting] = useState<Meeting | null>(null);
  const [loading, setLoading] = useState(true);

  // Load meeting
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

  const hasRecording = meeting.recordingStatus === 'Available' && meeting.recordingInfo;
  const recInfo = meeting.recordingInfo;

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}
    >
      <Sidebar org={MOCK_ORG} />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />

        <main className="flex-1 p-6 flex flex-col gap-6 max-w-4xl w-full mx-auto animate-fadeIn">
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
              <h2 className="text-xl font-bold tracking-tight">Audio Studio</h2>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Audio playback workspace for <strong>{meeting.title}</strong>.
              </p>
            </div>
          </div>

          {/* Grid Layout (Left: Wave Player, Right: Metadata spec cards) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Player Panel column */}
            <div className="md:col-span-2 flex flex-col gap-4">
              {hasRecording && recInfo ? (
                <RecordingPlayer
                  fileName={recInfo.fileName}
                  durationMinutes={meeting.actualDuration || meeting.expectedDuration}
                  onDownload={() => alert('Downloading audio file')}
                  onDelete={() => alert('To delete, use Danger Zone settings.')}
                />
              ) : (
                <div className="rounded-[var(--radius-lg)] border p-12 text-center" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                  <AudioLines size={40} className="mx-auto mb-3 opacity-30 text-[var(--color-warning)]" />
                  <h4 className="font-bold text-xs" style={{ color: 'var(--color-text-primary)' }}>Recording Missing</h4>
                  <p className="text-[10px] mt-1" style={{ color: 'var(--color-text-muted)' }}>Audio capture was not enabled or is still processing in transcription queues.</p>
                </div>
              )}
            </div>

            {/* Audio Metadata Panel column */}
            <div className="flex flex-col gap-4">
              <div
                className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-4"
                style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
              >
                <h3 className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5" style={{ color: 'var(--color-accent-teal)' }}>
                  <Info size={14} />
                  Specifications
                </h3>

                <div className="flex flex-col gap-3 text-xs leading-normal">
                  <div>
                    <span style={{ color: 'var(--color-text-muted)' }}>File Name</span>
                    <p className="font-semibold break-all mt-0.5" style={{ color: 'var(--color-text-primary)' }}>
                      {recInfo?.fileName || 'N/A'}
                    </p>
                  </div>

                  <div>
                    <span style={{ color: 'var(--color-text-muted)' }}>File Size</span>
                    <p className="font-semibold mt-0.5" style={{ color: 'var(--color-text-primary)' }}>
                      {recInfo?.fileSize || 'N/A'}
                    </p>
                  </div>

                  <div>
                    <span style={{ color: 'var(--color-text-muted)' }}>Audio Quality</span>
                    <p className="font-semibold mt-0.5" style={{ color: 'var(--color-text-primary)' }}>
                      {recInfo?.audioQuality || 'N/A'}
                    </p>
                  </div>

                  <div>
                    <span style={{ color: 'var(--color-text-muted)' }}>Recorded By</span>
                    <p className="font-semibold mt-0.5" style={{ color: 'var(--color-text-primary)' }}>
                      {recInfo?.recordedBy || 'N/A'}
                    </p>
                  </div>

                  <div>
                    <span style={{ color: 'var(--color-text-muted)' }}>Recording Source</span>
                    <p className="font-semibold mt-0.5" style={{ color: 'var(--color-text-primary)' }}>
                      {recInfo?.recordingSource || 'N/A'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Replace/Delete utilities cards */}
              <div
                className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-3"
                style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
              >
                <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
                  Recording Tools
                </h3>
                <Button variant="secondary" className="w-full text-xs font-semibold" onClick={() => alert('Replace recording triggered')}>
                  Replace Audio File
                </Button>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
