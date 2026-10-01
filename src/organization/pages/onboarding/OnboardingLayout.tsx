import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Building2, Settings2, FolderKanban, ClipboardCheck, Sparkles, LogOut } from 'lucide-react';
import { useAuth } from '../../../authentication/hooks/useAuth';

const STEPS = [
  { path: '/onboarding/company', label: 'Company Info', icon: Building2 },
  { path: '/onboarding/workspace', label: 'Workspace', icon: FolderKanban },
  { path: '/onboarding/preferences', label: 'Preferences', icon: Settings2 },
  { path: '/onboarding/review', label: 'Review', icon: ClipboardCheck }
];

export default function OnboardingLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  
  const isWelcome = location.pathname === '/onboarding';
  const isComplete = location.pathname === '/onboarding/complete';
  const currentStepIndex = STEPS.findIndex(s => s.path === location.pathname);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex bg-[#050B14] text-white selection:bg-[#14b8a6] selection:text-black font-sans">
      
      {/* Top Bar */}
      <div className="fixed top-0 left-0 right-0 h-16 border-b border-white/5 bg-[#050B14]/80 backdrop-blur-md z-50 flex items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#14b8a6] to-[#0d9488] flex items-center justify-center">
            <Sparkles size={14} className="text-white" />
          </div>
          <span className="text-sm font-black tracking-tight">EchoAI Enterprise Setup</span>
        </div>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 text-xs font-bold text-[#64748b] hover:text-white transition-colors"
        >
          <LogOut size={14} /> Sign Out
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex mt-16">
        
        {/* Left Sidebar - Stepper (Hidden on Welcome and Complete pages) */}
        {!isWelcome && !isComplete && (
          <div className="hidden lg:block w-72 border-r border-white/5 bg-[#0A101D] p-8">
            <h3 className="text-xs font-bold text-[#64748b] uppercase tracking-wider mb-8">Setup Progress</h3>
            <div className="space-y-6 relative">
              {/* Connecting line */}
              <div className="absolute left-4 top-2 bottom-2 w-px bg-white/5 z-0" />
              
              {STEPS.map((step, idx) => {
                const isActive = idx === currentStepIndex;
                const isPassed = idx < currentStepIndex;
                
                return (
                  <div key={idx} className="relative z-10 flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                      isActive 
                        ? 'bg-[#14b8a6]/20 border-[#14b8a6] text-[#14b8a6]' 
                        : isPassed 
                          ? 'bg-[#14b8a6] border-[#14b8a6] text-[#050B14]' 
                          : 'bg-[#0A101D] border-white/10 text-[#64748b]'
                    }`}>
                      <step.icon size={14} />
                    </div>
                    <div className={`text-sm font-bold transition-colors ${
                      isActive ? 'text-white' : isPassed ? 'text-[#94a3b8]' : 'text-[#475569]'
                    }`}>
                      {step.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Dynamic Form Area */}
        <div className="flex-1 flex justify-center p-6 lg:p-12 overflow-y-auto relative">
          {/* Subtle Background Orbs */}
          <div className="fixed top-[20%] right-[10%] w-[30%] h-[30%] bg-[#14b8a6]/5 blur-[150px] rounded-full pointer-events-none" />
          <div className="fixed bottom-[10%] left-[20%] w-[30%] h-[30%] bg-[#8b5cf6]/5 blur-[150px] rounded-full pointer-events-none" />
          
          <div className={`w-full ${isWelcome || isComplete ? 'max-w-xl' : 'max-w-2xl'} relative z-10`}>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
