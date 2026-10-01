import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useOnboarding } from '../../../organization/context/OnboardingContext';
import type { OrganizationPreferences } from '../../../organization/types/onboarding';

export default function OnboardingPreferencesPage() {
  const navigate = useNavigate();
  const { data, updatePreferences } = useOnboarding();
  const preferences = data.preferences;

  const handleChange = (key: keyof OrganizationPreferences, value: string) => {
    updatePreferences({ ...preferences, [key]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/onboarding/review');
  };

  return (
    <div className="animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="mb-8">
        <h2 className="text-3xl font-black text-white mb-2">Organization Preferences</h2>
        <p className="text-[#94a3b8]">Set your defaults for workflows, scheduling, and AI interactions.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-[#0f172a]/50 border border-white/10 rounded-2xl p-8 backdrop-blur-xl shadow-2xl">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <label className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider block">Preferred Methodology</label>
            <div className="grid grid-cols-2 gap-3">
              {['Agile', 'Scrum', 'Kanban', 'Waterfall'].map(method => (
                <button
                  key={method}
                  type="button"
                  onClick={() => handleChange('preferredMethodology', method)}
                  className={`py-3 px-4 rounded-xl text-sm font-semibold transition-all border ${
                    preferences.preferredMethodology === method 
                      ? 'bg-[#14b8a6]/20 border-[#14b8a6] text-white shadow-[0_0_15px_rgba(20,184,166,0.15)]' 
                      : 'bg-white/5 border-white/10 text-[#94a3b8] hover:border-white/30 hover:text-white'
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider block">Default Sprint Length</label>
            <div className="grid grid-cols-2 gap-3">
              {['1 Week', '2 Weeks', '3 Weeks', '4 Weeks'].map(length => (
                <button
                  key={length}
                  type="button"
                  onClick={() => handleChange('defaultSprintLength', length)}
                  className={`py-3 px-4 rounded-xl text-sm font-semibold transition-all border ${
                    preferences.defaultSprintLength === length 
                      ? 'bg-[#14b8a6]/20 border-[#14b8a6] text-white shadow-[0_0_15px_rgba(20,184,166,0.15)]' 
                      : 'bg-white/5 border-white/10 text-[#94a3b8] hover:border-white/30 hover:text-white'
                  }`}
                >
                  {length}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider block">Working Days</label>
            <div className="grid grid-cols-1 gap-3">
              {['Monday-Friday', 'Monday-Saturday'].map(days => (
                <button
                  key={days}
                  type="button"
                  onClick={() => handleChange('workingDays', days)}
                  className={`py-3 px-4 rounded-xl text-sm font-semibold transition-all border ${
                    preferences.workingDays === days 
                      ? 'bg-[#14b8a6]/20 border-[#14b8a6] text-white shadow-[0_0_15px_rgba(20,184,166,0.15)]' 
                      : 'bg-white/5 border-white/10 text-[#94a3b8] hover:border-white/30 hover:text-white'
                  }`}
                >
                  {days}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider block">Default Meeting Duration</label>
            <select
              value={preferences.meetingDuration}
              onChange={e => handleChange('meetingDuration', e.target.value)}
              className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#14b8a6] transition-all appearance-none h-[46px]"
            >
              <option value="15 Minutes">15 Minutes</option>
              <option value="30 Minutes">30 Minutes</option>
              <option value="45 Minutes">45 Minutes</option>
              <option value="60 Minutes">60 Minutes</option>
            </select>
          </div>
        </div>

        <div className="pt-4 space-y-1">
          <label className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider block mb-3">AI Language</label>
          <div className="p-1 rounded-xl bg-white/5 border border-white/10 inline-flex">
            <button
              type="button"
              className="py-2 px-6 rounded-lg text-sm font-bold bg-[#14b8a6] text-white shadow-[0_0_10px_rgba(20,184,166,0.3)]"
            >
              English
            </button>
            <button
              type="button"
              className="py-2 px-6 rounded-lg text-sm font-bold text-[#64748b] cursor-not-allowed"
            >
              More languages coming soon
            </button>
          </div>
        </div>

        <div className="pt-6 flex justify-between">
          <button
            type="button"
            onClick={() => navigate('/onboarding/workspace')}
            className="text-[#94a3b8] hover:text-white font-bold py-3 px-6 rounded-xl transition-all flex items-center gap-2"
          >
            <ArrowLeft size={16} /> Back
          </button>
          <button
            type="submit"
            className="bg-[#14b8a6] hover:bg-[#0d9488] text-white font-bold py-3 px-8 rounded-xl transition-all shadow-[0_0_15px_rgba(20,184,166,0.2)] flex items-center gap-2"
          >
            Review Setup <ArrowRight size={16} />
          </button>
        </div>
      </form>
    </div>
  );
}
