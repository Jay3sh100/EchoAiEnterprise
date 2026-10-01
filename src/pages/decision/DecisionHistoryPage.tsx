// ── DecisionHistoryPage ───────────────────────────────────────────────────────
// Route: /projects/:projectId/decisions/:decisionId/history

import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Clock, History, GitCommit } from 'lucide-react';

import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';
import VersionHistory from '../../components/decision/VersionHistory';

import { useAppData } from '../../hooks/useAppData';
import { getDecisionById, restoreDecisionVersion } from '../../api/decisions';
import type { Decision } from '../../types/decisions';

export default function DecisionHistoryPage() {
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

  const handleRestore = async (verNum: string) => {
    if (!decisionId) return;
    if (confirm(`Are you sure you want to restore this decision to version ${verNum}?`)) {
      try {
        const updated = await restoreDecisionVersion(decisionId, verNum);
        setDec(updated);
        alert(`Successfully restored decision to version ${verNum}.`);
        navigate(`/projects/${projectId}/decisions/${decisionId}`);
      } catch (e) {
        alert('Failed to restore version.');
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

  const sorted = [...dec.versions].sort((a, b) => b.versionNumber.localeCompare(a.versionNumber));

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
                id="btn-dec-history-back"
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
                  <Clock size={20} style={{ color: 'var(--color-accent-teal)' }} />
                  Decision Revisions Timeline
                </h2>
                <p className="text-xs mt-1 text-[var(--color-text-muted)]">
                  Tracking modifications for <strong>{dec.title}</strong> ({dec.id}).
                </p>
              </div>
            </div>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            
            {/* Timeline Panel */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                Revision Log History
              </h3>

              <div className="relative pl-6 border-l flex flex-col gap-6" style={{ borderColor: 'var(--color-border)' }}>
                {sorted.map((ver) => {
                  const isCurrent = ver.versionNumber === dec.version;
                  return (
                    <div key={ver.versionNumber} className="relative flex flex-col gap-1.5 text-xs">
                      {/* Timeline dot */}
                      <div
                        className="absolute -left-[31px] top-0.5 w-3.5 h-3.5 rounded-full flex items-center justify-center border bg-[var(--color-bg-card)] text-[var(--color-text-muted)]"
                        style={{
                          borderColor: isCurrent ? 'var(--color-accent-teal)' : 'var(--color-border)',
                          color: isCurrent ? 'var(--color-accent-teal)' : 'var(--color-text-muted)',
                        }}
                      >
                        <GitCommit size={10} />
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[var(--color-text-primary)]">
                          {ver.versionNumber}
                        </span>
                        {isCurrent && (
                          <span className="px-1 py-0.2 rounded bg-[var(--color-accent-teal)]/10 text-[var(--color-accent-teal)] text-[8px] font-bold uppercase tracking-wider">
                            Current
                          </span>
                        )}
                        <span className="text-[10px] text-[var(--color-text-muted)]">
                          {new Date(ver.createdAt).toLocaleString()}
                        </span>
                      </div>

                      <div className="leading-normal text-[var(--color-text-secondary)]">
                        <p className="font-semibold text-[10px] uppercase text-[var(--color-accent-violet)]">
                          Reason: {ver.reason}
                        </p>
                        <span>Author: {ver.createdBy}</span>
                      </div>

                      {/* Options */}
                      <div className="flex gap-3 mt-1.5">
                        {!isCurrent && (
                          <button
                            type="button"
                            onClick={() => handleRestore(ver.versionNumber)}
                            className="text-[10px] font-bold text-[var(--color-accent-teal)] flex items-center gap-1 hover:underline cursor-pointer"
                          >
                            <History size={11} />
                            Restore Version
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Comparison Panel */}
            <div className="lg:col-span-2">
              <VersionHistory versions={dec.versions} />
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}
