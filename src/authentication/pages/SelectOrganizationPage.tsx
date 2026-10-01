import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Building2, ArrowRight, UserCircle } from 'lucide-react';
import type { AuthOrganization } from '../types/auth';

export default function SelectOrganizationPage() {
  const { currentUser, setOrganization, logout } = useAuth();
  const navigate = useNavigate();

  // If no user or they don't have multiple orgs, they shouldn't be here in a real scenario
  if (!currentUser) return null;

  const handleSelect = (org: AuthOrganization) => {
    setOrganization(org);
    // Redirect based on role
    const role = org.role;
    let redirectPath = '/projects';
    switch(role) {
      case 'Super Admin': redirectPath = '/dashboard/super-admin'; break;
      case 'Organization Owner': redirectPath = '/dashboard/organization-owner'; break;
      case 'Executive': redirectPath = '/executive'; break;
      case 'Project Manager': redirectPath = '/projects'; break;
      case 'Product Manager': redirectPath = '/dashboard/product-manager'; break;
      case 'Business Analyst': redirectPath = '/requirements'; break;
      case 'Developer': redirectPath = '/dashboard/developer'; break;
      case 'QA Engineer': redirectPath = '/dashboard/qa'; break;
      case 'Client': redirectPath = '/dashboard/client'; break;
    }
    navigate(redirectPath, { replace: true });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#050B14] p-6 text-white selection:bg-[#14b8a6] selection:text-black relative overflow-hidden">
      
      {/* Top Right Logout */}
      <div className="absolute top-6 right-6">
        <button 
          onClick={() => { logout(); navigate('/login'); }}
          className="text-xs font-bold text-[#64748b] hover:text-white transition-colors"
        >
          Sign Out
        </button>
      </div>

      <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-[#14b8a6]/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="w-full max-w-3xl relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-black text-white mb-3">Select Workspace</h1>
          <p className="text-sm text-[#94a3b8]">Choose an organization to continue as <span className="text-white font-medium">{currentUser.email}</span>.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentUser.organizations.map((org) => (
            <button
              key={org.id}
              onClick={() => handleSelect(org)}
              className="group text-left p-6 rounded-2xl bg-[#0f172a]/50 border border-white/10 hover:border-[#14b8a6]/50 backdrop-blur-xl transition-all hover:bg-white/5 flex flex-col justify-between h-40"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white">
                    <Building2 size={18} />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-white group-hover:text-[#14b8a6] transition-colors">{org.name}</div>
                  </div>
                </div>
                <ArrowRight size={18} className="text-[#64748b] opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1" />
              </div>
              
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/5">
                <UserCircle size={14} className="text-[#94a3b8]" />
                <span className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider">{org.role}</span>
              </div>
            </button>
          ))}
        </div>

        {currentUser.organizations.length === 0 && (
          <div className="text-center p-8 bg-white/5 rounded-2xl border border-white/10">
            <p className="text-[#94a3b8]">You don't belong to any organizations yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
