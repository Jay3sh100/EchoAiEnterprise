// ── Risk Register Page ────────────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight, RefreshCw, Download, FileText, BarChart2, Share2, Link2 } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import { getRisks, getRiskAnalytics, getRiskExecutiveReport, getRiskGraph } from '../../api/risks';
import type { Risk, RiskAnalytics, RiskExecutiveReport as ReportType, RiskGraphData } from '../../types/risks';
import RiskTable from '../../components/risk/RiskTable';
import RiskAnalyticsCharts from '../../components/risk/RiskAnalyticsCharts';
import RiskExecutiveReport from '../../components/risk/RiskExecutiveReport';
import RiskRelationshipGraph from '../../components/risk/RiskRelationshipGraph';

const TABS = [
  { id: 'register',     label: 'Full Register',     icon: FileText },
  { id: 'analytics',    label: 'Analytics',         icon: BarChart2 },
  { id: 'report',       label: 'Executive Report',  icon: Share2 },
  { id: 'relationships',label: 'Knowledge Graph',   icon: Link2 },
] as const;

type TabId = (typeof TABS)[number]['id'];

export default function RiskRegisterPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const pid = projectId ?? 'prj_001';

  const [activeTab, setActiveTab] = useState<TabId>('register');
  const [risks, setRisks] = useState<Risk[]>([]);
  const [analytics, setAnalytics] = useState<RiskAnalytics | null>(null);
  const [report, setReport] = useState<ReportType | null>(null);
  const [graphData, setGraphData] = useState<RiskGraphData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getRisks(pid),
      getRiskAnalytics(pid),
      getRiskExecutiveReport(pid),
      getRiskGraph(pid),
    ]).then(([r, a, e, g]) => {
      setRisks(r);
      setAnalytics(a);
      setReport(e);
      setGraphData(g);
      setLoading(false);
    });
  }, [pid]);

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />
        <div className="p-6 space-y-6 max-w-screen-xl mx-auto w-full">
          
          {/* Header */}
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="flex items-center gap-2 text-xs mb-1" style={{ color: 'var(--color-text-muted)' }}>
                <span>Risks</span>
                <ChevronRight size={12} />
                <span style={{ color: '#ef4444' }}>Register</span>
              </div>
              <h1 className="text-2xl font-black" style={{ color: 'var(--color-text-primary)' }}>
                Enterprise Risk Register
              </h1>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Comprehensive view of all project risks, analytics, relationships, and executive summaries.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-semibold"
                style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-secondary)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <ArrowLeft size={13} /> Back to Dashboard
              </button>
              <button
                type="button"
                className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-semibold"
                style={{ background: '#14b8a620', color: '#14b8a6', border: '1px solid #14b8a630' }}
              >
                <Download size={13} /> Export All
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 flex-wrap">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-2"
                  style={{
                    background: activeTab === tab.id ? '#ef4444' : 'rgba(255,255,255,0.05)',
                    color: activeTab === tab.id ? '#fff' : 'var(--color-text-muted)',
                  }}
                >
                  <Icon size={14} /> {tab.label}
                </button>
              );
            })}
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <RefreshCw size={20} className="animate-spin" style={{ color: 'var(--color-text-muted)' }} />
            </div>
          ) : (
            <>
              {activeTab === 'register' && <RiskTable risks={risks} />}
              {activeTab === 'analytics' && analytics && <RiskAnalyticsCharts analytics={analytics} />}
              {activeTab === 'report' && report && <RiskExecutiveReport report={report} />}
              {activeTab === 'relationships' && graphData && <RiskRelationshipGraph data={graphData} />}
            </>
          )}

        </div>
      </div>
    </div>
  );
}
