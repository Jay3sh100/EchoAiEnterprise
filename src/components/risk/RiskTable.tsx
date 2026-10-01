// ── Risk Table ────────────────────────────────────────────────────────────────
import { useState } from 'react';
import { ChevronUp, ChevronDown, MoreHorizontal, Eye, Edit3, CheckCircle, XCircle, Archive, Trash2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import type { Risk } from '../../types/risks';
import { SeverityBadge, StatusBadge, SourceBadge } from './RiskStatusBadges';

interface RiskTableProps {
  risks: Risk[];
}

type SortKey = 'id' | 'title' | 'severity' | 'probability' | 'riskScore' | 'status' | 'aiConfidence' | 'lastUpdated';

const SEVERITY_ORDER = { Critical: 4, High: 3, Medium: 2, Low: 1 };
const PROB_ORDER = { 'Very High': 4, High: 3, Medium: 2, Low: 1 };

export default function RiskTable({ risks }: RiskTableProps) {
  const navigate = useNavigate();
  const { projectId } = useParams<{ projectId: string }>();
  const pid = projectId ?? 'prj_001';

  const [sortKey, setSortKey] = useState<SortKey>('riskScore');
  const [sortAsc, setSortAsc] = useState(false);
  const [menuOpen, setMenuOpen] = useState<string | null>(null);

  const sorted = [...risks].sort((a, b) => {
    let cmp = 0;
    switch (sortKey) {
      case 'severity': cmp = SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity]; break;
      case 'probability': cmp = PROB_ORDER[a.probability] - PROB_ORDER[b.probability]; break;
      case 'riskScore': cmp = a.riskScore - b.riskScore; break;
      case 'aiConfidence': cmp = a.aiConfidence - b.aiConfidence; break;
      case 'lastUpdated': cmp = a.lastUpdated.localeCompare(b.lastUpdated); break;
      default: cmp = String(a[sortKey]).localeCompare(String(b[sortKey]));
    }
    return sortAsc ? cmp : -cmp;
  });

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(false); }
  };

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return null;
    return sortAsc ? <ChevronUp size={12} /> : <ChevronDown size={12} />;
  };

  const columns: { key: SortKey; label: string; className?: string }[] = [
    { key: 'id', label: 'ID', className: 'w-20' },
    { key: 'title', label: 'Title' },
    { key: 'severity', label: 'Severity', className: 'w-24' },
    { key: 'probability', label: 'Prob.', className: 'w-24' },
    { key: 'riskScore', label: 'Score', className: 'w-16' },
    { key: 'status', label: 'Status', className: 'w-28' },
    { key: 'aiConfidence', label: 'AI Conf.', className: 'w-20' },
    { key: 'lastUpdated', label: 'Updated', className: 'w-28' },
  ];

  return (
    <div className="rounded-xl border overflow-hidden" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr style={{ background: 'var(--color-bg-card)' }}>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`text-left px-4 py-3 font-semibold cursor-pointer hover:opacity-80 select-none ${col.className ?? ''}`}
                  style={{ color: 'var(--color-text-muted)' }}
                  onClick={() => toggleSort(col.key)}
                >
                  <div className="flex items-center gap-1">
                    {col.label} <SortIcon col={col.key} />
                  </div>
                </th>
              ))}
              <th className="w-12 px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {sorted.map((risk) => {
              const updated = new Date(risk.lastUpdated).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
              return (
                <tr
                  key={risk.id}
                  className="border-t cursor-pointer transition-colors hover:bg-white/[0.02]"
                  style={{ borderColor: 'rgba(255,255,255,0.04)' }}
                  onClick={() => navigate(`/projects/${pid}/risks/${risk.id}`)}
                >
                  <td className="px-4 py-3 font-mono font-semibold" style={{ color: '#14b8a6' }}>{risk.id}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-medium truncate max-w-xs" style={{ color: 'var(--color-text-primary)' }}>{risk.title}</span>
                      <div className="flex items-center gap-1.5">
                        <SourceBadge source={risk.source} />
                        <span style={{ color: 'var(--color-text-muted)' }}>{risk.owner}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><SeverityBadge severity={risk.severity} /></td>
                  <td className="px-4 py-3">
                    <span className="text-[11px] font-medium" style={{ color: 'var(--color-text-secondary)' }}>{risk.probability}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-8 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${risk.riskScore}%`,
                            background: risk.riskScore >= 75 ? '#ef4444' : risk.riskScore >= 50 ? '#f59e0b' : '#22c55e',
                          }}
                        />
                      </div>
                      <span className="font-bold" style={{ color: risk.riskScore >= 75 ? '#ef4444' : risk.riskScore >= 50 ? '#f59e0b' : '#22c55e' }}>
                        {risk.riskScore}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={risk.status} /></td>
                  <td className="px-4 py-3">
                    <span className="font-semibold" style={{ color: risk.aiConfidence >= 80 ? '#14b8a6' : '#f59e0b' }}>
                      {risk.aiConfidence}%
                    </span>
                  </td>
                  <td className="px-4 py-3" style={{ color: 'var(--color-text-muted)' }}>{updated}</td>
                  <td className="px-4 py-3 relative">
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setMenuOpen(menuOpen === risk.id ? null : risk.id); }}
                      className="p-1 rounded-md hover:bg-white/5 transition-colors"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      <MoreHorizontal size={14} />
                    </button>
                    {menuOpen === risk.id && (
                      <div
                        className="absolute right-4 top-10 z-50 w-40 rounded-lg border py-1 shadow-xl"
                        style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
                      >
                        {[
                          { icon: Eye, label: 'Open', onClick: () => navigate(`/projects/${pid}/risks/${risk.id}`) },
                          { icon: Edit3, label: 'Edit' },
                          { icon: CheckCircle, label: 'Approve' },
                          { icon: XCircle, label: 'Reject' },
                          { icon: Archive, label: 'Archive' },
                          { icon: Trash2, label: 'Delete' },
                        ].map((item) => (
                          <button
                            key={item.label}
                            type="button"
                            onClick={(e) => { e.stopPropagation(); item.onClick?.(); setMenuOpen(null); }}
                            className="w-full flex items-center gap-2 px-3 py-1.5 text-xs hover:bg-white/5 transition-colors text-left"
                            style={{ color: item.label === 'Delete' ? '#ef4444' : 'var(--color-text-secondary)' }}
                          >
                            <item.icon size={13} /> {item.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
