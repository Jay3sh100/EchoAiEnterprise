// ── RequirementCreatePage ─────────────────────────────────────────────────────
// Route: /projects/:projectId/requirements/new

import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Compass, Sparkles, FileCheck2 } from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Textarea from '../../components/ui/Textarea';

import { useAppData } from '../../hooks/useAppData';
import { createRequirement } from '../../api/requirements';
import type { RequirementType, RequirementPriority } from '../../types/requirements';

const TYPES: RequirementType[] = ['Business', 'Functional', 'Non Functional', 'Technical', 'Integration', 'Compliance'];
const PRIORITIES: RequirementPriority[] = ['Low', 'Medium', 'High', 'Critical'];

export default function RequirementCreatePage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const [saving, setSaving] = useState(false);

  // Form Fields
  const [title, setTitle] = useState('');
  const [reqType, setReqType] = useState<RequirementType>('Functional');
  const [priority, setPriority] = useState<RequirementPriority>('Medium');
  const [description, setDescription] = useState('');
  const [owner, setOwner] = useState('Sarah Connor');
  const [sprint, setSprint] = useState('Sprint 24');
  const [storyPoints, setStoryPoints] = useState(3);
  const [acceptanceCriteria, setAcceptanceCriteria] = useState('');

  // AI assist state
  const [assisting, setAssisting] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !projectId) return;

    setSaving(true);
    try {
      const criteriaList = acceptanceCriteria.split('\n').filter(line => line.trim().length > 0);
      await createRequirement(projectId, {
        title: title.trim(),
        description: description.trim(),
        type: reqType,
        priority,
        owner,
        sprint,
        storyPoints,
        acceptanceCriteria: criteriaList,
        source: 'Manual',
      });
      alert('Requirement specification added to backlog successfully.');
      navigate(`/projects/${projectId}/requirements`);
    } catch (err) {
      alert('Failed to formulate requirement.');
    } finally {
      setSaving(false);
    }
  };

  const handleAiFill = () => {
    setAssisting(true);
    setTimeout(() => {
      setTitle('Kubernetes Pod Autoscaling Metrics Target');
      setDescription('Autoscale API pod nodes using custom Prometheus query parameters to maintain replica CPU metrics under 70% threshold.');
      setReqType('Technical');
      setPriority('High');
      setStoryPoints(5);
      setAcceptanceCriteria('Deploy prometheus-adapter pods\nCPU limits stay under 70% scale target\nLog HPA actions');
      setAssisting(false);
    }, 800);
  };

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}
    >
      <Sidebar org={MOCK_ORG} />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />

        <main className="flex-1 p-6 flex flex-col gap-6 max-w-7xl w-full mx-auto animate-fadeIn">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b pb-4" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex items-center gap-3">
              <Button
                id="btn-create-req-back"
                variant="ghost"
                size="sm"
                icon={<ChevronLeft size={14} />}
                onClick={() => navigate(`/projects/${projectId}/requirements`)}
              >
                Cancel
              </Button>
              <div className="h-6 w-px" style={{ background: 'var(--color-border)' }} />
              <div>
                <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                  <Compass size={20} style={{ color: 'var(--color-accent-teal)' }} />
                  Formulate Requirement
                </h2>
                <p className="text-xs mt-1 text-[var(--color-text-muted)]">
                  Add new specification details manually or trigger AI suggestions.
                </p>
              </div>
            </div>

            <Button
              variant="secondary"
              size="sm"
              icon={<Sparkles size={12} />}
              loading={assisting}
              onClick={handleAiFill}
            >
              AI Autofill Draft
            </Button>
          </div>

          {/* Form */}
          <form onSubmit={handleCreate} className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            
            {/* Input specifications card */}
            <div className="lg:col-span-2 p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4" style={{ borderColor: 'var(--color-border)' }}>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <Input
                    id="req-create-title"
                    label="Specification Title"
                    required
                    placeholder="E.g., Prometehus metrics metrics scraping policies"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <Select
                  id="req-create-type"
                  label="Type Category"
                  options={TYPES.map((t) => ({ value: t, label: t }))}
                  value={reqType}
                  onChange={(e) => setReqType(e.target.value as RequirementType)}
                />
              </div>

              <Textarea
                id="req-create-description"
                label="Requirement Description"
                placeholder="Details of the requirement..."
                rows={5}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <Textarea
                id="req-create-criteria"
                label="Acceptance Criteria (one per line)"
                placeholder="E.g. CPU remains under 70% threshold"
                rows={4}
                value={acceptanceCriteria}
                onChange={(e) => setAcceptanceCriteria(e.target.value)}
              />
            </div>

            {/* Sidebar metadata parameters */}
            <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4 text-xs" style={{ borderColor: 'var(--color-border)' }}>
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-accent-teal)]">
                Backlog Parameters
              </h4>

              <Select
                id="req-create-priority"
                label="Priority Alert level"
                options={PRIORITIES.map((p) => ({ value: p, label: p }))}
                value={priority}
                onChange={(e) => setPriority(e.target.value as RequirementPriority)}
              />

              <Input
                id="req-create-owner"
                label="Owner Assignments"
                value={owner}
                onChange={(e) => setOwner(e.target.value)}
              />

              <div className="grid grid-cols-2 gap-3">
                <Input
                  id="req-create-sprint"
                  label="Sprint Milestone"
                  value={sprint}
                  onChange={(e) => setSprint(e.target.value)}
                />
                <Input
                  id="req-create-points"
                  label="Story Points"
                  type="number"
                  value={storyPoints.toString()}
                  onChange={(e) => setStoryPoints(parseInt(e.target.value) || 0)}
                />
              </div>

              <div className="border-t pt-4 mt-2" style={{ borderColor: 'var(--color-border)' }}>
                <Button
                  type="submit"
                  variant="primary"
                  className="w-full text-black bg-[var(--color-accent-teal)] hover:opacity-95"
                  loading={saving}
                  icon={<FileCheck2 size={13} />}
                >
                  Generate Specification
                </Button>
              </div>
            </div>

          </form>

        </main>
      </div>
    </div>
  );
}
