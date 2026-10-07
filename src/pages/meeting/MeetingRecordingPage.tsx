// ── Meeting Recording Page ───────────────────────────────────────────────────
// Route: /projects/:projectId/meetings/:meetingId/recording

import { useEffect, useState, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  Info,
  AudioLines,
  BrainCircuit,
  Upload,
  CheckCircle2,
  AlertCircle,
  FileText,
  Trash2
} from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';
import RecordingPlayer from '../../components/meeting/RecordingPlayer';
import LiveAudioRecorder from '../../components/meeting/LiveAudioRecorder';

import { useAppData } from '../../hooks/useAppData';
import { getMeetingById, updateMeeting } from '../../api/meetings';
import type { Meeting } from '../../types/meetings';
import { SpeechService } from '../../services/speech/SpeechService';
import { SpeechTranscript } from '../../services/speech/SpeechProvider';

export default function MeetingRecordingPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId, meetingId } = useParams<{ projectId: string; meetingId: string }>();
  const navigate = useNavigate();

  const [meeting, setMeeting] = useState<Meeting | null>(null);
  const [loading, setLoading] = useState(true);
  const [transcribing, setTranscribing] = useState(false);
  const [transcript, setTranscript] = useState<SpeechTranscript | null>(null);
  const [transcribeError, setTranscribeError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load meeting & existing transcript
  const fetchMeetingDetails = useCallback(async () => {
    if (!meetingId) return;
    setLoading(true);
    try {
      const res = await getMeetingById(meetingId);
      setMeeting(res);
      if (res && res.transcript && res.transcript.length > 0) {
        setTranscript({
          id: `tr_${res.id}`,
          text: res.transcript.map(t => `${t.speaker}: ${t.text}`).join('\n'),
          utterances: res.transcript.map(t => ({
            speaker: t.speaker,
            text: t.text,
            start: 0,
            end: 0
          })),
          provider: 'ElevenLabs',
          createdAt: res.updatedAt || new Date().toISOString()
        });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [meetingId]);

  useEffect(() => {
    fetchMeetingDetails();
  }, [fetchMeetingDetails]);

  const handleTranscribeFile = async (file: File) => {
    setTranscribing(true);
    setTranscribeError(null);
    try {
      const result = await SpeechService.transcribe(file);
      setTranscript(result);

      // Persist transcript against meeting record
      if (meetingId && meeting) {
        const formattedUtterances = (result.utterances || []).map((u, i) => ({
          id: `u_${i}_${Date.now()}`,
          speaker: u.speaker || `Speaker ${i + 1}`,
          text: u.text,
          timestamp: `${Math.floor((u.start || 0) / 60).toString().padStart(2, '0')}:${Math.floor((u.start || 0) % 60).toString().padStart(2, '0')}`,
          confidence: 0.96,
        }));

        const updatedMeeting = await updateMeeting(meetingId, {
          recordingStatus: 'Available',
          transcriptStatus: 'Available',
          recordingInfo: {
            fileName: file.name,
            fileSize: `${(file.size / 1024).toFixed(1)} KB`,
            audioQuality: 'Stereo HD',
            recordedBy: meeting.owner || 'Business Analyst',
            uploadedBy: meeting.owner || 'Business Analyst',
            recordingSource: 'Live Audio Studio (ElevenLabs)',
          },
          transcript: formattedUtterances,
        });

        setMeeting(updatedMeeting);
      }
    } catch (err: any) {
      setTranscribeError(err.message || 'Speech-to-text transcription failed.');
      throw err; // Re-throw so LiveAudioRecorder shows retry state
    } finally {
      setTranscribing(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleTranscribeFile(file);
    }
  };

  const handleDeleteRecording = async () => {
    if (!meetingId || !meeting) return;
    if (confirm('Are you sure you want to delete this recording and its transcript? This action cannot be undone.')) {
      setLoading(true);
      try {
        const updatedMeeting = await updateMeeting(meetingId, {
          recordingStatus: 'Missing',
          transcriptStatus: 'Missing',
          recordingInfo: undefined,
          transcript: [],
        });
        setMeeting(updatedMeeting);
        setTranscript(null);
        setTranscribeError(null);
      } catch (e) {
        console.error('Failed to delete recording:', e);
      } finally {
        setLoading(false);
      }
    }
  };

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
  const activeProvider = SpeechService.getActiveProviderId();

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
              <h2 className="text-xl font-bold tracking-tight">Audio Studio & STT</h2>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Audio playback & ElevenLabs transcription workspace for <strong>{meeting.title}</strong>.
              </p>
            </div>
          </div>

          {/* Grid Layout (Left: Wave Player, Right: Metadata spec cards) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Player Panel column */}
            <div className="md:col-span-2 flex flex-col gap-4">
              {/* Live Microphone Recording Widget */}
              <LiveAudioRecorder
                onTranscribe={handleTranscribeFile}
                isTranscribing={transcribing}
                onDeleteRecording={handleDeleteRecording}
              />

              {hasRecording && recInfo ? (
                <RecordingPlayer
                  fileName={recInfo.fileName}
                  durationMinutes={meeting.actualDuration || meeting.expectedDuration}
                  onDownload={() => alert('Downloading audio file')}
                  onDelete={handleDeleteRecording}
                />
              ) : null}

              {/* Transcript Output Card */}
              {transcript && (
                <div className="rounded-[var(--radius-lg)] border p-5 bg-[var(--color-bg-card)] flex flex-col gap-3" style={{ borderColor: 'var(--color-accent-teal)/40' }}>
                  <div className="flex justify-between items-center border-b pb-2" style={{ borderColor: 'var(--color-border)' }}>
                    <h4 className="font-bold text-sm text-[var(--color-accent-teal)] flex items-center gap-2">
                      <BrainCircuit size={16} /> Speech Transcript ({transcript.provider})
                    </h4>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-rose-400 hover:bg-rose-500/10 text-xs py-0.5 px-2"
                        icon={<Trash2 size={12} />}
                        onClick={handleDeleteRecording}
                      >
                        Delete Transcript
                      </Button>
                      <span className="text-[10px] uppercase font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded">
                        Transcribed
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-[var(--color-text-primary)] leading-relaxed bg-[var(--color-bg-secondary)] p-3 rounded border" style={{ borderColor: 'var(--color-border)' }}>
                    {transcript.text}
                  </p>
                  {transcript.utterances && (
                    <div className="flex flex-col gap-2 mt-2">
                      <h5 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Speaker Breakdown</h5>
                      {transcript.utterances.map((u, i) => (
                        <div key={i} className="text-xs p-2 rounded bg-[var(--color-bg-primary)] border" style={{ borderColor: 'var(--color-border)' }}>
                          <span className="font-bold text-[var(--color-accent-violet)]">{u.speaker || 'Speaker'}: </span>
                          <span className="text-[var(--color-text-secondary)]">{u.text}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {transcribeError && (
                <div className="p-4 rounded-[var(--radius-md)] bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs flex items-center gap-2">
                  <AlertCircle size={16} />
                  <span>{transcribeError}</span>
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
                    <span style={{ color: 'var(--color-text-muted)' }}>STT Provider</span>
                    <p className="font-semibold capitalize mt-0.5" style={{ color: 'var(--color-accent-violet)' }}>
                      {activeProvider}
                    </p>
                  </div>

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
                </div>
              </div>

              {/* Upload & Transcribe Utility */}
              <div
                className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-3"
                style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
              >
                <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
                  Speech-to-Text Actions
                </h3>

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="audio/*"
                  className="hidden"
                />

                <Button
                  variant="primary"
                  className="w-full text-xs font-semibold bg-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/90 border-none"
                  icon={<Upload size={14} />}
                  onClick={() => fileInputRef.current?.click()}
                  disabled={transcribing}
                >
                  {transcribing ? 'Transcribing with ElevenLabs...' : 'Upload & Transcribe Audio'}
                </Button>

                <Button
                  variant="secondary"
                  className="w-full text-xs font-semibold border"
                  onClick={() => handleTranscribeFile(new File(['dummy audio content'], 'demo_recording.mp3', { type: 'audio/mp3' }))}
                  disabled={transcribing}
                >
                  Run Demo STT Pipeline
                </Button>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
