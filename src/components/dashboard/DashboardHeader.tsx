// ── Dashboard Header ──────────────────────────────────────────────────────────
import { Bell, Settings, UserPlus, Search, Menu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';
import type { MockOrganization } from '../../types/dashboard';
import { useSidebar } from '../../contexts/SidebarContext';

interface DashboardHeaderProps {
  org: MockOrganization;
}

const PLAN_COLORS: Record<string, { bg: string; text: string }> = {
  Free: { bg: 'var(--color-bg-card-hover)', text: 'var(--color-text-muted)' },
  Pro: { bg: 'var(--color-accent-teal)/15', text: 'var(--color-accent-teal)' },
  Enterprise: { bg: 'var(--color-accent-violet)/15', text: 'var(--color-accent-violet)' },
};

export default function DashboardHeader({ org }: DashboardHeaderProps) {
  const navigate = useNavigate();
  const { toggleMobileMenu } = useSidebar();
  const initials = org.name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  const planStyle = PLAN_COLORS[org.plan] ?? PLAN_COLORS.Free;

  return (
    <header
      className="sticky top-0 z-20 flex items-center gap-3 px-6 py-3 border-b backdrop-blur-sm"
      style={{
        background: 'var(--color-bg-primary)/90',
        borderColor: 'var(--color-border)',
      }}
    >
      {/* Mobile menu toggle — visible only on small screens */}
      <button
        type="button"
        id="header-mobile-menu"
        className="lg:hidden p-1.5 rounded-[var(--radius-sm)] hover:bg-[var(--color-bg-card)] transition-colors"
        style={{ color: 'var(--color-text-muted)' }}
        aria-label="Open menu"
        onClick={toggleMobileMenu}
      >
        <Menu size={18} />
      </button>

      {/* Org identity */}
      <div className="flex items-center gap-3 mr-auto">
        {org.logo ? (
          <img
            src={org.logo}
            alt={org.name}
            className="w-9 h-9 rounded-[var(--radius-sm)] object-cover border"
            style={{ borderColor: 'var(--color-border)' }}
          />
        ) : (
          <div
            className="w-9 h-9 rounded-[var(--radius-sm)] flex items-center justify-center text-sm font-bold"
            style={{
              background: 'var(--color-accent-violet)/20',
              color: 'var(--color-accent-violet)',
            }}
          >
            {initials}
          </div>
        )}

        <div>
          <div className="flex items-center gap-2">
            <h1
              className="text-sm font-semibold leading-tight"
              style={{ color: 'var(--color-text-primary)' }}
            >
              {org.name}
            </h1>
            <span
              className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
              style={{ background: planStyle.bg, color: planStyle.text }}
            >
              {org.plan}
            </span>
          </div>
          <p className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
            {org.industry} · {org.size} employees
          </p>
        </div>
      </div>

      {/* Search */}
      <button
        type="button"
        id="header-search"
        className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-[var(--radius-sm)] border text-sm transition-all hover:border-[var(--color-accent-teal)]/50"
        style={{
          background: 'var(--color-bg-secondary)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-text-muted)',
          minWidth: '200px',
        }}
        aria-label="Search"
      >
        <Search size={13} />
        <span className="text-xs">Search anything…</span>
        <kbd
          className="ml-auto text-[10px] px-1.5 py-0.5 rounded border"
          style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}
        >
          ⌘K
        </kbd>
      </button>

      {/* Notifications */}
      <button
        type="button"
        id="header-notifications"
        className="relative p-2 rounded-[var(--radius-sm)] transition-colors hover:bg-[var(--color-bg-card)]"
        style={{ color: 'var(--color-text-muted)' }}
        aria-label="Notifications"
      >
        <Bell size={17} />
        <span
          className="absolute top-1 right-1 w-2 h-2 rounded-full"
          style={{ background: 'var(--color-accent-teal)' }}
        />
      </button>

      {/* Invite Members */}
      <Button
        id="header-invite-members"
        variant="secondary"
        size="sm"
        icon={<UserPlus size={13} />}
        iconPosition="left"
        className="hidden sm:inline-flex"
        onClick={() => navigate('/organization/members')}
      >
        Invite Members
      </Button>

      {/* Settings */}
      <Button
        id="header-settings"
        variant="ghost"
        size="sm"
        icon={<Settings size={15} />}
        iconPosition="left"
        onClick={() => navigate('/organization/settings')}
      >
        Settings
      </Button>
    </header>
  );
}
