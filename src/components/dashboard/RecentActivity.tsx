// ── Recent Activity Section ───────────────────────────────────────────────────
import { useState } from 'react';
import { Video, FileText, FolderKanban, Users, ArrowUpRight, Clock } from 'lucide-react';
import { cn } from '../../utils/helpers';
import { useAppData } from '../../hooks/useAppData';
import type {
  ActivityMeeting,
  ActivityDocument,
  ActivityProject,
  ActivityMember,
} from '../../types/dashboard';

// ── Status badge ──────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, { bg: string; text: string; dot: string; label: string }> = {
    live: {
      bg: 'var(--color-error)/12',
      text: 'var(--color-error)',
      dot: 'var(--color-error)',
      label: 'Live',
    },
    scheduled: {
      bg: 'var(--color-warning)/12',
      text: 'var(--color-warning)',
      dot: 'var(--color-warning)',
      label: 'Scheduled',
    },
    completed: {
      bg: 'var(--color-success)/12',
      text: 'var(--color-success)',
      dot: 'var(--color-success)',
      label: 'Completed',
    },
    active: {
      bg: 'var(--color-accent-teal)/12',
      text: 'var(--color-accent-teal)',
      dot: 'var(--color-accent-teal)',
      label: 'Active',
    },
    planning: {
      bg: 'var(--color-info)/12',
      text: 'var(--color-info)',
      dot: 'var(--color-info)',
      label: 'Planning',
    },
    paused: {
      bg: 'var(--color-text-muted)/12',
      text: 'var(--color-text-muted)',
      dot: 'var(--color-text-muted)',
      label: 'Paused',
    },
    pending: {
      bg: 'var(--color-warning)/12',
      text: 'var(--color-warning)',
      dot: 'var(--color-warning)',
      label: 'Pending',
    },
    inactive: {
      bg: 'var(--color-text-muted)/12',
      text: 'var(--color-text-muted)',
      dot: 'var(--color-text-muted)',
      label: 'Inactive',
    },
  };

  const s = styles[status] ?? styles.completed;

  return (
    <span
      className="inline-flex items-center gap-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-full"
      style={{ background: s.bg, color: s.text }}
    >
      <span
        className={cn('w-1.5 h-1.5 rounded-full', status === 'live' && 'animate-pulse')}
        style={{ background: s.dot }}
      />
      {s.label}
    </span>
  );
}

// ── Doc type badge ────────────────────────────────────────────────────────────
const DOC_COLORS: Record<string, string> = {
  report: '#3B82F6',
  proposal: 'var(--color-accent-violet)',
  summary: 'var(--color-accent-teal)',
  brief: '#F59E0B',
  spec: '#EC4899',
};

