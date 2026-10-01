// ── Meeting Create Page ───────────────────────────────────────────────────────
// Route: /projects/:projectId/meetings/create

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Video,
  ArrowRight,
  ChevronLeft,
  Calendar,
  Users,
  Settings,
  Link,
  User,
} from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Textarea from '../../components/ui/Textarea';
import Button from '../../components/ui/Button';

import { useAppData } from '../../hooks/useAppData';
import { createMeeting } from '../../api/meetings';
import { getProjectById } from '../../api/projects';
import type { MeetingType } from '../../types/meetings';
import type { Project } from '../../types/projects';

const MEETING_TYPES: MeetingType[] = [
  'Client',
  'Sprint Planning',
  'Daily Stand-up',
  'Retrospective',
  'Backlog Grooming',
  'Demo',
  'Internal',
  'One-on-One',
];

interface FormState {
  title: string;
  meetingType: MeetingType;
  description: string;
  agenda: string;
  date: string;
  time: string;
  expectedDuration: number;
  meetingLink: string;
  platform: 'Google Meet' | 'Microsoft Teams' | 'Zoom' | 'In Person';
  owner: string;
  participantsInput: string;
  enableRecording: boolean;
  enableAi: boolean;
  generateTranscript: boolean;
  generateSummary: boolean;
  generateActionItems: boolean;
}

const INITIAL_STATE = (): FormState => ({
  title: '',
  meetingType: 'Sprint Planning',
  description: '',
  agenda: '',
  date: new Date().toISOString().split('T')[0],
  time: '10:00 AM',
  expectedDuration: 30,
  meetingLink: '',
  platform: 'Google Meet',
  owner: 'Sarah Connor',
  participantsInput: 'Tony Stark (Developer), Aria Patel (Developer)',
  enableRecording: true,
  enableAi: true,
  generateTranscript: true,
  generateSummary: true,
  generateActionItems: true,
});

