// ── DecisionCreatePage ────────────────────────────────────────────────────────
// Route: /projects/:projectId/decisions/new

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
import { createDecision } from '../../api/decisions';
import type { DecisionType, DecisionPriority } from '../../types/decisions';

const TYPES: DecisionType[] = ['Business', 'Technical', 'Architecture', 'Product', 'Security', 'Infrastructure', 'Compliance', 'Budget', 'Client'];
const PRIORITIES: DecisionPriority[] = ['Low', 'Medium', 'High', 'Critical'];

export default function DecisionCreatePage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const [saving, setSaving] = useState(false);

  // Form Fields State
  const [title, setTitle] = useState('');
  const [decType, setDecType] = useState<DecisionType>('Technical');
  const [priority, setPriority] = useState<DecisionPriority>('Medium');
  const [summary, setSummary] = useState('');
  const [problemStatement, setProblemStatement] = useState('');
  const [decisionMade, setDecisionMade] = useState('');
  const [reason, setReason] = useState('');
  const [alternatives, setAlternatives] = useState('');
  const [expectedOutcome, setExpectedOutcome] = useState('');
  const [owner, setOwner] = useState('Sarah Connor');
  const [sprint, setSprint] = useState('Sprint 24');
  const [release, setRelease] = useState('v2.4.0');

  // AI autofill state
  const [assisting, setAssisting] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !projectId) return;

    setSaving(true);
    try {
      const alternativesList = alternatives.split('\n').filter((line) => line.trim().length > 0);
      await createDecision(projectId, {
        title: title.trim(),
        summary: summary.trim(),
        problemStatement: problemStatement.trim(),
        decisionMade: decisionMade.trim(),
        reason: reason.trim(),
        alternativesConsidered: alternativesList,
        expectedOutcome: expectedOutcome.trim(),
        type: decType,
        priority,
        owner,
        sprint,
        release,
        source: 'Manual',
      });
      alert('Decision added to project assets catalog successfully.');
      navigate(`/projects/${projectId}/decisions`);
    } catch (err) {
      alert('Failed to log decision.');
    } finally {
      setSaving(false);
    }
  };

  const handleAiFill = () => {
    setAssisting(true);
    setTimeout(() => {
      setTitle('Kubernetes Horizontal Pod Autoscaler Metric Source migration');
      setDecType('Architecture');
      setPriority('High');
      setSummary('Migrate HPA resource definitions to scrape custom Prometheus adapter metrics instead of CPU/Memory thresholds.');
      setProblemStatement('Autoscale loops scale nodes too slowly during chat spike concurrency periods.');
      setDecisionMade('Scrape Prometheus workspace query active socket metrics directly.');
      setReason('Provides proactive scaling alerts 4 minutes before VM node constraints break.');
      setAlternatives('Keep VM reserves warm (Rejected due to +$6k budget spikes)');
      setExpectedOutcome('Autoscaler latency drops to < 18 seconds on load tests.');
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
                id="btn-create-dec-back"
                variant="ghost"
                size="sm"
                icon={<ChevronLeft size={14} />}
                onClick={() => navigate(`/projects/${projectId}/decisions`)}
              >
                Cancel
              </Button>
              <div className="h-6 w-px" style={{ background: 'var(--color-border)' }} />
              <div>
                <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                  <Compass size={20} style={{ color: 'var(--color-accent-teal)' }} />
                  Formulate Design Decision
                </h2>
                <p className="text-xs mt-1 text-[var(--color-text-muted)]">
                  Log design choices manually or trigger AI suggestions templates.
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
                    id="dec-create-title"
                    label="Decision Title"
                    required
                    placeholder="E.g., Enforce TLS 1.3 policy on socket routers"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <Select
                  id="dec-create-type"
                  label="Type Category"
                  options={TYPES.map((t) => ({ value: t, label: t }))}
                  value={decType}
                  onChange={(e) => setDecType(e.target.value as DecisionType)}
                />
              </div>

              <Textarea
                id="dec-create-summary"
                label="Executive Summary"
                placeholder="High-level description of this choice..."
                rows={3}
                required
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
              />

              <Textarea
                id="dec-create-problem"
                label="Problem Statement"
                placeholder="What structural concern or bottleneck does this decision solve?"
                rows={3}
                required
                value={problemStatement}
                onChange={(e) => setProblemStatement(e.target.value)}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Textarea
                  id="dec-create-made"
                  label="Decision Made"
                  placeholder="Action guidelines established..."
                  rows={3}
                  required
                  value={decisionMade}
                  onChange={(e) => setDecisionMade(e.target.value)}
                />
                <Textarea
                  id="dec-create-reason"
                  label="Justification Reason"
                  placeholder="Why was this action chosen?"
                  rows={3}
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </div>

              <Textarea
                id="dec-create-alternatives"
                label="Alternatives Considered (one per line)"
                placeholder="E.g. AWS SageMaker pods"
                rows={3}
                value={alternatives}
                onChange={(e) => setAlternatives(e.target.value)}
              />

              <Textarea
                id="dec-create-outcome"
                label="Expected Outcome"
                placeholder="Measured KPIs or performance targets expected..."
                rows={3}
                value={expectedOutcome}
                onChange={(e) => setExpectedOutcome(e.target.value)}
              />

            </div>

            {/* Sidebar parameters */}
            <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4 text-xs" style={{ borderColor: 'var(--color-border)' }}>
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-accent-teal)]">
                Downstream Parameters
              </h4>

              <Select
                id="dec-create-priority"
                label="Priority Alert level"
                options={PRIORITIES.map((p) => ({ value: p, label: p }))}
                value={priority}
                onChange={(e) => setPriority(e.target.value as DecisionPriority)}
              />

              <Input
                id="dec-create-owner"
                label="Decision Owner"
                value={owner}
                onChange={(e) => setOwner(e.target.value)}
              />

              <div className="grid grid-cols-2 gap-3">
                <Input
                  id="dec-create-sprint"
                  label="Sprint Milestone"
                  value={sprint}
                  onChange={(e) => setSprint(e.target.value)}
                />
                <Input
                  id="dec-create-release"
                  label="Target Release"
                  value={release}
                  onChange={(e) => setRelease(e.target.value)}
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
                  Publish Decision
                </Button>
              </div>
            </div>

          </form>

        </main>
      </div>
    </div>
  );
}