// ── Progress bar ──────────────────────────────────────────────────────────────
function ProgressBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="flex-1 h-1.5 rounded-full overflow-hidden"
        style={{ background: 'var(--color-border)' }}
      >
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${value}%`, background: color }}
        />
      </div>
      <span className="text-[11px] font-medium w-8 text-right" style={{ color: 'var(--color-text-muted)' }}>
        {value}%
      </span>
    </div>
  );
}

// ── Avatar initials ───────────────────────────────────────────────────────────
function Avatar({ name, size = 'sm' }: { name: string; size?: 'sm' | 'md' }) {
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  const hue = name.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360;

  const dim = size === 'sm' ? 'w-7 h-7 text-xs' : 'w-9 h-9 text-sm';

  return (
    <div
      className={cn('rounded-full flex items-center justify-center font-semibold shrink-0', dim)}
      style={{ background: `hsl(${hue}, 60%, 25%)`, color: `hsl(${hue}, 80%, 75%)` }}
    >
      {initials}
    </div>
  );
}

// ── Row components ────────────────────────────────────────────────────────────
function MeetingRow({ item }: { item: ActivityMeeting }) {
  return (
    <div
      className="flex items-center gap-3 py-3 px-4 rounded-[var(--radius-sm)] border transition-colors hover:bg-[var(--color-bg-card-hover)] group cursor-pointer"
      style={{ borderColor: 'transparent' }}
    >
      <div
        className="w-8 h-8 rounded-[var(--radius-sm)] flex items-center justify-center shrink-0"
        style={{ background: 'var(--color-error)/12', color: 'var(--color-error)' }}
      >
        <Video size={15} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate" style={{ color: 'var(--color-text-primary)' }}>
          {item.title}
        </p>
        <p className="text-[11px] mt-0.5 flex items-center gap-1.5" style={{ color: 'var(--color-text-muted)' }}>
          <Users size={10} />
          {item.participants} participants · {item.date}
          {item.duration !== '—' && (
            <>
              {' '}·{' '}
              <Clock size={10} />
              {item.duration}
            </>
          )}
        </p>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: 'var(--color-bg-card)', color: 'var(--color-text-muted)' }}>
          {item.workspace}
        </span>
        <StatusBadge status={item.status} />
        <ArrowUpRight
          size={13}
          className="opacity-0 group-hover:opacity-60 transition-opacity"
          style={{ color: 'var(--color-text-muted)' }}
        />
      </div>
    </div>
  );
}

function DocumentRow({ item }: { item: ActivityDocument }) {
  const color = DOC_COLORS[item.type] ?? 'var(--color-text-muted)';
  return (
    <div
      className="flex items-center gap-3 py-3 px-4 rounded-[var(--radius-sm)] transition-colors hover:bg-[var(--color-bg-card-hover)] group cursor-pointer"
    >
      <div
        className="w-8 h-8 rounded-[var(--radius-sm)] flex items-center justify-center shrink-0"
        style={{ background: `${color}18`, color }}
      >
        <FileText size={15} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate" style={{ color: 'var(--color-text-primary)' }}>
          {item.title}
        </p>
        <p className="text-[11px] mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
          by {item.author} · {item.updatedAt}
        </p>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <span
          className="text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize"
          style={{ background: `${color}15`, color }}
        >
          {item.type}
        </span>
        <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: 'var(--color-bg-card)', color: 'var(--color-text-muted)' }}>
          {item.workspace}
        </span>
        <ArrowUpRight
          size={13}
          className="opacity-0 group-hover:opacity-60 transition-opacity"
          style={{ color: 'var(--color-text-muted)' }}
        />
      </div>
    </div>
  );
}

function ProjectRow({ item }: { item: ActivityProject }) {
  const progressColor =
    item.progress === 100
      ? 'var(--color-success)'
      : item.status === 'active'
        ? 'var(--color-accent-teal)'
        : 'var(--color-info)';

  return (
    <div className="flex items-start gap-3 py-3 px-4 rounded-[var(--radius-sm)] transition-colors hover:bg-[var(--color-bg-card-hover)] group cursor-pointer">
      <div
        className="w-8 h-8 rounded-[var(--radius-sm)] flex items-center justify-center shrink-0 mt-0.5"
        style={{ background: 'var(--color-accent-teal)/12', color: 'var(--color-accent-teal)' }}
      >
        <FolderKanban size={15} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <p className="text-sm font-medium truncate" style={{ color: 'var(--color-text-primary)' }}>
            {item.name}
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: 'var(--color-bg-card)', color: 'var(--color-text-muted)' }}>
              {item.workspace}
            </span>
            <StatusBadge status={item.status} />
            <ArrowUpRight
              size={13}
              className="opacity-0 group-hover:opacity-60 transition-opacity"
              style={{ color: 'var(--color-text-muted)' }}
            />
          </div>
        </div>
        <ProgressBar value={item.progress} color={progressColor} />
        <p className="text-[11px] mt-1 flex items-center gap-2" style={{ color: 'var(--color-text-muted)' }}>
          <Users size={10} />
          {item.members} members · Due {item.dueDate}
        </p>
      </div>
    </div>
  );
}

function MemberRow({ item }: { item: ActivityMember }) {
  const ROLE_COLORS: Record<string, string> = {
    Owner: 'var(--color-error)',
    Admin: 'var(--color-accent-violet)',
    Member: 'var(--color-accent-teal)',
    Viewer: 'var(--color-text-muted)',
  };
  const roleColor = ROLE_COLORS[item.role] ?? 'var(--color-text-muted)';

  return (
    <div className="flex items-center gap-3 py-3 px-4 rounded-[var(--radius-sm)] transition-colors hover:bg-[var(--color-bg-card-hover)] group cursor-pointer">
      <Avatar name={item.name} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate" style={{ color: 'var(--color-text-primary)' }}>
          {item.name}
        </p>
        <p className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
          {item.email} · joined {item.joinedAt}
        </p>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <span
          className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
          style={{ background: `${roleColor}18`, color: roleColor }}
        >
          {item.role}
        </span>
        <StatusBadge status={item.status} />
        <ArrowUpRight
          size={13}
          className="opacity-0 group-hover:opacity-60 transition-opacity"
          style={{ color: 'var(--color-text-muted)' }}
        />
      </div>
    </div>
  );
}

// ── Tabs ──────────────────────────────────────────────────────────────────────
type Tab = 'meetings' | 'documents' | 'projects' | 'members';

// ── Main Export ───────────────────────────────────────────────────────────────
export default function RecentActivity() {
  const { meetings: MOCK_MEETINGS, documents: MOCK_DOCUMENTS, projects: MOCK_PROJECTS, members: MOCK_MEMBERS } = useAppData();

  const [activeTab, setActiveTab] = useState<Tab>('meetings');

  const TABS: { id: Tab; label: string; icon: React.ReactNode; count: number }[] = [
    { id: 'meetings', label: 'Meetings', icon: <Video size={13} />, count: MOCK_MEETINGS.length },
    { id: 'documents', label: 'Documents', icon: <FileText size={13} />, count: MOCK_DOCUMENTS.length },
    { id: 'projects', label: 'Projects', icon: <FolderKanban size={13} />, count: MOCK_PROJECTS.length },
    { id: 'members', label: 'Members', icon: <Users size={13} />, count: MOCK_MEMBERS.length },
  ];

  return (
    <section aria-labelledby="activity-heading">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2
          id="activity-heading"
          className="text-sm font-semibold"
          style={{ color: 'var(--color-text-primary)' }}
        >
          Recent Activity
        </h2>
        <button
          type="button"
          className="text-xs transition-colors hover:underline"
          style={{ color: 'var(--color-accent-teal)' }}
          id="btn-view-all-activity"
        >
          View all
        </button>
      </div>

      {/* Card */}
      <div
        className="rounded-[var(--radius-md)] border overflow-hidden"
        style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
      >
        {/* Tab bar */}
        <div
          className="flex border-b overflow-x-auto no-scrollbar"
          style={{ borderColor: 'var(--color-border)' }}
          role="tablist"
          aria-label="Activity tabs"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              role="tab"
              aria-selected={activeTab === tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'flex items-center gap-1.5 px-5 py-3 text-xs font-medium whitespace-nowrap border-b-2 -mb-px transition-all duration-150',
                activeTab === tab.id
                  ? 'border-[var(--color-accent-teal)] text-[var(--color-accent-teal)]'
                  : 'border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]',
              )}
            >
              {tab.icon}
              {tab.label}
              <span
                className="px-1.5 py-0.5 rounded-full text-[10px] font-semibold"
                style={{
                  background: activeTab === tab.id ? 'var(--color-accent-teal)/15' : 'var(--color-bg-secondary)',
                  color: activeTab === tab.id ? 'var(--color-accent-teal)' : 'var(--color-text-muted)',
                }}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
          {activeTab === 'meetings' &&
            MOCK_MEETINGS.map((item) => <MeetingRow key={item.id} item={item} />)}
          {activeTab === 'documents' &&
            MOCK_DOCUMENTS.map((item) => <DocumentRow key={item.id} item={item} />)}
          {activeTab === 'projects' &&
            MOCK_PROJECTS.map((item) => <ProjectRow key={item.id} item={item} />)}
          {activeTab === 'members' &&
            MOCK_MEMBERS.map((item) => <MemberRow key={item.id} item={item} />)}
        </div>
      </div>
    </section>
  );
}
