// ── DecisionImpactPage ────────────────────────────────────────────────────────
// Route: /projects/:projectId/decisions/:decisionId/impact

import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, AlertTriangle } from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';
import ImpactDashboard from '../../components/decision/ImpactDashboard';

import { useAppData } from '../../hooks/useAppData';
import { getDecisionById } from '../../api/decisions';
import type { Decision } from '../../types/decisions';

export default function DecisionImpactPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId, decisionId } = useParams<{ projectId: string; decisionId: string }>();
  const navigate = useNavigate();

  const [dec, setDec] = useState<Decision | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchDecision = useCallback(async () => {
    if (!decisionId) return;
    setLoading(true);
    try {
      const res = await getDecisionById(decisionId);
      setDec(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [decisionId]);

  useEffect(() => {
    fetchDecision();
  }, [fetchDecision]);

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

  if (!dec) {
    return (
      <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)' }}>
        <Sidebar org={MOCK_ORG} />
        <div className="flex-1 flex flex-col h-screen overflow-y-auto">
          <DashboardHeader org={MOCK_ORG} />
          <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <h2 className="text-xl font-bold">Decision Asset Not Found</h2>
            <Button variant="primary" className="mt-4" onClick={() => navigate(`/projects/${projectId}/decisions`)}>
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
                id="btn-dec-impact-back"
                variant="ghost"
                size="sm"
                icon={<ChevronLeft size={14} />}
                onClick={() => navigate(`/projects/${projectId}/decisions/${decisionId}`)}
              >
                Back to Details
              </Button>
              <div className="h-6 w-px" style={{ background: 'var(--color-border)' }} />
              <div>
                <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                  <AlertTriangle size={20} style={{ color: 'var(--color-accent-teal)' }} />
                  Decision Downstream Impact Cockpit
                </h2>
                <p className="text-xs mt-1 text-[var(--color-text-muted)]">
                  Proactive calculation of affected files and workflows for <strong>{dec.title}</strong>.
                </p>
              </div>
            </div>
          </div>

          {/* Impact Dashboard */}
          <ImpactDashboard decision={dec} />

        </main>
      </div>
    </div>
  );
}
