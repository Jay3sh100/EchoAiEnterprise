// ── Risk Details Page ─────────────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronRight, RefreshCw, ArrowLeft, AlertTriangle, Eye, Sparkles, Shield, Clock,
  MessageSquare, FileText, ShieldCheck, Link2, Target, Wrench,
} from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import { getRiskById } from '../../api/risks';
import type { Risk } from '../../types/risks';
import { SeverityBadge, StatusBadge, SourceBadge, ProbabilityBadge } from '../../components/risk/RiskStatusBadges';
import RiskRootCausePanel from '../../components/risk/RiskRootCausePanel';
import RiskMitigationCard from '../../components/risk/RiskMitigationCard';
import RiskTimelineWidget from '../../components/risk/RiskTimelineWidget';

const TABS = [
  { id: 'overview',     label: 'Overview',      icon: Eye },
  { id: 'rootcause',    label: 'Root Cause',    icon: Sparkles },
  { id: 'mitigation',   label: 'Mitigation',    icon: Wrench },
  { id: 'history',      label: 'History',       icon: Clock },
  { id: 'dependencies', label: 'Dependencies',  icon: Link2 },
  { id: 'meetings',     label: 'Meetings',      icon: MessageSquare },
  { id: 'requirements', label: 'Requirements',  icon: FileText },
  { id: 'decisions',    label: 'Decisions',     icon: ShieldCheck },
  { id: 'comments',     label: 'Comments',      icon: MessageSquare },
  { id: 'ai-insights',  label: 'AI Insights',   icon: Sparkles },
] as const;

type TabId = (typeof TABS)[number]['id'];

