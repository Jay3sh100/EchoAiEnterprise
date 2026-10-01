// ── Meeting Details Page ─────────────────────────────────────────────────────
// Route: /projects/:projectId/meetings/:meetingId

import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Video,
  FileText,
  Users,
  Play,
  Cpu,
  BrainCircuit,
  MessageSquare,
  Paperclip,
  Activity,
  ChevronLeft,
  AlertTriangle,
  FileSpreadsheet,
} from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';

import { useAppData } from '../../hooks/useAppData';
import { getMeetingById } from '../../api/meetings';
import type { Meeting } from '../../types/meetings';
import {
  MeetingStatusBadge,
} from '../../components/meeting/StatusBadges';
import ParticipantCard from '../../components/meeting/ParticipantCard';
import RecordingPlayer from '../../components/meeting/RecordingPlayer';
import TranscriptViewer from '../../components/meeting/TranscriptViewer';
import MeetingTimeline from '../../components/meeting/MeetingTimeline';
import QuickActionCard from '../../components/project/QuickActionCard';
import { cn } from '../../utils/helpers';

type MeetingTab =
  | 'overview'
  | 'recording'
  | 'transcript'
  | 'ai-summary'
  | 'participants'
  | 'timeline'
  | 'attachments';

const TABS: { id: MeetingTab; label: string; icon: React.ReactNode }[] = [
  { id: 'overview', label: 'Overview', icon: <FileText size={13} /> },
  { id: 'recording', label: 'Recording', icon: <Play size={13} /> },
  { id: 'transcript', label: 'Transcript', icon: <MessageSquare size={13} /> },
  { id: 'ai-summary', label: 'AI Summary', icon: <Cpu size={13} /> },
  { id: 'participants', label: 'Participants', icon: <Users size={13} /> },
  { id: 'timeline', label: 'Timeline', icon: <Activity size={13} /> },
  { id: 'attachments', label: 'Attachments', icon: <Paperclip size={13} /> },
];

