// ── RequirementChangeRequestsPage ─────────────────────────────────────────────
// Route: /projects/:projectId/requirements/change-requests

import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Sparkles, AlertCircle } from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';
import ChangeCard from '../../components/requirement/ChangeCard';

import { useAppData } from '../../hooks/useAppData';
import {
  getChangeRequests,
  acceptChangeRequest,
  rejectChangeRequest,
  reviewChangeRequest,
} from '../../api/requirements';
import type { RequirementChangeRequest } from '../../types/requirements';

export default function RequirementChangeRequestsPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const [changeRequests, setChangeRequests] = useState<RequirementChangeRequest[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchChangeRequests = useCallback(async () => {
    if (!projectId) return;
    setLoading(true);
    try {
      const res = await getChangeRequests(projectId);
      setChangeRequests(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    fetchChangeRequests();
  }, [fetchChangeRequests]);

  const handleAccept = async (id: string) => {
    try {
      await acceptChangeRequest(id);
      alert(`Change Request ${id} ACCEPTED. Requirement specifications store updated successfully.`);
      fetchChangeRequests();
    } catch (err) {
      alert('Failed to accept change request.');
    }
  };

  const handleReject = async (id: string) => {
    try {
      await rejectChangeRequest(id);
      alert(`Change Request ${id} REJECTED.`);
      fetchChangeRequests();
    } catch (err) {
      alert('Failed to reject change request.');
    }
  };

  const handleReview = async (id: string) => {
    try {
      await reviewChangeRequest(id);
      alert(`Change Request ${id} marked as REVIEWED.`);
      fetchChangeRequests();
    } catch (err) {
      alert('Failed to review change request.');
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

        <main className="flex-1 p-6 flex flex-col gap-6 max-w-7xl w-full mx-auto animate-fadeIn">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b pb-4" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex items-center gap-3">
              <Button
                id="btn-cr-back-to-dashboard"
                variant="ghost"
                size="sm"
                icon={<ChevronLeft size={14} />}
                onClick={() => navigate(`/projects/${projectId}/requirements`)}
              >
                Back to Dashboard
              </Button>
              <div className="h-6 w-px" style={{ background: 'var(--color-border)' }} />
              <div>
                <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                  <Sparkles size={20} style={{ color: 'var(--color-accent-teal)' }} />
                  AI Change Detection Backlog
                </h2>
                <p className="text-xs mt-1 text-[var(--color-text-muted)]">
                  Continuous comparison between recent meetings transcripts and approved specs.
                </p>
              </div>
            </div>
          </div>

          {/* Warning banner */}
          <div className="p-4 rounded border bg-amber-500/5 flex gap-3 text-xs" style={{ borderColor: 'rgba(245, 158, 11, 0.2)' }}>
            <AlertCircle className="text-[#F59E0B] shrink-0 mt-0.5" size={16} />
            <div>
              <strong className="text-[var(--color-text-primary)]">AI-Assisted Continuous Sync Active</strong>
              <p className="text-[var(--color-text-muted)] mt-0.5">
                The AI Processing Engine discovered <strong>{changeRequests.filter(cr => cr.status === 'Pending').length} pending changes</strong> in transcripts from recent meetings. Review their impacts and accept them to update the requirements Single Source of Truth.
              </p>
            </div>
          </div>

          {/* Change Requests list */}
          {loading ? (
            <div className="flex justify-center py-16">
              <div className="w-10 h-10 rounded-full border-4 border-[var(--color-accent-teal)]/20 border-t-[var(--color-accent-teal)] animate-spin" />
            </div>
          ) : changeRequests.length === 0 ? (
            <div className="text-center p-16 border rounded bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
              <Sparkles size={36} className="mx-auto mb-2.5 opacity-25 text-[var(--color-text-muted)]" />
              <p className="font-semibold text-sm">No new change requests detected</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {changeRequests.map((cr) => (
                <ChangeCard
                  key={cr.id}
                  changeRequest={cr}
                  onAccept={handleAccept}
                  onReject={handleReject}
                  onReview={handleReview}
                />
              ))}
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
