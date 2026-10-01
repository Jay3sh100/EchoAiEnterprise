// ── Meetings List Page ────────────────────────────────────────────────────────
// Route: /projects/:projectId/meetings

import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Video,
  Search,
  Plus,
  ChevronLeft,
  Upload,
} from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import MeetingCard from '../../components/meeting/MeetingCard';
import Input from '../../components/ui/Input';
import { AiFeatureWrapper } from '../../components/ui/AiFeatureWrapper';

import { useAppData } from '../../hooks/useAppData';
import { getMeetings, deleteMeeting, duplicateMeeting, importMeeting } from '../../api/meetings';
import { getProjectById } from '../../api/projects';
import type { Meeting, MeetingType } from '../../types/meetings';
import type { Project } from '../../types/projects';

export default function MeetingsListPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const [project, setProject] = useState<Project | null>(null);
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [loading, setLoading] = useState(true);

  // Import Modal State
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [importTitle, setImportTitle] = useState('');
  const [importType, setImportType] = useState<MeetingType>('Client');
  const importFileName = 'stakeholder_sync_recording.mp3';
  const importFileSize = '18.4 MB';
  const [importing, setImporting] = useState(false);

  // Filters State
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [recordingStatus, setRecordingStatus] = useState('');
  const [aiStatus, setAiStatus] = useState('');
  const [meetingType, setMeetingType] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Load project details
  const fetchProjectDetails = useCallback(async () => {
    if (!projectId) return;
    try {
      const p = await getProjectById(projectId);
      setProject(p);
    } catch (e) {
      console.error(e);
    }
  }, [projectId]);

  // Load meetings
  const fetchMeetings = useCallback(async () => {
    if (!projectId) return;
    setLoading(true);
    try {
      const res = await getMeetings(projectId, {
        search,
        status: status || undefined,
        recordingStatus: recordingStatus || undefined,
        aiStatus: aiStatus || undefined,
        meetingType: meetingType || undefined,
        sortBy: sortBy as any,
        sortOrder,
      });
      setMeetings(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [projectId, search, status, recordingStatus, aiStatus, meetingType, sortBy, sortOrder]);

  useEffect(() => {
    fetchProjectDetails();
    fetchMeetings();
  }, [fetchProjectDetails, fetchMeetings]);

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this meeting?')) {
      await deleteMeeting(id);
      fetchMeetings();
    }
  };

  const handleDuplicate = async (id: string) => {
    await duplicateMeeting(id);
    fetchMeetings();
  };

  const handleImportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectId || !importTitle.trim()) return;
    setImporting(true);
    try {
      await importMeeting(projectId, importTitle.trim(), importType, importFileName, importFileSize);
      setImportModalOpen(false);
      setImportTitle('');
      fetchMeetings();
    } catch (err) {
      console.error(err);
    } finally {
      setImporting(false);
    }
  };

  // Compute stat card parameters
  const totalCount = meetings.length;
  const upcomingCount = meetings.filter((m) => m.status === 'Upcoming').length;
  const completedCount = meetings.filter((m) => m.status === 'Completed').length;
  const processedCount = meetings.filter((m) => m.aiStatus === 'Completed').length;
  const totalMinutes = meetings.reduce((acc, m) => acc + (m.actualDuration || m.expectedDuration || 0), 0);
  const totalHours = (totalMinutes / 60).toFixed(1);
  const avgDuration = totalCount > 0 ? Math.round(totalMinutes / totalCount) : 0;

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}
    >
      <Sidebar org={MOCK_ORG} />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />

        <main className="flex-1 p-6 flex flex-col gap-6 max-w-7xl w-full mx-auto animate-fadeIn">
          {/* Header Title & Navigation */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <Button
                id="btn-back-to-project"
                variant="ghost"
                size="sm"
                icon={<ChevronLeft size={14} />}
                onClick={() => navigate(`/projects/${projectId}`)}
              >
                Project Overview
              </Button>
              <div className="h-6 w-px" style={{ background: 'var(--color-border)' }} />
              <div>
                <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                  <Video size={20} style={{ color: 'var(--color-accent-teal)' }} />
                  Meetings Dashboard
                </h2>
                {project && (
                  <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                    Intelligence log for <strong>{project.name}</strong> ({project.code}).
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                id="btn-import-meeting-trigger"
                variant="secondary"
                size="md"
                icon={<Upload size={14} />}
                onClick={() => setImportModalOpen(true)}
              >
                Import Meeting
              </Button>

              <Button
                id="btn-create-meeting-trigger"
                variant="primary"
                size="md"
                icon={<Plus size={14} />}
                onClick={() => navigate(`/projects/${projectId}/meetings/create`)}
              >
                Schedule Meeting
              </Button>
            </div>
          </div>

          {/* Stats summary board */}
          <AiFeatureWrapper features={['AI Meeting Transcripts', 'Action Item Extraction', 'Key Decisions Log', 'Sentiment Analysis']}>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {/* Total meetings */}
              <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Total Meetings</span>
                <p className="text-xl font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>{totalCount}</p>
              </div>
              
              {/* Upcoming meetings */}
              <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Upcoming</span>
                <p className="text-xl font-bold tracking-tight text-[#3B82F6]">{upcomingCount}</p>
              </div>

              {/* Completed meetings */}
              <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Completed</span>
                <p className="text-xl font-bold tracking-tight text-[var(--color-success)]">{completedCount}</p>
              </div>

              {/* Hours Recorded */}
              <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Hours Logged</span>
                <p className="text-xl font-bold tracking-tight text-[var(--color-accent-teal)]">{totalHours}h</p>
              </div>

              {/* Average duration */}
              <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Avg Duration</span>
                <p className="text-xl font-bold tracking-tight text-[var(--color-accent-violet)]">{avgDuration}m</p>
              </div>

              {/* AI Processed */}
              <div className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-1" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">AI Processed</span>
                <p className="text-xl font-bold tracking-tight text-[var(--color-accent-teal)]">{processedCount}</p>
              </div>
            </div>

            {/* Filtering Controls */}
            <div
              className="p-4 rounded-[var(--radius-md)] border flex flex-col xl:flex-row items-center gap-4"
              style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
            >
              {/* Search */}
              <div className="relative w-full xl:flex-1">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--color-text-muted)' }}
                />
                <input
                  id="meeting-search-input"
                  type="text"
                  placeholder="Search meetings by title, owner..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-sm rounded-[var(--radius-sm)] border outline-none bg-[var(--color-bg-secondary)]"
                  style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
                />
              </div>

              {/* Dropdown Filters */}
              <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
                <div className="w-[125px]">
                  <Select
                    id="filter-mtg-status"
                    options={[
                      { value: 'Upcoming', label: 'Upcoming' },
                      { value: 'Completed', label: 'Completed' },
                      { value: 'Cancelled', label: 'Cancelled' },
                    ]}
                    placeholder="Status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  />
                </div>

                <div className="w-[135px]">
                  <Select
                    id="filter-mtg-rec"
                    options={[
                      { value: 'Available', label: 'Available' },
                      { value: 'Recording', label: 'Recording' },
                      { value: 'Missing', label: 'Missing' },
                    ]}
                    placeholder="Record Status"
                    value={recordingStatus}
                    onChange={(e) => setRecordingStatus(e.target.value)}
                  />
                </div>

                <div className="w-[120px]">
                  <Select
                    id="filter-mtg-ai"
                    options={[
                      { value: 'Pending', label: 'Pending' },
                      { value: 'Processing', label: 'Processing' },
                      { value: 'Completed', label: 'Completed' },
                    ]}
                    placeholder="AI Status"
                    value={aiStatus}
                    onChange={(e) => setAiStatus(e.target.value)}
                  />
                </div>

                <div className="w-[140px]">
                  <Select
                    id="filter-mtg-type"
                    options={[
                      { value: 'Client', label: 'Client' },
                      { value: 'Sprint Planning', label: 'Sprint Planning' },
                      { value: 'Daily Stand-up', label: 'Daily Stand-up' },
                      { value: 'Retrospective', label: 'Retrospective' },
                      { value: 'Backlog Grooming', label: 'Backlog Grooming' },
                      { value: 'Demo', label: 'Demo' },
                      { value: 'Internal', label: 'Internal' },
                      { value: 'One-on-One', label: 'One-on-One' },
                    ]}
                    placeholder="Meeting Type"
                    value={meetingType}
                    onChange={(e) => setMeetingType(e.target.value)}
                  />
                </div>

                <div className="w-[130px]">
                  <Select
                    id="filter-mtg-sort"
                    options={[
                      { value: 'title', label: 'Title' },
                      { value: 'date', label: 'Date' },
                    ]}
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  />
                </div>

                <button
                  type="button"
                  className="px-3 py-2 rounded border text-xs font-semibold cursor-pointer hover:bg-[var(--color-bg-card-hover)]"
                  style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                >
                  Sort: {sortOrder.toUpperCase()}
                </button>
              </div>
            </div>

            {/* Meetings Cards Grid */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 3 }).map((_, idx) => (
                  <div key={idx} className="h-56 rounded-[var(--radius-lg)] skeleton opacity-65" />
                ))}
              </div>
            ) : meetings.length === 0 ? (
              <div className="text-center p-16 border rounded-[var(--radius-lg)]" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
                <Video size={40} className="mx-auto mb-3 opacity-30" />
                <p className="font-semibold text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  No meetings found
                </p>
                <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                  Schedule a meeting or import recordings to begin mapping project intelligence.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {meetings.map((meeting) => (
                  <MeetingCard
                    key={meeting.id}
                    meeting={meeting}
                    onDelete={handleDelete}
                    onDuplicate={handleDuplicate}
                  />
                ))}
              </div>
            )}
          </AiFeatureWrapper>

          {/* Import Modal Overlay */}
          {importModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
              <div
                className="w-full max-w-md rounded-[var(--radius-lg)] border p-6 flex flex-col gap-5 animate-scaleUp"
                style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
              >
                <div>
                  <h3 className="text-sm font-bold text-[var(--color-text-primary)]">Import Meeting Recording</h3>
                  <p className="text-[10px] mt-1 text-[var(--color-text-muted)]">
                    Upload locally captured meeting audio to trigger automatic transcription and AI overview extraction.
                  </p>
                </div>

                <form onSubmit={handleImportSubmit} className="flex flex-col gap-4">
                  <Input
                    id="import-meeting-title"
                    label="Meeting Title"
                    required
                    placeholder="E.g. Q3 Roadmap Stakeholder Session"
                    value={importTitle}
                    onChange={(e) => setImportTitle(e.target.value)}
                  />

                  <Select
                    id="import-meeting-type"
                    label="Meeting Type"
                    options={[
                      { value: 'Client', label: 'Client' },
                      { value: 'Sprint Planning', label: 'Sprint Planning' },
                      { value: 'Daily Stand-up', label: 'Daily Stand-up' },
                      { value: 'Retrospective', label: 'Retrospective' },
                      { value: 'Backlog Grooming', label: 'Backlog Grooming' },
                      { value: 'Demo', label: 'Demo' },
                      { value: 'Internal', label: 'Internal' },
                      { value: 'One-on-One', label: 'One-on-One' },
                    ]}
                    value={importType}
                    onChange={(e) => setImportType(e.target.value as MeetingType)}
                  />

                  {/* Drag-and-drop placeholder visual */}
                  <div
                    className="p-6 border border-dashed rounded-[var(--radius-sm)] text-center flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-[var(--color-bg-secondary)]/20"
                    style={{ borderColor: 'var(--color-border)' }}
                    onClick={() => alert('Simulated local file selector opened')}
                  >
                    <Upload size={20} className="text-[var(--color-text-muted)]" />
                    <span className="text-[11px] font-semibold text-[var(--color-text-secondary)]">
                      {importFileName} ({importFileSize})
                    </span>
                    <span className="text-[9px] text-[var(--color-text-muted)]">
                      Click to choose a different local audio recording.
                    </span>
                  </div>

                  <div className="flex justify-end gap-3 mt-2">
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => setImportModalOpen(false)}
                      disabled={importing}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      variant="primary"
                      size="sm"
                      loading={importing}
                      disabled={!importTitle.trim()}
                    >
                      Upload & Process
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
