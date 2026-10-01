// ── Risk History Page ─────────────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight, RefreshCw } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import { getRiskById } from '../../api/risks';
import type { Risk } from '../../types/risks';
import { SeverityBadge, StatusBadge } from '../../components/risk/RiskStatusBadges';
import RiskTimelineWidget from '../../components/risk/RiskTimelineWidget';

export default function RiskHistoryPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId, riskId } = useParams<{ projectId: string; riskId: string }>();
  const navigate = useNavigate();
  const pid = projectId ?? 'prj_001';
  const [risk, setRisk] = useState<Risk | null>(null);

  useEffect(() => {
    if (riskId) {
      getRiskById(pid, riskId).then((r) => setRisk(r ?? null));
    }
  }, [pid, riskId]);

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />
        <div className="p-6 space-y-6 max-w-screen-xl mx-auto w-full">
          {/* Breadcrumb */}
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => navigate(-1)} className="p-1.5 rounded-lg hover:bg-white/5 transition-colors" style={{ color: 'var(--color-text-muted)' }}>
              <ArrowLeft size={16} />
            </button>
            <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--color-text-muted)' }}>
              <span>Risks</span>
              <ChevronRight size={12} />
              <span>{riskId}</span>
              <ChevronRight size={12} />
              <span style={{ color: '#f59e0b' }}>History</span>
            </div>
          </div>

          {!risk ? (
            <div className="flex items-center justify-center h-64">
              <RefreshCw size={20} className="animate-spin" style={{ color: 'var(--color-text-muted)' }} />
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="rounded-xl border p-5" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-mono text-sm font-bold" style={{ color: '#14b8a6' }}>{risk.id}</span>
                  <SeverityBadge severity={risk.severity} />
                  <StatusBadge status={risk.status} />
                  <span className="text-sm font-semibold ml-2" style={{ color: 'var(--color-text-primary)' }}>{risk.title}</span>
                </div>
              </div>

              {/* Full Timeline */}
              <div className="rounded-xl border p-6" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                <h2 className="text-base font-black mb-6" style={{ color: 'var(--color-text-primary)' }}>
                  Complete Risk Lifecycle
                </h2>
                <RiskTimelineWidget events={risk.timeline} />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
