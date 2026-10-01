import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Upload, Building2, MapPin, Globe } from 'lucide-react';
import { useOnboarding } from '../../../organization/context/OnboardingContext';

export default function OnboardingCompanyPage() {
  const navigate = useNavigate();
  const { data, updateCompany } = useOnboarding();
  
  const [formData, setFormData] = useState(data.company);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.companyName) newErrors.companyName = 'Company name is required';
    if (!formData.industry) newErrors.industry = 'Industry is required';
    if (!formData.companySize) newErrors.companySize = 'Company size is required';
    if (!formData.country) newErrors.country = 'Country is required';
    if (!formData.timezone) newErrors.timezone = 'Timezone is required';
    if (!formData.website) newErrors.website = 'Website is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      updateCompany(formData);
      navigate('/onboarding/workspace');
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="mb-8">
        <h2 className="text-3xl font-black text-white mb-2">Company Information</h2>
        <p className="text-[#94a3b8]">Tell us about your organization to personalize your AI models.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-[#0f172a]/50 border border-white/10 rounded-2xl p-8 backdrop-blur-xl shadow-2xl">
        
        {/* Logo Upload (UI Only) */}
        <div className="flex items-center gap-6 pb-6 border-b border-white/5">
          <div className="w-20 h-20 rounded-xl bg-white/5 border-2 border-dashed border-white/10 flex flex-col items-center justify-center text-[#64748b] hover:bg-white/10 hover:border-[#14b8a6] hover:text-[#14b8a6] transition-all cursor-pointer">
            <Upload size={20} className="mb-1" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Upload</span>
          </div>
          <div>
            <h4 className="text-sm font-bold text-white mb-1">Company Logo</h4>
            <p className="text-xs text-[#94a3b8]">PNG, JPG, or SVG. Max size 2MB.<br/>Recommended size 400x400px.</p>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider flex justify-between">
            Company Name {errors.companyName && <span className="text-red-400 normal-case">{errors.companyName}</span>}
          </label>
          <div className="relative">
            <Building2 size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748b]" />
            <input
              type="text"
              value={formData.companyName}
              onChange={e => setFormData({...formData, companyName: e.target.value})}
              placeholder="e.g. Acme Corporation"
              className={`w-full bg-[#1e293b]/50 border ${errors.companyName ? 'border-red-500/50' : 'border-white/10'} rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-[#14b8a6] transition-all`}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider flex justify-between">
              Industry {errors.industry && <span className="text-red-400 normal-case">*</span>}
            </label>
            <select
              value={formData.industry}
              onChange={e => setFormData({...formData, industry: e.target.value})}
              className={`w-full bg-[#1e293b]/50 border ${errors.industry ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#14b8a6] transition-all appearance-none`}
            >
              <option value="">Select industry</option>
              <option value="Technology">Technology & Software</option>
              <option value="Finance">Financial Services</option>
              <option value="Healthcare">Healthcare & Life Sciences</option>
              <option value="Retail">Retail & E-commerce</option>
              <option value="Manufacturing">Manufacturing</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider flex justify-between">
              Company Size {errors.companySize && <span className="text-red-400 normal-case">*</span>}
            </label>
            <select
              value={formData.companySize}
              onChange={e => setFormData({...formData, companySize: e.target.value})}
              className={`w-full bg-[#1e293b]/50 border ${errors.companySize ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#14b8a6] transition-all appearance-none`}
            >
              <option value="">Select size</option>
              <option value="1-50">1 - 50 employees</option>
              <option value="51-200">51 - 200 employees</option>
              <option value="201-1000">201 - 1,000 employees</option>
              <option value="1001-5000">1,001 - 5,000 employees</option>
              <option value="5000+">5,000+ employees</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider flex justify-between">
              Country {errors.country && <span className="text-red-400 normal-case">*</span>}
            </label>
            <div className="relative">
              <MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748b]" />
              <input
                type="text"
                value={formData.country}
                onChange={e => setFormData({...formData, country: e.target.value})}
                placeholder="e.g. United States"
                className={`w-full bg-[#1e293b]/50 border ${errors.country ? 'border-red-500/50' : 'border-white/10'} rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-[#14b8a6] transition-all`}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider flex justify-between">
              Timezone {errors.timezone && <span className="text-red-400 normal-case">*</span>}
            </label>
            <select
              value={formData.timezone}
              onChange={e => setFormData({...formData, timezone: e.target.value})}
              className={`w-full bg-[#1e293b]/50 border ${errors.timezone ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#14b8a6] transition-all appearance-none`}
            >
              <option value="">Select timezone</option>
              <option value="UTC-8">Pacific Time (PT)</option>
              <option value="UTC-5">Eastern Time (ET)</option>
              <option value="UTC+0">Greenwich Mean Time (GMT)</option>
              <option value="UTC+1">Central European Time (CET)</option>
              <option value="UTC+5:30">India Standard Time (IST)</option>
            </select>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider flex justify-between">
            Website {errors.website && <span className="text-red-400 normal-case">*</span>}
          </label>
          <div className="relative">
            <Globe size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748b]" />
            <input
              type="text"
              value={formData.website}
              onChange={e => setFormData({...formData, website: e.target.value})}
              placeholder="e.g. https://acme.com"
              className={`w-full bg-[#1e293b]/50 border ${errors.website ? 'border-red-500/50' : 'border-white/10'} rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-[#14b8a6] transition-all`}
            />
          </div>
        </div>

        <div className="pt-6 flex justify-end">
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
