import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Plus, Sparkles } from 'lucide-react';
import { useOnboarding } from '../../../organization/context/OnboardingContext';

export default function OnboardingCompletePage() {
  const navigate = useNavigate();
  const { data } = useOnboarding();

  return (
    <div className="h-full flex flex-col items-center justify-center text-center mt-12 lg:mt-24 animate-in fade-in zoom-in duration-700">
      
      {/* Celebration Icon */}
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-[#22c55e]/20 blur-2xl rounded-full" />
        <div className="relative w-24 h-24 bg-[#050B14] border border-[#22c55e]/30 rounded-full flex items-center justify-center">
          <span className="text-4xl">🎉</span>
          <Sparkles className="absolute -top-2 -right-2 text-[#22c55e] animate-pulse" size={24} />
        </div>
      </div>
      
      <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4">Your organization is ready.</h1>
      <p className="text-lg text-[#94a3b8] mb-12 max-w-lg">
        <span className="font-medium text-white">{data.company.companyName}</span> has been successfully initialized on EchoAI Enterprise. Your AI models are being trained in the background based on your methodology preferences.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md justify-center">
        <button
          onClick={() => navigate('/dashboard/organization-owner')}
          className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
        >
          Go to Dashboard <ArrowRight size={16} className="text-[#94a3b8]" />
        </button>
        <button
          onClick={() => navigate('/projects/create')}
          className="flex-1 bg-gradient-to-r from-[#14b8a6] to-[#0d9488] hover:from-[#0d9488] hover:to-[#0f766e] text-white font-bold py-4 px-6 rounded-xl transition-all shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_35px_rgba(20,184,166,0.5)] flex items-center justify-center gap-2"
        >
          Create First Project <Plus size={16} />
        </button>
      </div>

    </div>
  );
}