export default function RiskDetailsPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId, riskId } = useParams<{ projectId: string; riskId: string }>();
  const navigate = useNavigate();
  const pid = projectId ?? 'prj_001';
  const [risk, setRisk] = useState<Risk | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>('overview');

  useEffect(() => {
    if (riskId) {
      getRiskById(pid, riskId).then((r) => setRisk(r ?? null));
    }
  }, [pid, riskId]);

  if (!risk) {
    return (
      <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
        <Sidebar org={MOCK_ORG} />
        <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
          <DashboardHeader org={MOCK_ORG} />
          <div className="flex items-center justify-center h-64">
            <RefreshCw size={20} className="animate-spin" style={{ color: 'var(--color-text-muted)' }} />
          </div>
        </div>
      </div>
    );
  }

  const scoreColor = risk.riskScore >= 75 ? '#ef4444' : risk.riskScore >= 50 ? '#f59e0b' : '#22c55e';

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />
        <div className="p-6 space-y-6 max-w-screen-xl mx-auto w-full">

          {/* Breadcrumb + Back */}
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => navigate(`/projects/${pid}/risks`)} className="p-1.5 rounded-lg hover:bg-white/5 transition-colors" style={{ color: 'var(--color-text-muted)' }}>
              <ArrowLeft size={16} />
            </button>
            <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--color-text-muted)' }}>
              <span>Risks</span>
              <ChevronRight size={12} />
              <span style={{ color: '#ef4444' }}>{risk.id}</span>
            </div>
          </div>

          {/* Risk Header Card */}
          <div className="rounded-2xl border p-6" style={{ background: 'var(--color-bg-secondary)', borderColor: `${scoreColor}30` }}>
            <div className="flex flex-col md:flex-row gap-6">
              {/* Score */}
              <div className="flex flex-col items-center gap-2">
                <div className="relative w-28 h-28">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                    <circle cx="50" cy="50" r="42" fill="none" stroke={scoreColor} strokeWidth="8" strokeDasharray={`${risk.riskScore * 2.64} 264`} strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-black" style={{ color: scoreColor }}>{risk.riskScore}</span>
                    <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>Risk Score</span>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 space-y-3">
                <div className="flex flex-wrap gap-2">
                  <SeverityBadge severity={risk.severity} />
                  <StatusBadge status={risk.status} />
                  <SourceBadge source={risk.source} />
                  <ProbabilityBadge probability={risk.probability} />
                </div>
                <h1 className="text-xl font-black" style={{ color: 'var(--color-text-primary)' }}>
                  {risk.title}
                </h1>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                  {risk.description}
                </p>
                <div className="flex flex-wrap gap-4 text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                  <span className="flex items-center gap-1"><Target size={11} /> Owner: <strong style={{ color: 'var(--color-text-secondary)' }}>{risk.owner}</strong></span>
                  <span className="flex items-center gap-1"><Clock size={11} /> Created: {new Date(risk.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                  <span className="flex items-center gap-1"><Shield size={11} /> ETA: {new Date(risk.expectedResolution).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                  {risk.source === 'AI' && (
                    <span className="flex items-center gap-1" style={{ color: '#14b8a6' }}><Sparkles size={11} /> AI Confidence: {risk.aiConfidence}%</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 flex-wrap">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold transition-all"
                style={{
                  background: activeTab === tab.id ? '#ef4444' : 'rgba(255,255,255,0.05)',
                  color: activeTab === tab.id ? '#fff' : 'var(--color-text-muted)',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {[
                { label: 'Business Impact', value: risk.businessImpact, color: '#f97316' },
                { label: 'Technical Impact', value: risk.technicalImpact, color: '#6366f1' },
                { label: 'Financial Impact', value: risk.financialImpact, color: '#ef4444' },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border p-4" style={{ background: 'var(--color-bg-secondary)', borderColor: `${item.color}25` }}>
                  <h4 className="text-xs font-semibold mb-2 flex items-center gap-1.5" style={{ color: item.color }}>
                    <AlertTriangle size={13} /> {item.label}
                  </h4>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>{item.value}</p>
                </div>
              ))}
              <div className="rounded-xl border p-4" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                <h4 className="text-xs font-semibold mb-2" style={{ color: 'var(--color-text-muted)' }}>Affected Teams</h4>
                <div className="flex flex-wrap gap-1.5">
                  {risk.affectedTeams.map((team) => (
                    <span key={team} className="text-[11px] px-2 py-1 rounded-lg" style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-secondary)' }}>
                      {team}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rootcause' && (
            <RiskRootCausePanel rootCauses={risk.rootCauses} detectionReason={risk.aiInsights.detectionReason} />
          )}

          {activeTab === 'mitigation' && (
            <div className="space-y-4">
              <div className="px-4 py-3 rounded-xl text-xs flex items-start gap-2" style={{ background: '#6366f110', color: '#6366f1' }}>
                <Wrench size={14} className="shrink-0 mt-0.5" />
                <span>AI-recommended mitigation steps. Assign owners, approve actions, and track progress to reduce risk.</span>
              </div>
              {risk.mitigationSteps.map((step) => (
                <RiskMitigationCard key={step.id} step={step} />
              ))}
              {risk.mitigationSteps.length === 0 && (
                <div className="text-center py-12 text-xs" style={{ color: 'var(--color-text-muted)' }}>No mitigation steps defined yet.</div>
              )}
            </div>
          )}

          {activeTab === 'history' && (
            <div className="rounded-xl border p-6" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
              <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--color-text-primary)' }}>Risk Lifecycle</h3>
              <RiskTimelineWidget events={risk.timeline} />
            </div>
          )}

          {activeTab === 'dependencies' && (
            <div className="space-y-3">
              {risk.linkedData.dependencies.length > 0 ? risk.linkedData.dependencies.map((dep) => (
                <div key={dep.id} className="rounded-xl border p-4 flex items-center gap-3" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                  <Link2 size={15} color="#f97316" />
                  <div className="flex-1">
                    <span className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>{dep.title}</span>
                    <span className="text-[11px] ml-2 px-2 py-0.5 rounded-full" style={{ background: '#f9731620', color: '#f97316' }}>{dep.relationType}</span>
                  </div>
                  <span className="font-mono text-[11px]" style={{ color: '#14b8a6' }}>{dep.id}</span>
                </div>
              )) : (
                <div className="text-center py-12 text-xs" style={{ color: 'var(--color-text-muted)' }}>No dependencies linked.</div>
              )}
            </div>
          )}

          {activeTab === 'meetings' && (
            <div className="space-y-3">
              {risk.linkedData.meetings.map((m) => (
                <div key={m.id} className="rounded-xl border p-4 flex items-center gap-3" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                  <MessageSquare size={15} color="#14b8a6" />
                  <div className="flex-1">
                    <span className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>{m.title}</span>
                  </div>
                  <span className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>{m.date}</span>
                </div>
              ))}
              {risk.linkedData.meetings.length === 0 && (
                <div className="text-center py-12 text-xs" style={{ color: 'var(--color-text-muted)' }}>No meetings linked.</div>
              )}
            </div>
          )}

          {activeTab === 'requirements' && (
            <div className="space-y-3">
              {risk.linkedData.requirements.map((r) => (
                <div key={r.id} className="rounded-xl border p-4 flex items-center gap-3" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                  <FileText size={15} color="#6366f1" />
                  <div className="flex-1">
                    <span className="font-mono text-[11px] font-bold mr-2" style={{ color: '#14b8a6' }}>{r.id}</span>
                    <span className="text-xs" style={{ color: 'var(--color-text-primary)' }}>{r.title}</span>
                  </div>
                  <span className="text-[11px] px-2 py-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-muted)' }}>{r.type}</span>
                </div>
              ))}
              {risk.linkedData.requirements.length === 0 && (
                <div className="text-center py-12 text-xs" style={{ color: 'var(--color-text-muted)' }}>No requirements linked.</div>
              )}
            </div>
          )}

          {activeTab === 'decisions' && (
            <div className="space-y-3">
              {risk.linkedData.decisions.map((d) => (
                <div key={d.id} className="rounded-xl border p-4 flex items-center gap-3" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                  <ShieldCheck size={15} color="#8b5cf6" />
                  <div className="flex-1">
                    <span className="font-mono text-[11px] font-bold mr-2" style={{ color: '#14b8a6' }}>{d.id}</span>
                    <span className="text-xs" style={{ color: 'var(--color-text-primary)' }}>{d.title}</span>
                  </div>
                  <span className="text-[11px] px-2 py-0.5 rounded-full" style={{ background: d.status === 'Pending' ? '#f59e0b20' : '#22c55e20', color: d.status === 'Pending' ? '#f59e0b' : '#22c55e' }}>{d.status}</span>
                </div>
              ))}
              {risk.linkedData.decisions.length === 0 && (
                <div className="text-center py-12 text-xs" style={{ color: 'var(--color-text-muted)' }}>No decisions linked.</div>
              )}
            </div>
          )}

          {activeTab === 'comments' && (
            <div className="space-y-3">
              {risk.comments.map((c) => (
                <div key={c.id} className="rounded-xl border p-4" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold" style={{ background: '#14b8a620', color: '#14b8a6' }}>
                      {c.author.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div>
                      <span className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>{c.author}</span>
                      <span className="text-[10px] ml-2" style={{ color: 'var(--color-text-muted)' }}>{c.role}</span>
                    </div>
                    <span className="text-[10px] ml-auto" style={{ color: 'var(--color-text-muted)' }}>
                      {new Date(c.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>{c.text}</p>
                </div>
              ))}
              {risk.comments.length === 0 && (
                <div className="text-center py-12 text-xs" style={{ color: 'var(--color-text-muted)' }}>No comments yet.</div>
              )}
            </div>
          )}

          {activeTab === 'ai-insights' && (
            <div className="space-y-4">
              {/* Detection Source */}
              <div className="rounded-xl border p-4" style={{ background: 'var(--color-bg-secondary)', borderColor: '#14b8a625' }}>
                <h4 className="text-xs font-semibold mb-2 flex items-center gap-1.5" style={{ color: '#14b8a6' }}>
                  <Sparkles size={13} /> AI Detection Source
                </h4>
                <div className="rounded-lg p-3 text-xs" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <div className="flex gap-4 mb-2" style={{ color: 'var(--color-text-muted)' }}>
                    <span>Type: <strong style={{ color: 'var(--color-text-secondary)' }}>{risk.aiInsights.detectionSource.type}</strong></span>
                    <span>Source: <strong style={{ color: 'var(--color-text-secondary)' }}>{risk.aiInsights.detectionSource.sourceTitle}</strong></span>
                  </div>
                  {risk.aiInsights.detectionSource.snippet && (
                    <code className="text-[11px] block p-2 rounded" style={{ background: 'var(--color-bg-card)', color: '#14b8a6' }}>
                      {risk.aiInsights.detectionSource.snippet}
                    </code>
                  )}
                </div>
              </div>

              {/* Confidence Breakdown */}
              <div className="rounded-xl border p-4" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                <h4 className="text-xs font-semibold mb-3" style={{ color: 'var(--color-text-muted)' }}>Confidence Breakdown</h4>
                <div className="space-y-2">
                  {risk.aiInsights.confidenceBreakdown.map((item) => (
                    <div key={item.factor} className="flex items-center gap-3">
                      <span className="text-[11px] w-40 truncate" style={{ color: 'var(--color-text-secondary)' }}>{item.factor}</span>
                      <div className="flex-1 h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                        <div className="h-full rounded-full" style={{ width: `${item.score}%`, background: item.score >= 80 ? '#22c55e' : '#f59e0b' }} />
                      </div>
                      <span className="text-[11px] font-bold w-10 text-right" style={{ color: item.score >= 80 ? '#22c55e' : '#f59e0b' }}>{item.score}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Similar Historical Risks */}
              {risk.aiInsights.similarHistoricalRisks.length > 0 && (
                <div className="rounded-xl border p-4" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                  <h4 className="text-xs font-semibold mb-3" style={{ color: 'var(--color-text-muted)' }}>Similar Historical Risks</h4>
                  {risk.aiInsights.similarHistoricalRisks.map((hr) => (
                    <div key={hr.id} className="flex items-center gap-3 p-2.5 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)' }}>
                      <span className="font-mono text-[11px] font-bold" style={{ color: '#14b8a6' }}>{hr.id}</span>
                      <span className="flex-1 text-xs" style={{ color: 'var(--color-text-secondary)' }}>{hr.title}</span>
                      <span className="text-[11px]" style={{ color: '#8b5cf6' }}>{hr.similarity}% match</span>
                      <span className="text-[11px]" style={{ color: '#22c55e' }}>{hr.outcome}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* AI Recommendations */}
              <div className="rounded-xl border p-4" style={{ background: 'var(--color-bg-secondary)', borderColor: '#22c55e25' }}>
                <h4 className="text-xs font-semibold mb-2 flex items-center gap-1.5" style={{ color: '#22c55e' }}>
                  <Shield size={13} /> AI Recommendations
                </h4>
                <div className="space-y-1.5">
                  {risk.aiInsights.aiRecommendations.map((rec, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                      <span className="shrink-0" style={{ color: '#22c55e' }}>•</span>
                      {rec}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
