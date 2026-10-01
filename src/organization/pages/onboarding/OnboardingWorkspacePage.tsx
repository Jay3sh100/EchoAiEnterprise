import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, FolderKanban, Hash, Building } from 'lucide-react';
import { useOnboarding } from '../../../organization/context/OnboardingContext';

export default function OnboardingWorkspacePage() {
  const navigate = useNavigate();
  const { data, updateWorkspace } = useOnboarding();
  
  const [formData, setFormData] = useState(data.workspace);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.defaultWorkspaceName) newErrors.defaultWorkspaceName = 'Workspace name is required';
    if (!formData.projectPrefix) newErrors.projectPrefix = 'Project prefix is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      updateWorkspace(formData);
      navigate('/onboarding/preferences');
    }
  };

  const prefix = formData.projectPrefix.toUpperCase().replace(/[^A-Z0-9]/g, '').substring(0, 5) || 'ECHO';

  return (
    <div className="animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="mb-8">
        <h2 className="text-3xl font-black text-white mb-2">Workspace Setup</h2>
        <p className="text-[#94a3b8]">Configure your primary workspace and project identifiers.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-[#0f172a]/50 border border-white/10 rounded-2xl p-8 backdrop-blur-xl shadow-2xl">
        
        <div className="space-y-1">
          <label className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider flex justify-between">
            Default Workspace Name {errors.defaultWorkspaceName && <span className="text-red-400 normal-case">*</span>}
          </label>
          <div className="relative">
            <FolderKanban size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748b]" />
            <input
              type="text"
              value={formData.defaultWorkspaceName}
              onChange={e => setFormData({...formData, defaultWorkspaceName: e.target.value})}
              placeholder="e.g. Engineering, Product, Technology"
              className={`w-full bg-[#1e293b]/50 border ${errors.defaultWorkspaceName ? 'border-red-500/50' : 'border-white/10'} rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-[#14b8a6] transition-all`}
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider">
            Department Name <span className="text-[#475569] normal-case">(Optional)</span>
          </label>
          <div className="relative">
            <Building size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748b]" />
            <input
              type="text"
              value={formData.departmentName}
              onChange={e => setFormData({...formData, departmentName: e.target.value})}
              placeholder="e.g. Software Development"
              className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-[#14b8a6] transition-all"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider flex justify-between">
            Project Prefix {errors.projectPrefix && <span className="text-red-400 normal-case">*</span>}
          </label>
          <p className="text-xs text-[#64748b] mb-2">Used to auto-generate unique IDs for projects and tasks.</p>
          <div className="relative">
            <Hash size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748b]" />
            <input
              type="text"
              value={formData.projectPrefix}
              onChange={e => setFormData({...formData, projectPrefix: e.target.value.toUpperCase()})}
              maxLength={5}
              placeholder="e.g. ECHO"
              className={`w-full bg-[#1e293b]/50 border ${errors.projectPrefix ? 'border-red-500/50' : 'border-white/10'} rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-[#14b8a6] transition-all uppercase`}
            />
          </div>
          
          {/* Example preview */}
          <div className="mt-4 p-4 rounded-xl bg-white/5 border border-white/5">
            <p className="text-xs font-medium text-[#94a3b8] mb-2">Preview Auto-generated IDs:</p>
            <div className="flex gap-2">
              <span className="text-xs font-mono bg-[#14b8a6]/20 text-[#14b8a6] px-2 py-1 rounded">{prefix}-001</span>
              <span className="text-xs font-mono bg-[#14b8a6]/20 text-[#14b8a6] px-2 py-1 rounded">{prefix}-002</span>
              <span className="text-xs font-mono bg-[#14b8a6]/20 text-[#14b8a6] px-2 py-1 rounded">{prefix}-003</span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex justify-between">
          <button
            type="button"
            onClick={() => navigate('/onboarding/company')}
            className="text-[#94a3b8] hover:text-white font-bold py-3 px-6 rounded-xl transition-all flex items-center gap-2"
          >
            <ArrowLeft size={16} /> Back
          </button>
          <button
            type="submit"
            className="bg-[#14b8a6] hover:bg-[#0d9488] text-white font-bold py-3 px-8 rounded-xl transition-all shadow-[0_0_15px_rgba(20,184,166,0.2)] flex items-center gap-2"
          >
            Continue <ArrowRight size={16} />
          </button>
        </div>
      </form>
    </div>
  );
}
