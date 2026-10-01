import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Mail, CheckCircle2 } from 'lucide-react';
import Sidebar from '../../../components/dashboard/Sidebar';
import DashboardHeader from '../../../components/dashboard/DashboardHeader';
import Button from '../../../components/ui/Button';
import { MOCK_ORG_DATA } from '../mockOrganizationData';

export default function OrganizationTeamInvitePage() {
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: 'Engineering',
    role: 'Developer',
    project: 'All Projects',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => {
      navigate('/organization/team');
    }, 2500);
  };

  if (success) {
    return (
      <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
        <Sidebar org={MOCK_ORG_DATA.organization} />
        <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
          <DashboardHeader org={MOCK_ORG_DATA.organization} />
          <main className="flex-1 p-6 flex items-center justify-center">
            <div className="max-w-md w-full p-8 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] text-center flex flex-col items-center gap-4 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-[var(--color-success)]/10 text-[var(--color-success)] flex items-center justify-center">
                <CheckCircle2 size={32} />
              </div>
              <h2 className="text-xl font-bold tracking-tight">Invitation Sent!</h2>
              <p className="text-sm text-[var(--color-text-muted)]">
                An invitation has been sent to <strong>{formData.email}</strong> to join as a {formData.role}.
              </p>
              <p className="text-xs text-[var(--color-text-muted)] mt-2">Redirecting to team directory...</p>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG_DATA.organization} />
      
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG_DATA.organization} />
        
        <main className="flex-1 p-6 flex flex-col gap-8 max-w-2xl w-full mx-auto animate-fadeIn">
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/organization/team')}
              className="w-8 h-8 flex items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-secondary)] hover:bg-[var(--color-bg-card-hover)] transition-colors text-[var(--color-text-muted)]"
            >
              <ArrowLeft size={16} />
            </button>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Invite Team Member</h1>
              <p className="text-sm text-[var(--color-text-muted)] mt-1">Send an invitation to join Acme Technologies.</p>
            </div>
          </div>

          <form className="flex flex-col gap-6 p-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)]" onSubmit={handleSubmit}>
            
            <div className="flex flex-col gap-4">
              
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-[var(--color-text-secondary)]">Full Name *</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required className="px-3 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] outline-none focus:border-[var(--color-accent-teal)]" placeholder="e.g. Jane Doe" />
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-[var(--color-text-secondary)]">Email Address *</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full pl-10 pr-3 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] outline-none focus:border-[var(--color-accent-teal)]" placeholder="jane@example.com" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-[var(--color-text-secondary)]">Department</label>
                  <select name="department" value={formData.department} onChange={handleChange} className="px-3 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] outline-none focus:border-[var(--color-accent-teal)]">
                    <option>Engineering</option>
                    <option>Product</option>
                    <option>Design</option>
                    <option>Operations</option>
                    <option>External / Client</option>
                  </select>
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-[var(--color-text-secondary)]">Role *</label>
                  <select name="role" value={formData.role} onChange={handleChange} className="px-3 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] outline-none focus:border-[var(--color-accent-teal)] text-[var(--color-accent-teal)] font-medium">
                    <option>Business Analyst</option>
                    <option>Product Manager</option>
                    <option>Project Manager</option>
                    <option>Developer</option>
                    <option>QA Engineer</option>
                    <option>Designer</option>
                    <option>Executive</option>
                    <option>Client</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-[var(--color-text-secondary)]">Initial Project Assignment</label>
                <select name="project" value={formData.project} onChange={handleChange} className="px-3 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] outline-none focus:border-[var(--color-accent-teal)]">
                  <option>All Projects (Organization Wide)</option>
                  {MOCK_ORG_DATA.projects.map(p => (
                    <option key={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
              
            </div>

            <div className="flex items-center justify-end gap-4 mt-4 pt-4 border-t border-[var(--color-border)]">
              <Button type="button" variant="ghost" onClick={() => navigate('/organization/team')}>Cancel</Button>
              <Button type="submit" variant="primary" icon={<Send size={14} />}>Send Invitation</Button>
            </div>
            
          </form>
        </main>
      </div>
    </div>
  );
}
