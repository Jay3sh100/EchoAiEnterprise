// ── Sidebar Navigation ────────────────────────────────────────────────────────
import { useLocation, useNavigate, NavLink } from 'react-router-dom';
import {
  LayoutDashboard, FolderKanban, LayoutGrid, Users, Video, FileText,
  BarChart3, Settings, Sparkles, ChevronRight, Shield, Compass, ShieldCheck,
  Activity, ShieldAlert, BrainCircuit, Globe, Bot, Zap, Network, X, LogOut,
  Briefcase, Calendar, CheckSquare, Package, Clock, LifeBuoy, Bell, User
} from 'lucide-react';
import { cn } from '../../utils/helpers';
import { DYNAMIC_NAV_ITEMS, CLIENT_PORTAL_NAV } from '../../config/navigation.config';
import type { MockOrganization } from '../../types/dashboard';
import { useSidebar } from '../../contexts/SidebarContext';
import { useAuth } from '../../authentication/hooks/useAuth';
import { PermissionEngine } from '../../services/auth/PermissionEngine';

const ICON_MAP: Record<string, React.ReactNode> = {
  LayoutDashboard: <LayoutDashboard size={17} />,
  FolderKanban: <FolderKanban size={17} />,
  LayoutGrid: <LayoutGrid size={17} />,
  Users: <Users size={17} />,
  Video: <Video size={17} />,
  FileText: <FileText size={17} />,
  BarChart3: <BarChart3 size={17} />,
  Settings: <Settings size={17} />,
  Shield: <Shield size={17} />,
  Compass: <Compass size={17} />,
  ShieldCheck: <ShieldCheck size={17} />,
  Activity: <Activity size={17} />,
  ShieldAlert: <ShieldAlert size={17} />,
  BrainCircuit: <BrainCircuit size={17} />,
  Globe: <Globe size={17} />,
  Bot: <Bot size={17} />,
  Zap: <Zap size={17} />,
  Network: <Network size={17} />,
  Sparkles: <Sparkles size={17} />,
  Briefcase: <Briefcase size={17} />,
  Calendar: <Calendar size={17} />,
  CheckSquare: <CheckSquare size={17} />,
  Package: <Package size={17} />,
  Clock: <Clock size={17} />,
  LifeBuoy: <LifeBuoy size={17} />,
};

interface SidebarProps {
  org: MockOrganization;
}

