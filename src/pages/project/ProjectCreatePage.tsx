// ── Project Create Page ───────────────────────────────────────────────────────
// Route: /projects/create

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FolderKanban,
  ArrowRight,
  ChevronLeft,
  Building2,
  Cpu,
  Bookmark,
} from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Textarea from '../../components/ui/Textarea';
import Button from '../../components/ui/Button';
import LogoUpload from '../../components/organization/LogoUpload';

import { useAppData } from '../../hooks/useAppData';
import { createProject } from '../../api/projects';
import type { ProjectType, ProjectPriority } from '../../types/projects';

const PROJECT_TYPES: ProjectType[] = ['Internal', 'Client', 'Research', 'Maintenance'];
const PRIORITIES: ProjectPriority[] = ['Low', 'Medium', 'High', 'Critical'];

interface FormState {
  name: string;
  code: string;
  description: string;
  clientName: string;
  projectType: ProjectType;
  priority: ProjectPriority;
  startDate: string;
  expectedEndDate: string;
  projectManager: string;
  businessAnalyst: string;
  techStackInput: string;
  tagsInput: string;
  color: string;
  logo?: string;
}

const INITIAL_STATE: FormState = {
  name: '',
  code: '',
  description: '',
  clientName: '',
  projectType: 'Internal',
  priority: 'Medium',
  startDate: new Date().toISOString().split('T')[0],
  expectedEndDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // +90 days
  projectManager: '',
  businessAnalyst: '',
  techStackInput: 'React, TypeScript, Tailwind',
  tagsInput: 'AI/ML, Enterprise',
  color: '#18D2D1',
  logo: undefined,
};

