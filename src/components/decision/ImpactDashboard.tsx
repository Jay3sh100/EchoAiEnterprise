// ── ImpactDashboard Component ────────────────────────────────────────────────
import {
  TrendingDown,
  TrendingUp,
  Activity,
  AlertTriangle,
  Clock,
  Compass,
  FileText,
  Video,
  GitBranch,
  CheckCircle,
  HelpCircle,
  Wrench,
  FileCheck2,
} from 'lucide-react';
import type { Decision } from '../../types/decisions';

interface ImpactDashboardProps {
  decision: Decision;
}

export default function ImpactDashboard({ decision: dec }: ImpactDashboardProps) {
  const recs = dec.aiRecommendations;
  const data = dec.linkedData;

  const getImpactColor = (score: number) => {
    if (score > 80) return 'var(--color-error)';
    if (score > 50) return '#F59E0B';
    return '#3B82F6';
  };

  const getSeverityLabel = (score: number) => {
    if (score > 80) return 'Critical Impact';
    if (score > 50) return 'High Impact';
    if (score > 25) return 'Medium Impact';
    return 'Low Impact';
  };

  // Build metrics elements listing
  const impacts = [
    { label: 'Requirements affected', count: data.requirements?.length || 0, icon: <Compass size={13} className="text-[#3B82F6]" /> },
    { label: 'Documents affected', count: data.documents?.length || 0, icon: <FileText size={13} className="text-[var(--color-accent-teal)]" /> },
    { label: 'Meetings referenced', count: data.meetings?.length || 0, icon: <Video size={13} className="text-[#F59E0B]" /> },
    { label: 'User stories linked', count: data.userStories?.length || 0, icon: <GitBranch size={13} className="text-[var(--color-accent-violet)]" /> },
    { label: 'Development tasks', count: data.tasks?.length || 0, icon: <Wrench size={13} className="text-[#E11D48]" /> },
    { label: 'Test cases validated', count: data.testCases?.length || 0, icon: <FileCheck2 size={13} className="text-[var(--color-success)]" /> },
    { label: 'Target releases', count: data.releases?.length || 0, icon: <CheckCircle size={13} className="text-[#10B981]" /> },
    { label: 'Clients impacted', count: data.clients?.length || 0, icon: <HelpCircle size={13} className="text-[var(--color-text-muted)]" /> },
  ];

  return (
    <div className="flex flex-col gap-6 w-full">
      
      {/* Top statistics section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Severity */}
        <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col justify-between gap-3" style={{ borderColor: 'var(--color-border)' }}>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Calculated Severity</span>
            <Activity size={15} style={{ color: getImpactColor(dec.impactScore) }} />
          </div>
          <div>
            <h4 className="text-2xl font-bold tracking-tight" style={{ color: getImpactColor(dec.impactScore) }}>
              {getSeverityLabel(dec.impactScore)}
            </h4>
            <p className="text-[9px] text-[var(--color-text-muted)] mt-1">Impact index score: {dec.impactScore}%</p>
          </div>
        </div>

        {/* Cost impact */}
        <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col justify-between gap-3" style={{ borderColor: 'var(--color-border)' }}>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Cost Overhead delta</span>
            {recs.estimatedCostImpact.includes('-') ? (
              <TrendingDown size={15} className="text-[var(--color-success)]" />
            ) : (
              <TrendingUp size={15} className="text-[var(--color-error)]" />
            )}
          </div>
          <div>
            <h4 className="text-xl font-bold tracking-tight text-[var(--color-text-primary)]">
              {recs.estimatedCostImpact}
            </h4>
            <p className="text-[9px] text-[var(--color-text-muted)] mt-1">Estimated hardware/licensing budget swing.</p>
          </div>
        </div>

        {/* Timeline shift */}
        <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col justify-between gap-3" style={{ borderColor: 'var(--color-border)' }}>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Timeline impact</span>
            <Clock size={15} className="text-[#F59E0B]" />
          </div>
          <div>
            <h4 className="text-xl font-bold tracking-tight text-[var(--color-text-primary)]">
              {recs.estimatedTimelineImpact}
            </h4>
            <p className="text-[9px] text-[var(--color-text-muted)] mt-1">Sprint schedule postponement duration.</p>
          </div>
        </div>

        {/* Resource shifts */}
        <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col justify-between gap-3" style={{ borderColor: 'var(--color-border)' }}>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Resource shifts</span>
            <AlertTriangle size={15} className="text-[var(--color-accent-teal)]" />
          </div>
          <div>
            <h4 className="text-xl font-bold tracking-tight text-[var(--color-text-primary)]">
              {recs.resourceImpact}
            </h4>
            <p className="text-[9px] text-[var(--color-text-muted)] mt-1">Workload reallocation requirements.</p>
          </div>
        </div>

      </div>

      {/* Before / After Comparison panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Before */}
        <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-3" style={{ borderColor: 'var(--color-border)' }}>
          <span className="text-[9px] font-bold text-[var(--color-error)] uppercase tracking-wider block mb-1">
            - Status Quo (Before this decision)
          </span>
          <p className="text-xs leading-relaxed text-[var(--color-text-muted)] p-4 rounded bg-[var(--color-bg-secondary)]/50 border font-mono" style={{ borderColor: 'var(--color-border)' }}>
            {dec.problemStatement}
          </p>
        </div>

        {/* After */}
        <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-3" style={{ borderColor: 'var(--color-border)' }}>
          <span className="text-[9px] font-bold text-[var(--color-success)] uppercase tracking-wider block mb-1">
            + Action Plan (After implementation)
          </span>
          <p className="text-xs leading-relaxed text-[var(--color-text-primary)] p-4 rounded bg-[var(--color-bg-secondary)]/50 border font-mono" style={{ borderColor: 'var(--color-border)' }}>
            {dec.decisionMade}
          </p>
        </div>

      </div>

      {/* Grid of downstream affected elements counts */}
      <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4" style={{ borderColor: 'var(--color-border)' }}>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-primary)]">
            Downstream Impact Metrics
          </h3>
          <p className="text-[9px] text-[var(--color-text-muted)] mt-0.5">
            AI-modeled count mapping of elements in the project knowledge graph that require revision.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {impacts.map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 border rounded flex flex-col gap-2 relative bg-[var(--color-bg-secondary)]/20"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold uppercase text-[var(--color-text-muted)] truncate max-w-[80px]">
                  {item.label}
                </span>
                {item.icon}
              </div>
              <strong className="text-lg text-[var(--color-text-primary)] leading-none mt-1">
                {item.count} items
              </strong>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
