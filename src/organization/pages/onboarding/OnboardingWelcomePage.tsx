import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Clock, ShieldCheck, Zap } from 'lucide-react';
import { useAuth } from '../../../authentication/hooks/useAuth';

export default function OnboardingWelcomePage() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  
  const firstName = currentUser?.name?.split(' ')[0] || 'there';

  return (
    <div className="h-full flex flex-col items-center justify-center text-center mt-12 lg:mt-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#14b8a6] to-[#0d9488] p-1 flex items-center justify-center shadow-[0_0_40px_rgba(20,184,166,0.3)] mb-8">
        <div className="w-full h-full bg-[#050B14] rounded-xl flex items-center justify-center">
          <span className="text-3xl font-black text-white">E</span>
        </div>
      </div>
      
      <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4">Welcome to EchoAI, {firstName}.</h1>
      <p className="text-lg text-[#94a3b8] mb-12 max-w-md">Let's set up your organization's AI operating system. We'll configure your workspace, preferences, and company details.</p>

      <div className="bg-[#0f172a]/50 border border-white/10 rounded-2xl p-6 backdrop-blur-xl w-full max-w-sm mb-12 space-y-4 text-left shadow-2xl">
        <div className="flex items-center gap-3">
          <Clock size={16} className="text-[#14b8a6]" />
          <span className="text-sm font-bold text-white">Estimated Time: 3 Minutes</span>
        </div>
        <div className="h-px bg-white/5 w-full" />
        <div className="flex items-center gap-3">
          <ShieldCheck size={16} className="text-[#8b5cf6]" />
          <span className="text-sm font-medium text-[#94a3b8]">Secure & encrypted setup</span>
        </div>
        <div className="flex items-center gap-3">
          <Zap size={16} className="text-[#eab308]" />
          <span className="text-sm font-medium text-[#94a3b8]">AI-powered auto-configuration</span>
        </div>
      </div>

      <button
        onClick={() => navigate('/onboarding/company')}
        className="group bg-gradient-to-r from-[#14b8a6] to-[#0d9488] hover:from-[#0d9488] hover:to-[#0f766e] text-white font-bold py-4 px-12 rounded-xl transition-all shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_35px_rgba(20,184,166,0.5)] flex items-center gap-3"
      >
        Start Setup <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
}
