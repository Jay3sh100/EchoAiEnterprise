// ── Project Intelligence Dashboard ────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BrainCircuit, Search, ChevronRight, RefreshCw, Download, Zap, Database, CheckCircle2 } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import { getIntelligenceSummary, getKnowledgeGraph } from '../../api/intelligence';
import type { IntelligenceDashboardSummary, KnowledgeGraphData } from '../../types/intelligence';
import AIExplanationCard from '../../components/intelligence/AIExplanationCard';
import KnowledgeGraph from '../../components/intelligence/KnowledgeGraph';
import UniversalSearchModal from '../../components/intelligence/UniversalSearchModal';
import { AiFeatureWrapper } from '../../components/ui/AiFeatureWrapper';
import HelpIcon from '../../components/help/HelpIcon';

export default function ProjectIntelligenceDashboardPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const pid = projectId ?? 'prj_001';

  const [summary, setSummary] = useState<IntelligenceDashboardSummary | null>(null);
  const [graphData, setGraphData] = useState<KnowledgeGraphData | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    Promise.all([
      getIntelligenceSummary(pid),
      getKnowledgeGraph(pid)
    ]).then(([s, g]) => {
      setSummary(s);
      setGraphData(g);
      setLoading(false);
    });
  }, [pid]);

  const tabs = [
    { label: 'Timeline', href: `/projects/${pid}/intelligence/timeline` },
    { label: 'Knowledge Graph', href: `/projects/${pid}/intelligence/graph` },
    { label: 'Reasoning Explorer', href: `/projects/${pid}/intelligence/reasoning` },
    { label: 'Predictions', href: `/projects/${pid}/intelligence/predictions` },
    { label: 'Coverage', href: `/projects/${pid}/intelligence/coverage` },
    { label: 'Relationships', href: `/projects/${pid}/intelligence/relationships` },
    { label: 'Learning Center', href: `/projects/${pid}/intelligence/learning` },
    { label: 'Reports', href: `/projects/${pid}/intelligence/reports` },
  ];

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />
        
        {/* Top Tab Bar (Secondary Nav) */}
        <div className="border-b px-6 flex items-center gap-6 overflow-x-auto custom-scrollbar whitespace-nowrap" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}>
          <button type="button" className="py-3 border-b-2 text-xs font-bold" style={{ borderColor: '#14b8a6', color: '#14b8a6' }}>
            Dashboard
          </button>
          {tabs.map((tab) => (
            <button key={tab.label} type="button" onClick={() => navigate(tab.href)} className="py-3 border-b-2 border-transparent text-xs font-medium hover:text-white transition-colors" style={{ color: 'var(--color-text-muted)' }}>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 space-y-6 max-w-screen-xl mx-auto w-full flex-1 flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
            <div>
              <div className="flex items-center gap-2 text-xs mb-1" style={{ color: 'var(--color-text-muted)' }}>
                <span>EchoAI Engine</span>
                <ChevronRight size={12} />
                <span style={{ color: '#14b8a6' }}>Project Intelligence</span>
              </div>
              <h1 className="text-2xl font-black flex items-center gap-2" style={{ color: 'var(--color-text-primary)' }}>
                Project Intelligence Engine <BrainCircuit size={22} color="#14b8a6" />
                <HelpIcon topicId="project-intelligence" />
              </h1>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                The central AI brain continuously reasoning over all project assets and activities.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-semibold"
                style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-secondary)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <Search size={13} /> Search Intelligence <kbd className="ml-2 font-mono text-[9px] bg-black/20 px-1 rounded">⌘K</kbd>
              </button>
              <button
                type="button"
                className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-semibold"
                style={{ background: '#14b8a620', color: '#14b8a6', border: '1px solid #14b8a630' }}
              >
                <RefreshCw size={13} /> Sync AI
              </button>
            </div>
          </div>

          <AiFeatureWrapper features={['Automated Knowledge Graph', 'AI Conflict Detection', 'Project Reasoning Explorer', 'AI Predictions']}>
            {loading || !summary || !graphData ? (
              <div className="flex items-center justify-center h-64 flex-1">
                <RefreshCw size={20} className="animate-spin" style={{ color: 'var(--color-text-muted)' }} />
              </div>
            ) : (
              <div className="space-y-6">
                {/* Summary Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {[
                    { label: 'Knowledge Coverage', val: `${summary.knowledgeCoverage}%`, icon: Database, color: '#3b82f6', topicId: 'knowledge-coverage' },
                    { label: 'Project Understanding', val: summary.projectUnderstanding, icon: BrainCircuit, color: '#14b8a6', topicId: 'project-understanding' },
                    { label: 'Connected Assets', val: summary.connectedAssets, icon: Zap, color: '#f59e0b', topicId: 'connected-assets' },
                    { label: 'AI Confidence', val: `${summary.aiConfidence}%`, icon: CheckCircle2, color: '#22c55e', topicId: 'ai-confidence' },
                    { label: 'Knowledge Growth', val: `+${summary.knowledgeGrowth}%`, icon: RefreshCw, color: '#8b5cf6', topicId: 'knowledge-growth' },
                  ].map((m, i) => (
                    <div key={i} className="rounded-xl border p-3 flex flex-col gap-2 relative overflow-hidden" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                      <div className="absolute -right-2 -bottom-2 opacity-10">
                        <m.icon size={48} color={m.color} />
                      </div>
                      <div className="text-[10px] uppercase font-bold flex items-center gap-1 z-10" style={{ color: 'var(--color-text-muted)' }}>
                        {m.label}
                        <HelpIcon topicId={m.topicId} context={{ currentValue: m.val }} />
                      </div>
                      <div className="text-xl font-black z-10" style={{ color: m.color }}>{m.val}</div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Graph Preview */}
                  <div className="lg:col-span-2 rounded-xl border p-5 flex flex-col" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>Knowledge Graph Preview</h2>
                      <button type="button" onClick={() => navigate(`/projects/${pid}/intelligence/graph`)} className="text-[10px] font-bold text-[#14b8a6] hover:underline">
                        Explore Full Graph
                      </button>
                    </div>
                    <div className="flex-1 min-h-[300px]">
                      <KnowledgeGraph data={graphData} />
                    </div>
                  </div>

                  {/* Right Column: Discoveries & Recommendations */}
                  <div className="space-y-6">
                    {/* AI Recommendations */}
                    <div className="rounded-xl border p-5" style={{ background: 'var(--color-bg-secondary)', borderColor: '#14b8a630' }}>
                      <h3 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: '#14b8a6' }}>
                        <BrainCircuit size={15} /> AI Recommendations
                      </h3>
                      <div className="space-y-2">
                        {summary.aiRecommendations.map((rec, idx) => (
                          <div key={idx} className="text-xs p-2.5 rounded-lg border flex items-start gap-2" style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.05)', color: 'var(--color-text-secondary)' }}>
                            <ChevronRight size={14} className="shrink-0 mt-0.5 opacity-50" />
                            <span>{rec}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Latest Discoveries */}
                    <div className="rounded-xl border p-5" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                      <h3 className="text-sm font-semibold mb-3 text-white">Latest AI Discoveries</h3>
                      <div className="space-y-3">
                        {summary.latestDiscoveries.map((disc) => (
                          <div key={disc.id} className="text-xs border-l-2 pl-3 py-1" style={{ borderColor: '#8b5cf6' }}>
                            <div style={{ color: 'var(--color-text-primary)' }}>{disc.text}</div>
                            <div className="text-[9px] mt-1" style={{ color: 'var(--color-text-muted)' }}>{disc.time}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Missing Knowledge */}
                    <div className="rounded-xl border p-5" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                      <h3 className="text-sm font-semibold mb-3 text-[#ef4444]">Missing Knowledge</h3>
                      <div className="space-y-2">
                        {summary.missingKnowledge.map((miss) => (
                          <div key={miss.id} className="text-xs flex items-center justify-between p-2 rounded bg-black/20">
                            <span className="truncate pr-2" style={{ color: 'var(--color-text-secondary)' }}>{miss.text}</span>
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded" style={{ background: miss.severity === 'High' ? '#ef444420' : '#f59e0b20', color: miss.severity === 'High' ? '#ef4444' : '#f59e0b' }}>
                              {miss.severity}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Conflicting Info Callout */}
                {summary.conflictingInformation.length > 0 && (
                  <div className="rounded-xl border p-5" style={{ background: '#ef44440a', borderColor: '#ef444430' }}>
                    <h3 className="text-sm font-semibold mb-3 text-[#ef4444] flex items-center gap-2">
                      Conflicting Information Detected
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {summary.conflictingInformation.map((c) => (
                        <AIExplanationCard 
                          key={c.id} 
                          title={`Conflict: ${c.issue}`} 
                          summary={`AI found contradictions regarding "${c.issue}" between: ${c.sources.join(' and ')}.`} 
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </AiFeatureWrapper>
        </div>
      </div>

      {graphData && (
        <UniversalSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} data={graphData} />
      )}
    </div>
  );
}