export default function MeetingCreatePage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const [project, setProject] = useState<Project | null>(null);
  const [form, setForm] = useState<FormState>(INITIAL_STATE());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function loadProj() {
      if (!projectId) return;
      const p = await getProjectById(projectId);
      setProject(p);
    }
    loadProj();
  }, [projectId]);

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!form.title.trim()) nextErrors.title = 'Meeting title is required.';
    if (!form.date) nextErrors.date = 'Meeting date is required.';
    if (form.expectedDuration <= 0) nextErrors.expectedDuration = 'Expected duration must be greater than 0.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || !projectId) return;

    setSubmitting(true);
    try {
      // Parse participants input e.g. "Name (Role), Name2 (Role2)"
      const participants = form.participantsInput
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => {
          const match = p.match(/^([^(]+)\s*(?:\(([^)]+)\))?$/);
          return {
            name: match ? match[1].trim() : p,
            role: match && match[2] ? match[2].trim() : 'Participant',
          };
        });

      await createMeeting(projectId, {
        title: form.title.trim(),
        meetingType: form.meetingType,
        description: form.description.trim(),
        agenda: form.agenda.trim(),
        date: form.date,
        time: form.time,
        expectedDuration: Number(form.expectedDuration),
        meetingLink: form.meetingLink.trim() || undefined,
        platform: form.platform,
        owner: form.owner.trim(),
        participants,
        enableRecording: form.enableRecording,
        enableAi: form.enableAi,
        generateTranscript: form.generateTranscript,
        generateSummary: form.generateSummary,
        generateActionItems: form.generateActionItems,
      });

      navigate(`/projects/${projectId}/meetings`);
    } catch (err) {
      setErrors({ general: 'Failed to schedule meeting. Please verify all inputs.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}
    >
      <Sidebar org={MOCK_ORG} />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />

        <main className="flex-1 p-6 max-w-3xl w-full mx-auto animate-fadeIn">
          {/* Back button */}
          <div className="mb-4">
            <Button
              id="btn-back-to-meetings"
              variant="ghost"
              size="sm"
              icon={<ChevronLeft size={14} />}
              onClick={() => navigate(`/projects/${projectId}/meetings`)}
            >
              Back to Meetings
            </Button>
          </div>

          {/* Form Header */}
          <div className="mb-8">
            <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
              <Video size={20} style={{ color: 'var(--color-accent-teal)' }} />
              Schedule Meeting
            </h2>
            {project && (
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Creating a new intelligence point for <strong>{project.name}</strong>.
              </p>
            )}
          </div>

          {/* Form Box */}
          <div
            className="rounded-[var(--radius-lg)] border p-6"
            style={{
              background: 'var(--color-bg-card)',
              borderColor: 'var(--color-border)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
            }}
          >
            {errors.general && (
              <div className="mb-6 rounded px-4 py-2.5 text-xs border bg-[var(--color-error)]/10 border-[var(--color-error)]/30 text-[var(--color-error)]">
                {errors.general}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
              {/* Title & Type */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <Input
                    id="mtg-name-input"
                    label="Meeting Title"
                    required
                    placeholder="Sprint Planning Sync"
                    value={form.title}
                    onChange={(e) => setField('title', e.target.value)}
                    error={errors.title}
                    autoFocus
                  />
                </div>
                <Select
                  id="mtg-type-select"
                  label="Meeting Type"
                  options={MEETING_TYPES.map((t) => ({ value: t, label: t }))}
                  value={form.meetingType}
                  onChange={(e) => setField('meetingType', e.target.value as MeetingType)}
                />
              </div>

              {/* Description */}
              <Textarea
                id="mtg-desc-input"
                label="Description"
                placeholder="Explain the background and goals of this call..."
                rows={2}
                value={form.description}
                onChange={(e) => setField('description', e.target.value)}
              />

              {/* Agenda */}
              <Textarea
                id="mtg-agenda-input"
                label="Agenda Points"
                placeholder="1. Topic A&#10;2. Topic B"
                rows={3}
                value={form.agenda}
                onChange={(e) => setField('agenda', e.target.value)}
              />

              {/* Date, Time & Expected Duration */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input
                  id="mtg-date-input"
                  label="Meeting Date"
                  type="date"
                  required
                  value={form.date}
                  onChange={(e) => setField('date', e.target.value)}
                  error={errors.date}
                  prefix={<Calendar size={14} />}
                />
                <Input
                  id="mtg-time-input"
                  label="Meeting Time"
                  placeholder="10:00 AM"
                  value={form.time}
                  onChange={(e) => setField('time', e.target.value)}
                />
                <Input
                  id="mtg-duration-input"
                  label="Expected Duration (Mins)"
                  type="number"
                  required
                  value={form.expectedDuration}
                  onChange={(e) => setField('expectedDuration', Number(e.target.value))}
                  error={errors.expectedDuration}
                />
              </div>

              {/* Platform & Link */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Select
                  id="mtg-platform-select"
                  label="Meeting Platform"
                  options={[
                    { value: 'Google Meet', label: 'Google Meet' },
                    { value: 'Microsoft Teams', label: 'Microsoft Teams' },
                    { value: 'Zoom', label: 'Zoom' },
                    { value: 'In Person', label: 'In Person' },
                  ]}
                  value={form.platform}
                  onChange={(e) => setField('platform', e.target.value as any)}
                />
                <div className="sm:col-span-2">
                  <Input
                    id="mtg-link-input"
                    label="Online Meeting Link"
                    placeholder="https://meet.google.com/..."
                    value={form.meetingLink}
                    onChange={(e) => setField('meetingLink', e.target.value)}
                    prefix={<Link size={14} />}
                  />
                </div>
              </div>

              {/* Participants & Owner */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <Input
                    id="mtg-participants-input"
                    label="Participants"
                    hint="Format: Name (Role), Name2 (Role2)"
                    value={form.participantsInput}
                    onChange={(e) => setField('participantsInput', e.target.value)}
                    prefix={<Users size={14} />}
                  />
                </div>
                <Input
                  id="mtg-owner-input"
                  label="Meeting Owner"
                  placeholder="Sarah Connor"
                  value={form.owner}
                  onChange={(e) => setField('owner', e.target.value)}
                  prefix={<User size={14} />}
                />
              </div>

              {/* Recording & AI Configuration */}
              <div className="p-4 rounded border flex flex-col gap-4" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                <h4 className="text-xs font-bold flex items-center gap-1.5" style={{ color: 'var(--color-text-primary)' }}>
                  <Settings size={13} style={{ color: 'var(--color-accent-teal)' }} />
                  EchoAI Intelligence Processing Options
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      className="accent-[var(--color-accent-teal)]"
                      checked={form.enableRecording}
                      onChange={(e) => setField('enableRecording', e.target.checked)}
                    />
                    Enable Automatic Audio Recording
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      className="accent-[var(--color-accent-teal)]"
                      checked={form.enableAi}
                      onChange={(e) => setField('enableAi', e.target.checked)}
                    />
                    Enable AI Analysis Pipeline
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      className="accent-[var(--color-accent-teal)]"
                      checked={form.generateTranscript}
                      onChange={(e) => setField('generateTranscript', e.target.checked)}
                    />
                    Generate Speech-to-Text Transcript
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      className="accent-[var(--color-accent-teal)]"
                      checked={form.generateSummary}
                      onChange={(e) => setField('generateSummary', e.target.checked)}
                    />
                    Generate Summary Outline
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      className="accent-[var(--color-accent-teal)]"
                      checked={form.generateActionItems}
                      onChange={(e) => setField('generateActionItems', e.target.checked)}
                    />
                    Extract Action Item Assignment Matrix
                  </label>
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-4 pt-4 border-t flex items-center justify-between gap-3" style={{ borderColor: 'var(--color-border)' }}>
                <Button
                  id="btn-create-cancel"
                  type="button"
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate(`/projects/${projectId}/meetings`)}
                  disabled={submitting}
                >
                  Cancel
                </Button>

                <Button
                  id="btn-create-submit"
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={submitting}
                  icon={<ArrowRight size={16} />}
                  iconPosition="right"
                >
                  Schedule Meeting
                </Button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