export default function MeetingDetailsPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId, meetingId } = useParams<{ projectId: string; meetingId: string }>();
  const navigate = useNavigate();

  const [meeting, setMeeting] = useState<Meeting | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<MeetingTab>('overview');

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
          <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <h2 className="text-xl font-bold">Meeting Not Found</h2>
            <Button variant="primary" className="mt-4" onClick={() => navigate(`/projects/${projectId}/meetings`)}>
              Back to Meetings
            </Button>
          </main>
        </div>
      </div>
    );
  }

  // Calculate total speaking time for share bars
  const totalSpeakingTime = meeting.participants.reduce((acc, p) => acc + (p.speakingTime || 0), 0);

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}
    >
      <Sidebar org={MOCK_ORG} />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />

        <main className="flex-1 p-6 flex flex-col gap-6 max-w-7xl w-full mx-auto animate-fadeIn">
          {/* Header section */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b pb-4" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[var(--color-accent-teal)]/10 text-[var(--color-accent-teal)] flex items-center justify-center shrink-0 border border-[var(--color-accent-teal)]/20">
                <Video size={20} />
              </div>

              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-lg font-bold tracking-tight">{meeting.title}</h1>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[var(--color-bg-card)] border border-[var(--color-border)] uppercase tracking-wider" style={{ color: 'var(--color-text-secondary)' }}>
                    {meeting.meetingType}
                  </span>
                  <MeetingStatusBadge status={meeting.status} />
                </div>
                
                <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                  Platform: <strong>{meeting.platform}</strong> · Organized by: <strong>{meeting.owner}</strong> · Date:{' '}
                  <strong>{new Date(meeting.date).toLocaleDateString()} @ {meeting.time}</strong>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                id="btn-back-to-list"
                variant="secondary"
                size="sm"
                icon={<ChevronLeft size={14} />}
                onClick={() => navigate(`/projects/${projectId}/meetings`)}
              >
                Back to Meetings
              </Button>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {/* Duration */}
            <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Meeting Duration</span>
              <p className="text-base font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>
                {meeting.actualDuration || meeting.expectedDuration} Mins
              </p>
            </div>

            {/* Participants */}
            <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Participants</span>
              <p className="text-base font-bold tracking-tight text-[var(--color-accent-violet)]">{meeting.participantsCount} Members</p>
            </div>

            {/* Recording */}
            <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Recording File</span>
              <p
                onClick={() => setActiveTab('recording')}
                className="text-xs font-bold hover:underline cursor-pointer flex items-center gap-1 mt-1 text-[var(--color-accent-teal)]"
              >
                {meeting.recordingStatus === 'Available' ? 'Play Recording' : 'Recording Missing'}
              </p>
            </div>

            {/* Transcript */}
            <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Transcript File</span>
              <p
                onClick={() => navigate(`/projects/${projectId}/meetings/${meeting.id}/transcript`)}
                className="text-xs font-bold hover:underline cursor-pointer flex items-center gap-1 mt-1 text-[var(--color-accent-teal)]"
              >
                {meeting.transcriptStatus === 'Available' ? 'View Transcript' : 'Transcript Missing'}
              </p>
            </div>

            {/* AI Summary Status */}
            <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">AI Summary</span>
              <p
                onClick={() => setActiveTab('ai-summary')}
                className="text-xs font-bold hover:underline cursor-pointer flex items-center gap-1 mt-1 text-[var(--color-accent-teal)]"
              >
                {meeting.aiStatus === 'Completed' ? 'Open Summary' : 'Pending AI'}
              </p>
            </div>

            {/* Generated Documents placeholder */}
            <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">BRD & Spec Files</span>
              <p className="text-base font-bold tracking-tight text-[var(--color-text-secondary)]">0 Files</p>
            </div>
          </div>

          {/* Tab Selection */}
          <div className="flex border-b overflow-x-auto no-scrollbar" style={{ borderColor: 'var(--color-border)' }} role="tablist">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                role="tab"
                aria-selected={activeTab === tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex items-center gap-1.5 px-5 py-3 text-xs font-semibold border-b-2 -mb-px whitespace-nowrap transition-all duration-150',
                  activeTab === tab.id
                    ? 'border-[var(--color-accent-teal)] text-[var(--color-accent-teal)] bg-[var(--color-accent-teal)]/5'
                    : 'border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]',
                )}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* dynamic Tab Panels with Grid layout */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
            
            {/* Left/Middle detail board */}
            <div className="lg:col-span-3 flex flex-col gap-6">
              
              {/* ── OVERVIEW TAB ── */}
              {activeTab === 'overview' && (
                <div className="flex flex-col gap-6">
                  {/* Meeting Information */}
                  <div className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-3" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                    <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent-teal)' }}>Meeting Information</h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                      {meeting.description || 'No description provided for this meeting.'}
                    </p>
                  </div>

                  {/* Agenda */}
                  <div className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-3" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Meeting Agenda</h3>
                    <pre className="text-xs font-sans leading-relaxed whitespace-pre-wrap" style={{ color: 'var(--color-text-secondary)' }}>
                      {meeting.agenda || 'No agenda points specified.'}
                    </pre>
                  </div>

                  {/* Discussion Points */}
                  <div className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-3" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Discussion Highlights</h3>
                    {meeting.aiSummary ? (
                      <ul className="list-disc pl-5 text-xs flex flex-col gap-2" style={{ color: 'var(--color-text-secondary)' }}>
                        {meeting.aiSummary.keyPoints.map((kp, idx) => (
                          <li key={idx}>{kp}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs italic" style={{ color: 'var(--color-text-muted)' }}>
                        No discussion points generated yet. AI processing is required.
                      </p>
                    )}
                  </div>

                  {/* Metadata and Statistics side-by-side grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Meeting Metadata */}
                    <div className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-3" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Meeting Metadata</h3>
                      <div className="grid grid-cols-2 gap-3 text-xs leading-normal">
                        <div>
                          <span style={{ color: 'var(--color-text-muted)' }}>Organizer</span>
                          <p className="font-semibold mt-0.5" style={{ color: 'var(--color-text-primary)' }}>{meeting.owner}</p>
                        </div>
                        <div>
                          <span style={{ color: 'var(--color-text-muted)' }}>Created</span>
                          <p className="font-semibold mt-0.5" style={{ color: 'var(--color-text-primary)' }}>{new Date(meeting.createdAt).toLocaleString()}</p>
                        </div>
                        <div>
                          <span style={{ color: 'var(--color-text-muted)' }}>Platform</span>
                          <p className="font-semibold mt-0.5 text-[var(--color-accent-teal)]">{meeting.platform}</p>
                        </div>
                        <div>
                          <span style={{ color: 'var(--color-text-muted)' }}>Meeting Link</span>
                          <p className="font-semibold mt-0.5 truncate" style={{ color: 'var(--color-text-primary)' }}>
                            {meeting.meetingLink ? (
                              <a href={meeting.meetingLink} target="_blank" rel="noreferrer" className="hover:underline">
                                Join Call &rarr;
                              </a>
                            ) : (
                              'N/A'
                            )}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Meeting Statistics */}
                    <div className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-3" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Meeting Statistics</h3>
                      <div className="grid grid-cols-2 gap-3 text-xs leading-normal">
                        <div>
                          <span style={{ color: 'var(--color-text-muted)' }}>Total Speakers</span>
                          <p className="font-semibold mt-0.5" style={{ color: 'var(--color-text-primary)' }}>
                            {meeting.participants.filter(p => (p.speakingTime || 0) > 0).length || meeting.participantsCount} Speakers
                          </p>
                        </div>
                        <div>
                          <span style={{ color: 'var(--color-text-muted)' }}>Speaking Time (Sum)</span>
                          <p className="font-semibold mt-0.5" style={{ color: 'var(--color-text-primary)' }}>
                            {Math.round(totalSpeakingTime / 60)} minutes
                          </p>
                        </div>
                        <div>
                          <span style={{ color: 'var(--color-text-muted)' }}>Confidence Score</span>
                          <p className="font-semibold mt-0.5 text-[var(--color-success)]">
                            {meeting.transcript ? `${Math.round((meeting.transcript.reduce((sum, u) => sum + u.confidence, 0) / meeting.transcript.length) * 100)}%` : 'N/A'}
                          </p>
                        </div>
                        <div>
                          <span style={{ color: 'var(--color-text-muted)' }}>AI Status</span>
                          <p className="font-semibold mt-0.5" style={{ color: 'var(--color-text-primary)' }}>{meeting.aiStatus}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ── RECORDING TAB ── */}
              {activeTab === 'recording' && (
                <div>
                  {meeting.recordingStatus === 'Available' && meeting.recordingInfo ? (
                    <RecordingPlayer
                      fileName={meeting.recordingInfo.fileName}
                      durationMinutes={meeting.actualDuration || meeting.expectedDuration}
                      onDownload={() => alert('Download recording audio')}
                    />
                  ) : (
                    <div className="rounded-[var(--radius-lg)] border p-12 text-center" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                      <AlertTriangle size={36} className="mx-auto mb-2 opacity-30 text-[var(--color-warning)]" />
                      <h4 className="font-bold text-xs" style={{ color: 'var(--color-text-primary)' }}>Audio Recording Missing</h4>
                      <p className="text-[10px] mt-1" style={{ color: 'var(--color-text-muted)' }}>Audio was not enabled or is still uploading to our cloud servers.</p>
                    </div>
                  )}
                </div>
              )}

              {/* ── TRANSCRIPT TAB ── */}
              {activeTab === 'transcript' && (
                <div>
                  {meeting.transcriptStatus === 'Available' && meeting.transcript ? (
                    <TranscriptViewer
                      transcript={meeting.transcript}
                      onPlayTimestamp={(t) => alert(`Jumping playback stream to: ${t}`)}
                    />
                  ) : (
                    <div className="rounded-[var(--radius-lg)] border p-12 text-center" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                      <MessageSquare size={36} className="mx-auto mb-2 opacity-30" />
                      <h4 className="font-bold text-xs" style={{ color: 'var(--color-text-primary)' }}>Speech-to-Text Transcript Unavailable</h4>
                      <p className="text-[10px] mt-1" style={{ color: 'var(--color-text-muted)' }}>We are currently waiting for an audio file upload or transcription queue triggers.</p>
                    </div>
                  )}
                </div>
              )}

              {/* ── AI SUMMARY TAB ── */}
              {activeTab === 'ai-summary' && (
                <div className="flex flex-col gap-6">
                  {meeting.aiStatus === 'Completed' && meeting.aiSummary ? (
                    <>
                      {/* Overview Summary */}
                      <div className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-3" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-teal)]">AI Summary Overview</h3>
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>{meeting.aiSummary.overview}</p>
                      </div>

                      {/* Discussion Key Points */}
                      <div className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-3" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Key Discussion Highlights</h3>
                        <ul className="list-disc pl-5 text-xs flex flex-col gap-2" style={{ color: 'var(--color-text-secondary)' }}>
                          {meeting.aiSummary.keyPoints.map((pt, idx) => (
                            <li key={idx}>{pt}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Action Items List */}
                      <div className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-3" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Action Item Assignment Matrix</h3>
                        <div className="flex flex-col gap-2 mt-2">
                          {meeting.aiSummary.actionItems.map((item, idx) => (
                            <div key={idx} className="p-3 rounded bg-[var(--color-bg-secondary)] border border-[var(--color-border)] flex items-center justify-between text-xs">
                              <div>
                                <p className="font-semibold text-[var(--color-text-primary)]">{item.task}</p>
                                <span className="text-[9px] mt-0.5 block" style={{ color: 'var(--color-text-muted)' }}>
                                  Assignee: <strong>{item.assignee}</strong>
                                </span>
                              </div>
                              {item.dueDate && (
                                <span className="text-[10px] px-2 py-0.5 rounded bg-[var(--color-bg-card)] border text-[var(--color-text-muted)]">
                                  Due {new Date(item.dueDate).toLocaleDateString()}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="rounded-[var(--radius-lg)] border p-12 text-center" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                      <BrainCircuit size={36} className="mx-auto mb-2 opacity-30" />
                      <h4 className="font-bold text-xs" style={{ color: 'var(--color-text-primary)' }}>AI Synthesis Incomplete</h4>
                      <p className="text-[10px] mt-1" style={{ color: 'var(--color-text-muted)' }}>Run standard AI summary model triggers to extract insights from transcription file.</p>
                      <Button variant="secondary" className="mt-4" size="sm" onClick={() => alert('Start AI summary compilation')}>Process AI Summary</Button>
                    </div>
                  )}
                </div>
              )}

              {/* ── PARTICIPANTS TAB ── */}
              {activeTab === 'participants' && (
                <div className="flex flex-col gap-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>Participants Speaks Time Share</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {meeting.participants.length === 0 ? (
                      <p className="text-xs col-span-2 text-center" style={{ color: 'var(--color-text-muted)' }}>No participants listed.</p>
                    ) : (
                      meeting.participants.map((part) => (
                        <ParticipantCard
                          key={part.id}
                          participant={part}
                          totalSpeakingTime={totalSpeakingTime}
                        />
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* ── TIMELINE TAB ── */}
              {activeTab === 'timeline' && (
                <div className="rounded-[var(--radius-lg)] border p-6" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                  <h3 className="text-xs font-semibold uppercase tracking-wider mb-6" style={{ color: 'var(--color-text-muted)' }}>Chronological Event Timeline</h3>
                  <MeetingTimeline timeline={meeting.timeline} />
                </div>
              )}

              {/* ── ATTACHMENTS TAB ── */}
              {activeTab === 'attachments' && (
                <div className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-4" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                  <h3 className="font-bold text-sm">Meeting Attachment Files</h3>
                  <div className="p-12 text-center">
                    <Paperclip size={36} className="mx-auto mb-2 opacity-30" />
                    <p className="font-semibold text-xs" style={{ color: 'var(--color-text-secondary)' }}>No attachments found.</p>
                  </div>
                </div>
              )}

            </div>

            {/* Right sidebar Quick Actions */}
            <div className="flex flex-col gap-6">
              <div
                className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-4"
                style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
              >
                <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent-teal)' }}>
                  Meeting Actions
                </h3>

                <div className="flex flex-col gap-2.5">
                  <QuickActionCard id="btn-side-transcript" label="Open Transcript" description="Explore speech text" icon={<MessageSquare size={14} />} onClick={() => navigate(`/projects/${projectId}/meetings/${meeting.id}/transcript`)} color="var(--color-accent-violet)" />
                  <QuickActionCard id="btn-side-playback" label="Play Recording" description="Open audio workspace" icon={<Play size={14} fill="currentColor" />} onClick={() => navigate(`/projects/${projectId}/meetings/${meeting.id}/recording`)} color="var(--color-accent-teal)" />
                  <QuickActionCard id="btn-side-summary" label="Generate Summary" description="Re-run AI model" icon={<Cpu size={14} />} onClick={() => alert('Start AI summary compilation')} color="#F59E0B" />
                  <QuickActionCard id="btn-side-brd" label="Generate BRD" description="Create platform spec" icon={<FileText size={14} />} onClick={() => alert('Document generation is locked until next module.')} color="#3B82F6" />
                  <QuickActionCard id="btn-side-stories" label="Generate User Stories" description="Create Jira backlog" icon={<FileSpreadsheet size={14} />} onClick={() => alert('Backlog generation is locked until next module.')} color="#10B981" />
                </div>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
