import React from 'react';
import { useAuth } from '../../authentication/hooks/useAuth';
import { resolveUserRole, normalizeRole, ROLES } from '../../config/roles.config';
import { DashboardResolver } from '../../services/auth/DashboardResolver';
import { Lock, ArrowLeft } from 'lucide-react';

interface RoleGuardProps {
  allowedRoles: string[];
  children: React.ReactNode;
}

export default function RoleGuard({ allowedRoles, children }: RoleGuardProps) {
  const { currentUser, isAuthenticated } = useAuth();

  if (!isAuthenticated || !currentUser) {
    return null; // Let ProtectedRoute handle unauthenticated state
  }

  const userRole = resolveUserRole(currentUser);
  const normalizedAllowedRoles = allowedRoles.map(r => normalizeRole(r));

  // Organization Owner and Super Admin have oversight authorization
  const isAuthorized =
    normalizedAllowedRoles.includes(userRole) ||
    userRole === ROLES.ORGANIZATION_OWNER ||
    userRole === ROLES.SUPER_ADMIN;

  if (!isAuthorized) {
    const myDashboardRoute = DashboardResolver.getDashboardRoute(currentUser);

    return (
      <div className="min-h-screen w-full flex items-center justify-center p-6 bg-[#050B14] text-white selection:bg-[#00E5FF]/30">
        <div className="max-w-md w-full bg-[#0A101D] border border-white/10 rounded-3xl p-8 shadow-2xl text-center flex flex-col items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.2)]">
            <Lock size={32} />
          </div>
          
          <div>
            <h1 className="text-xl font-black text-white mb-2">Access Restricted</h1>
            <p className="text-xs text-[#94a3b8] leading-relaxed">
              Your active role (<span className="text-[#00E5FF] font-bold">{userRole}</span>) does not have permission to view this role dashboard.
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.location.href = myDashboardRoute}
            className="w-full mt-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-white font-bold text-xs shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:shadow-[0_0_30px_rgba(0,229,255,0.5)] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <ArrowLeft size={16} /> Return to Authorized Dashboard
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