export default function ProjectCreatePage() {
  const { org: MOCK_ORG } = useAppData();

  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = 'Project name is required.';
    if (!form.code.trim()) nextErrors.code = 'Project code is required.';
    if (form.code.trim() && !/^[A-Z0-9-]+$/.test(form.code.trim())) {
      nextErrors.code = 'Code must contain uppercase letters, numbers, and hyphens only.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const technologyStack = form.techStackInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const tags = form.tagsInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const created = await createProject({
        name: form.name.trim(),
        code: form.code.trim().toUpperCase(),
        description: form.description.trim(),
        clientName: form.clientName.trim() || 'Internal Client',
        projectType: form.projectType,
        priority: form.priority,
        startDate: form.startDate,
        expectedEndDate: form.expectedEndDate,
        projectManager: form.projectManager.trim(),
        businessAnalyst: form.businessAnalyst.trim(),
        technologyStack,
        tags,
        color: form.color,
        logo: form.logo,
      });

      navigate(`/projects/${created.id}`);
    } catch (err) {
      if (err instanceof Error && err.message === 'PROJECT_CODE_EXISTS') {
        setErrors({ code: 'This project code is already taken.' });
      } else {
        setErrors({ general: 'Failed to create project. Please try again.' });
      }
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
              id="btn-back-to-list"
              variant="ghost"
              size="sm"
              icon={<ChevronLeft size={14} />}
              onClick={() => navigate('/projects')}
            >
              Back to Projects
            </Button>
          </div>

          {/* Form Header */}
          <div className="mb-8">
            <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
              <FolderKanban size={20} style={{ color: 'var(--color-accent-teal)' }} />
              Create Project
            </h2>
            <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
              Set up a central hub for meetings, tasks, specifications, and AI chat.
            </p>
          </div>

          {/* Form body */}
          <div
            className="rounded-[var(--radius-lg)] border p-6"
            style={{
              background: 'var(--color-bg-card)',
              borderColor: 'var(--color-border)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
            }}
          >
            {errors.general && (
              <div
                className="mb-6 rounded-[var(--radius-sm)] px-4 py-2.5 text-xs border"
                style={{
                  background: 'var(--color-error)/10',
                  borderColor: 'var(--color-error)/30',
                  color: 'var(--color-error)',
                }}
              >
                {errors.general}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
              {/* Name & Code */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <Input
                    id="new-proj-name"
                    label="Project Name"
                    required
                    placeholder="AI Orchestrator Module"
                    value={form.name}
                    onChange={(e) => setField('name', e.target.value)}
                    error={errors.name}
                    autoFocus
                  />
                </div>
                <div>
                  <Input
                    id="new-proj-code"
                    label="Project Code"
                    required
                    placeholder="AI-ORCH"
                    value={form.code}
                    onChange={(e) => setField('code', e.target.value)}
                    error={errors.code}
                    hint="Uppercase & hyphens"
                  />
                </div>
              </div>

              {/* Description */}
              <Textarea
                id="new-proj-desc"
                label="Description"
                placeholder="Briefly describe the goals, target audience, and scope of the project..."
                rows={3}
                value={form.description}
                onChange={(e) => setField('description', e.target.value)}
              />

              {/* Types, Priorities & Colors */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Select
                  id="new-proj-type"
                  label="Project Type"
                  options={PROJECT_TYPES.map((t) => ({ value: t, label: t }))}
                  value={form.projectType}
                  onChange={(e) => setField('projectType', e.target.value as ProjectType)}
                />

                <Select
                  id="new-proj-priority"
                  label="Priority"
                  options={PRIORITIES.map((p) => ({ value: p, label: p }))}
                  value={form.priority}
                  onChange={(e) => setField('priority', e.target.value as ProjectPriority)}
                />

                <div>
                  <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>
                    Accent Color
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      className="w-10 h-10 rounded border cursor-pointer bg-transparent"
                      style={{ borderColor: 'var(--color-border)' }}
                      value={form.color}
                      onChange={(e) => setField('color', e.target.value)}
                    />
                    <Input
                      id="new-proj-color-hex"
                      value={form.color}
                      onChange={(e) => setField('color', e.target.value)}
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>

              {/* Client & Date */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input
                  id="new-proj-client"
                  label="Client Name"
                  placeholder="e.g. Stark Corp or Internal"
                  value={form.clientName}
                  onChange={(e) => setField('clientName', e.target.value)}
                  prefix={<Building2 size={14} />}
                />
                <Input
                  id="new-proj-start-date"
                  label="Start Date"
                  type="date"
                  value={form.startDate}
                  onChange={(e) => setField('startDate', e.target.value)}
                />
                <Input
                  id="new-proj-end-date"
                  label="Expected End Date"
                  type="date"
                  value={form.expectedEndDate}
                  onChange={(e) => setField('expectedEndDate', e.target.value)}
                />
              </div>

              {/* Stakeholders (PM / BA) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  id="new-proj-pm"
                  label="Project Manager (PM)"
                  placeholder="Sarah Connor"
                  value={form.projectManager}
                  onChange={(e) => setField('projectManager', e.target.value)}
                />
                <Input
                  id="new-proj-ba"
                  label="Business Analyst (BA)"
                  placeholder="Natasha Romanoff"
                  value={form.businessAnalyst}
                  onChange={(e) => setField('businessAnalyst', e.target.value)}
                />
              </div>

              {/* Tech Stack & Tags */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  id="new-proj-tech"
                  label="Technology Stack"
                  hint="Comma-separated list"
                  value={form.techStackInput}
                  onChange={(e) => setField('techStackInput', e.target.value)}
                  prefix={<Cpu size={14} />}
                />
                <Input
                  id="new-proj-tags"
                  label="Tags"
                  hint="Comma-separated list"
                  value={form.tagsInput}
                  onChange={(e) => setField('tagsInput', e.target.value)}
                  prefix={<Bookmark size={14} />}
                />
              </div>

              {/* Logo Upload */}
              <LogoUpload
                value={form.logo}
                onChange={(logo) => setField('logo', logo)}
                orgName={form.name}
              />

              {/* Buttons */}
              <div className="mt-4 pt-4 border-t flex items-center justify-between gap-3" style={{ borderColor: 'var(--color-border)' }}>
                <Button
                  id="btn-create-cancel"
                  type="button"
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate('/projects')}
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
                  Create Project
                </Button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