export default function Sidebar({ org }: SidebarProps) {
  const navigate = useNavigate();
  const { isMobileMenuOpen, closeMobileMenu } = useSidebar();
  const { currentUser, logout } = useAuth();

  const initials = org.name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  const role = currentUser?.currentOrganization?.role || 'User';
  const isClient = role === 'Client';

  // Get the appropriate navigation list and filter based on permissions dynamically
  const baseNavItems = isClient ? CLIENT_PORTAL_NAV : DYNAMIC_NAV_ITEMS;
  const authorizedNavItems = baseNavItems.filter(item => 
    PermissionEngine.hasPermission(role, item.requiredPermission)
  );

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={closeMobileMenu}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Panel */}
      <aside
        className={cn(
          'flex flex-col w-64 lg:w-60 shrink-0 h-screen overflow-y-auto border-r z-50 transition-transform duration-300 ease-in-out',
          'fixed inset-y-0 left-0 lg:sticky lg:top-0',
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
        style={{
          background: isClient ? 'var(--color-bg-card)' : 'var(--color-bg-secondary)',
          borderColor: 'var(--color-border)',
        }}
      >
        {/* Brand */}
        <div className="flex items-center gap-2.5 px-5 py-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
          {isClient ? (
             <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center shrink-0 border border-white/10 shadow-[0_0_15px_rgba(45,212,191,0.2)]">
               <span className="text-white font-bold text-lg font-mono">E</span>
             </div>
          ) : (
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: 'var(--color-accent-teal)' }}
            >
              <Sparkles size={14} color="var(--color-bg-primary)" />
            </div>
          )}
          <span className="text-sm font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>
            {isClient ? 'EchoAI Client' : 'EchoAI'}
          </span>
          {!isClient && (
            <span
              className="ml-auto text-[10px] font-semibold px-1.5 py-0.5 rounded lg:block"
              style={{ background: 'var(--color-accent-teal)/15', color: 'var(--color-accent-teal)' }}
            >
              ENT
            </span>
          )}
          {/* Mobile close button */}
          <button
            type="button"
            className="lg:hidden ml-auto p-1.5 rounded-[var(--radius-sm)] hover:bg-[var(--color-bg-card)] text-[var(--color-text-muted)]"
            onClick={closeMobileMenu}
          >
            <X size={16} />
          </button>
        </div>

        {/* Org switcher (Internal Only) */}
        {!isClient && (
          <button
            type="button"
            className={cn(
              'flex items-center gap-2.5 px-4 py-3 mx-2 mt-3 rounded-[var(--radius-sm)] border transition-all duration-150',
              'hover:bg-[var(--color-bg-card-hover)] group cursor-pointer text-left',
            )}
            style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}
            id="sidebar-org-switcher"
          >
            {org.logo ? (
              <img src={org.logo} alt={org.name} className="w-7 h-7 rounded-md object-cover" />
            ) : (
              <div
                className="w-7 h-7 rounded-md flex items-center justify-center text-xs font-bold shrink-0"
                style={{ background: 'var(--color-accent-violet)/20', color: 'var(--color-accent-violet)' }}
              >
                {initials}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold truncate" style={{ color: 'var(--color-text-primary)' }}>
                {org.name}
              </p>
              <p className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
                {org.plan} Plan
              </p>
            </div>
            <ChevronRight
              size={13}
              className="shrink-0 opacity-40 group-hover:opacity-70 transition-opacity"
              style={{ color: 'var(--color-text-muted)' }}
            />
          </button>
        )}

        {/* Nav */}
        <nav className="flex-1 px-2 py-4 flex flex-col gap-0.5" aria-label="Main navigation">
          <p
            className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest"
            style={{ color: 'var(--color-text-muted)' }}
          >
            {isClient ? 'Client Portal' : 'Workspace'}
          </p>

          {authorizedNavItems.map((item) => {
            // Determine dynamic target based on role if dashboard is selected
            let targetHref = item.href;
            if (item.id === 'nav-dashboard') {
              const normalizedRole = PermissionEngine.normalizeRole(role);
              if (normalizedRole === 'Business Analyst') targetHref = '/dashboard/business-analyst';
              else if (normalizedRole === 'Product Manager') targetHref = '/dashboard/product-manager';
              else if (normalizedRole === 'Project Manager') targetHref = '/pm/dashboard';
              else if (normalizedRole === 'Developer') targetHref = '/developer';
              else if (normalizedRole === 'QA') targetHref = '/dashboard/qa';
              else if (normalizedRole === 'Executive') targetHref = '/dashboard/executive';
              else if (normalizedRole === 'Organization Owner') targetHref = '/dashboard/organization-owner';
              else if (normalizedRole === 'Super Admin') targetHref = '/admin';
              else if (normalizedRole === 'Client') targetHref = '/dashboard/client';
            }

            return (
              <NavLink
                key={item.id}
                to={targetHref}
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 px-3 py-2 rounded-[var(--radius-sm)] transition-all group relative',
                    isActive
                      ? 'bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] shadow-sm font-semibold'
                      : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-card-hover)] hover:text-[var(--color-text-primary)]'
                  )
                }
                style={({ isActive }) =>
                  isActive
                    ? { borderColor: 'var(--color-border)', borderWidth: '1px' }
                    : { borderColor: 'transparent', borderWidth: '1px' }
                }
              >
                {({ isActive }) => (
                  <>
                    <div
                      className={cn(
                        'shrink-0 z-10 transition-colors',
                        isActive
                          ? 'text-[var(--color-accent-teal)]'
                          : 'group-hover:text-[var(--color-text-primary)]'
                      )}
                    >
                      {ICON_MAP[item.icon] || <LayoutDashboard size={17} />}
                    </div>
                    <span className="text-[13px] whitespace-nowrap z-10">
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t shrink-0 flex flex-col gap-1" style={{ borderColor: 'var(--color-border)' }}>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2 rounded-[var(--radius-sm)] transition-colors',
                isActive
                  ? 'bg-[var(--color-bg-primary)] text-[var(--color-accent-teal)] border border-[var(--color-border)] shadow-sm'
                  : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-card-hover)] hover:text-[var(--color-text-primary)] border border-transparent'
              )
            }
          >
            <User size={16} className="shrink-0" />
            <span className="text-[13px] font-medium whitespace-nowrap">Profile</span>
          </NavLink>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="flex items-center gap-3 px-3 py-2 rounded-[var(--radius-sm)] transition-colors text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-card-hover)] hover:text-[var(--color-text-primary)] w-full text-left border border-transparent"
          >
            <LogOut size={16} className="shrink-0" />
            <span className="text-[13px] font-medium whitespace-nowrap">Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
