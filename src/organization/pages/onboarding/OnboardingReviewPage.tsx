import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Building2, FolderKanban, Settings2, Loader2 } from 'lucide-react';
import { useOnboarding } from '../../../organization/context/OnboardingContext';

export default function OnboardingReviewPage() {
  const navigate = useNavigate();
  const { data, completeSetup } = useOnboarding();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = () => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      completeSetup(); // Sets the local storage flag
      navigate('/onboarding/complete');
    }, 1500);
  };

  return (
    <div className="animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-white mb-2">Review & Finalize</h2>
          <p className="text-[#94a3b8]">Verify your organization's settings before we initialize the AI engines.</p>
        </div>
      </div>

      <div className="space-y-6">
        
        {/* Summary Sections */}
        <div className="bg-[#0f172a]/50 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-4">
            <Building2 size={18} className="text-[#14b8a6]" />
            <h3 className="text-lg font-bold text-white">Company Information</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <div className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider mb-1">Company Name</div>
              <div className="text-sm font-medium text-white">{data.company.companyName}</div>
            </div>
            <div>
              <div className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider mb-1">Industry</div>
              <div className="text-sm font-medium text-white">{data.company.industry}</div>
            </div>
            <div>
              <div className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider mb-1">Country</div>
              <div className="text-sm font-medium text-white">{data.company.country}</div>
            </div>
            <div>
              <div className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider mb-1">Timezone</div>
              <div className="text-sm font-medium text-white">{data.company.timezone}</div>
            </div>
            <div>
              <div className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider mb-1">Company Size</div>
              <div className="text-sm font-medium text-white">{data.company.companySize}</div>
            </div>
          </div>
        </div>

        <div className="bg-[#0f172a]/50 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-4">
            <FolderKanban size={18} className="text-[#8b5cf6]" />
            <h3 className="text-lg font-bold text-white">Workspace Setup</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <div className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider mb-1">Workspace Name</div>
              <div className="text-sm font-medium text-white">{data.workspace.defaultWorkspaceName}</div>
            </div>
            <div>
              <div className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider mb-1">Project Prefix</div>
              <div className="text-sm font-mono text-[#14b8a6] bg-[#14b8a6]/10 px-2 py-0.5 rounded inline-block">{data.workspace.projectPrefix}</div>
            </div>
          </div>
        </div>

        <div className="bg-[#0f172a]/50 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-4">
            <Settings2 size={18} className="text-[#eab308]" />
            <h3 className="text-lg font-bold text-white">Preferences</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <div className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider mb-1">Methodology</div>
              <div className="text-sm font-medium text-white">{data.preferences.preferredMethodology}</div>
            </div>
            <div>
              <div className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider mb-1">Sprint Length</div>
              <div className="text-sm font-medium text-white">{data.preferences.defaultSprintLength}</div>
            </div>
            <div>
              <div className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider mb-1">Working Days</div>
              <div className="text-sm font-medium text-white">{data.preferences.workingDays}</div>
            </div>
            <div>
              <div className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider mb-1">Meeting Duration</div>
              <div className="text-sm font-medium text-white">{data.preferences.meetingDuration}</div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex justify-between">
          <button
            type="button"
            onClick={() => navigate('/onboarding/preferences')}
            disabled={isSubmitting}
            className="text-[#94a3b8] hover:text-white font-bold py-3 px-6 rounded-xl transition-all flex items-center gap-2 disabled:opacity-50"
          >
            <ArrowLeft size={16} /> Back
          </button>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="bg-gradient-to-r from-[#14b8a6] to-[#0d9488] hover:from-[#0d9488] hover:to-[#0f766e] text-white font-bold py-3 px-8 rounded-xl transition-all shadow-[0_0_15px_rgba(20,184,166,0.2)] hover:shadow-[0_0_25px_rgba(20,184,166,0.4)] flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <><Loader2 size={16} className="animate-spin" /> Initializing Workspace...</>
            ) : (
              <><CheckCircle2 size={16} /> Finish Setup</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
