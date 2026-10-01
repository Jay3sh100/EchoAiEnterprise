// ── Organization Intelligence Page ────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { BarChart3, LineChart, PieChart } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import ExecutiveTopNav from '../../components/executive/ExecutiveTopNav';
import { getOrganizationMetrics } from '../../api/executive';
import type { OrganizationMetrics } from '../../types/executive';
import HelpIcon from '../../components/help/HelpIcon';

export default function OrganizationIntelligencePage() {
  const { org: MOCK_ORG } = useAppData();

  const [metrics, setMetrics] = useState<OrganizationMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrganizationMetrics().then((m) => {
      setMetrics(m);
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        <ExecutiveTopNav />
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6 max-w-[1600px] mx-auto w-full custom-scrollbar">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
            <div>
              <h1 className="text-2xl font-black flex items-center">
                Organization Intelligence
                <HelpIcon topicId="organization-intelligence" />
              </h1>
              <p className="text-xs mt-1 text-gray-400">Deep dive into cross-project metrics.</p>
            </div>
            <div className="flex gap-2">
              {['Weekly', 'Monthly', 'Quarterly', 'Yearly'].map(t => (
                <button key={t} className="px-3 py-1.5 text-[10px] font-bold rounded-lg border border-white/10 bg-black/20 hover:bg-white/5">
                  {t}
                </button>
              ))}
            </div>
          </div>

          {loading || !metrics ? (
            <div className="text-xs text-gray-500">Aggregating organizational data...</div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { l: 'Meeting Intelligence', v: `${metrics.meetingIntelligence}%`, i: PieChart, c: '#a855f7', topicId: 'meeting-intelligence' },
                { l: 'Docs Coverage', v: `${metrics.documentationCoverage}%`, i: BarChart3, c: '#3b82f6', topicId: 'documentation-coverage' },
                { l: 'Req Stability', v: `${metrics.requirementStability}%`, i: LineChart, c: '#eab308', topicId: 'requirement-stability' },
                { l: 'Decision Velocity', v: metrics.decisionVelocity, i: BarChart3, c: '#22c55e', topicId: 'decision-velocity' },
                { l: 'Risk Trend', v: metrics.riskTrend, i: LineChart, c: '#ef4444', topicId: 'risk-trend' },
                { l: 'Knowledge Growth', v: metrics.knowledgeGrowth, i: BarChart3, c: '#14b8a6', topicId: 'knowledge-growth' },
                { l: 'Release Readiness', v: `${metrics.releaseReadiness}%`, i: PieChart, c: '#f97316', topicId: 'release-readiness' },
                { l: 'Delivery Confidence', v: `${metrics.deliveryConfidence}%`, i: LineChart, c: '#8b5cf6', topicId: 'delivery-confidence' },
              ].map((m, i) => (
                <div key={i} className="p-5 rounded-xl border border-white/10 bg-[#111] flex flex-col items-center justify-center text-center">
                  <m.i size={24} color={m.c} className="mb-3 opacity-80" />
                  <div className="text-2xl font-black mb-1" style={{ color: m.c }}>{m.v}</div>
                  <div className="text-[10px] uppercase font-bold text-gray-400 flex items-center justify-center">
                    {m.l}
                    <HelpIcon topicId={m.topicId} context={{ currentValue: m.v }} />
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="h-64 rounded-xl border border-white/10 bg-[#111] mt-6 flex items-center justify-center flex-col gap-2">
             <BarChart3 size={32} className="text-gray-600" />
             <div className="text-xs text-gray-500">Interactive charts will be embedded here.</div>
          </div>

        </div>
      </div>
    </div>
  );
}
