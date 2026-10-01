// ── RequirementTraceabilityPage ──────────────────────────────────────────────
// Route: /projects/:projectId/requirements/:requirementId/traceability

import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, GitBranch } from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';
import TraceabilityMatrix from '../../components/requirement/TraceabilityMatrix';

import { useAppData } from '../../hooks/useAppData';
import { getRequirementById } from '../../api/requirements';
import type { Requirement } from '../../types/requirements';

export default function RequirementTraceabilityPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId, requirementId } = useParams<{ projectId: string; requirementId: string }>();
  const navigate = useNavigate();

  const [req, setReq] = useState<Requirement | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchRequirement = useCallback(async () => {
    if (!requirementId) return;
    setLoading(true);
    try {
      const res = await getRequirementById(requirementId);
      setReq(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [requirementId]);

  useEffect(() => {
    fetchRequirement();
  }, [fetchRequirement]);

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

  if (!req) {
    return (
      <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)' }}>
        <Sidebar org={MOCK_ORG} />
        <div className="flex-1 flex flex-col h-screen overflow-y-auto">
          <DashboardHeader org={MOCK_ORG} />
          <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <h2 className="text-xl font-bold">Requirement Not Found</h2>
            <Button variant="primary" className="mt-4" onClick={() => navigate(`/projects/${projectId}/requirements`)}>
              Back to Dashboard
            </Button>
          </main>
        </div>
      </div>
    );
  }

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
                id="btn-traceability-back-details"
                variant="ghost"
                size="sm"
                icon={<ChevronLeft size={14} />}
                onClick={() => navigate(`/projects/${projectId}/requirements/${requirementId}`)}
              >
                Back to Details
              </Button>
              <div className="h-6 w-px" style={{ background: 'var(--color-border)' }} />
              <div>
                <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                  <GitBranch size={20} style={{ color: 'var(--color-accent-teal)' }} />
                  Traceability Flow Diagram
                </h2>
                <p className="text-xs mt-1 text-[var(--color-text-muted)]">
                  Requirement lifecycle mapped to releases for <strong>{req.title}</strong>.
                </p>
              </div>
            </div>
          </div>

          {/* Traceability Grid Map */}
          <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
            <TraceabilityMatrix requirement={req} />
          </div>

        </main>
      </div>
    </div>
  );
}
