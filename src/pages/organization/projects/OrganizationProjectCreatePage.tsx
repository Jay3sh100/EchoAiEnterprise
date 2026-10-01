import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MockDatabase } from '../../../services/data/MockDatabase';
import { Plus, ArrowLeft, Save, Sparkles } from 'lucide-react';
import Sidebar from '../../../components/dashboard/Sidebar';
import DashboardHeader from '../../../components/dashboard/DashboardHeader';
import Button from '../../../components/ui/Button';
import { MOCK_ORG_DATA } from '../mockOrganizationData';
import { MOCK_USERS } from '../../../authentication/mock/mockUsers';

export default function OrganizationProjectCreatePage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    client: '',
    description: '',
    startDate: '',
    endDate: '',
    methodology: 'Agile',
    priority: 'Medium',
    color: '#0ea5e9',
    icon: 'folder',
    sprintLength: '2 Weeks',
    prefix: '',
    autoGenerateCode: true,
    teamMembers: [] as string[]
  });

  const handleMemberToggle = (userId: string) => {
    setFormData(prev => {
      const isSelected = prev.teamMembers.includes(userId);
      return {
        ...prev,
        teamMembers: isSelected 
          ? prev.teamMembers.filter(id => id !== userId)
          : [...prev.teamMembers, userId]
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    MockDatabase.createProject(formData);
    navigate('/organization/projects');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG_DATA.organization} />
      
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG_DATA.organization} />
        
        <main className="flex-1 p-6 flex flex-col gap-8 max-w-4xl w-full mx-auto animate-fadeIn pb-24">
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate(-1)}
              className="w-8 h-8 flex items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-secondary)] hover:bg-[var(--color-bg-card-hover)] transition-colors text-[var(--color-text-muted)]"
            >
              <ArrowLeft size={16} />
            </button>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Create New Project</h1>
              <p className="text-sm text-[var(--color-text-muted)] mt-1">Configure workspace, team access, and AI defaults.</p>
            </div>
          </div>

          <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
            
            {/* Core Info */}
            <section className="p-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] flex flex-col gap-6">
              <h2 className="text-sm font-bold border-b border-[var(--color-border)] pb-3">Project Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-[var(--color-text-secondary)]">Project Name *</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required className="px-3 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] outline-none focus:border-[var(--color-accent-teal)]" placeholder="e.g. Payment Gateway" />
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-[var(--color-text-secondary)]">Client / Department *</label>
                  <input type="text" name="client" value={formData.client} onChange={handleChange} required className="px-3 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] outline-none focus:border-[var(--color-accent-teal)]" placeholder="e.g. Internal Operations" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-[var(--color-text-secondary)]">Description</label>
                <textarea name="description" value={formData.description} onChange={handleChange} rows={3} className="px-3 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] outline-none focus:border-[var(--color-accent-teal)] resize-none" placeholder="Brief summary of project goals..." />
              </div>

              <div className="flex flex-col gap-2 mt-2">
                <label className="text-xs font-semibold text-[var(--color-text-secondary)]">Invite Team Members</label>
                <div className="flex flex-wrap gap-2 border border-[var(--color-border)] rounded-[var(--radius-md)] p-3 bg-[var(--color-bg-secondary)] max-h-48 overflow-y-auto">
                  {MOCK_USERS.map(user => (
                    <label key={user.id} className="flex items-center gap-2 w-full sm:w-[calc(50%-4px)] md:w-[calc(33.33%-6px)] cursor-pointer hover:bg-[var(--color-bg-card)] p-2 rounded transition-colors">
                      <input 
                        type="checkbox" 
                        checked={formData.teamMembers.includes(user.id)}
                        onChange={() => handleMemberToggle(user.id)}
                        className="w-4 h-4 rounded border-[var(--color-border)] text-[var(--color-accent-teal)] focus:ring-[var(--color-accent-teal)]" 
                      />
                      <div className="flex flex-col">
                        <span className="text-sm font-medium">{user.name}</span>
                        <span className="text-xs text-[var(--color-text-muted)]">{user.organizations[0]?.role}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </section>

            {/* Timeline & Framework */}
            <section className="p-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] flex flex-col gap-6">
              <h2 className="text-sm font-bold border-b border-[var(--color-border)] pb-3">Timeline & Framework</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-[var(--color-text-secondary)]">Start Date</label>
                  <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} className="px-3 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] outline-none focus:border-[var(--color-accent-teal)] text-[var(--color-text-muted)]" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-[var(--color-text-secondary)]">Target End Date</label>
                  <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} className="px-3 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] outline-none focus:border-[var(--color-accent-teal)] text-[var(--color-text-muted)]" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-[var(--color-text-secondary)]">Methodology</label>
                  <select name="methodology" value={formData.methodology} onChange={handleChange} className="px-3 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] outline-none focus:border-[var(--color-accent-teal)]">
                    <option>Agile</option>
                    <option>Scrum</option>
                    <option>Kanban</option>
                    <option>Waterfall</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-[var(--color-text-secondary)]">Default Sprint Length</label>
                  <select name="sprintLength" value={formData.sprintLength} onChange={handleChange} className="px-3 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] outline-none focus:border-[var(--color-accent-teal)]">
                    <option>1 Week</option>
                    <option>2 Weeks</option>
                    <option>3 Weeks</option>
                    <option>4 Weeks</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Aesthetics & Config */}
            <section className="p-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] flex flex-col gap-6">
              <h2 className="text-sm font-bold border-b border-[var(--color-border)] pb-3">Configuration & Aesthetics</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-[var(--color-text-secondary)]">Priority Level</label>
                  <select name="priority" value={formData.priority} onChange={handleChange} className="px-3 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] outline-none focus:border-[var(--color-accent-teal)]">
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Critical</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-[var(--color-text-secondary)] flex justify-between">
                    Project Prefix 
                    <span className="text-[var(--color-text-muted)] font-normal text-[10px]">E.g. PAY-001</span>
                  </label>
                  <input type="text" name="prefix" value={formData.prefix} onChange={handleChange} maxLength={4} className="px-3 py-2 text-sm font-mono uppercase rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] outline-none focus:border-[var(--color-accent-teal)]" placeholder="PAY" />
                </div>
              </div>

              <div className="flex items-center gap-3 mt-2">
                <input type="checkbox" id="autoGenerate" name="autoGenerateCode" checked={formData.autoGenerateCode} onChange={handleChange} className="w-4 h-4 rounded border-[var(--color-border)] text-[var(--color-accent-teal)] focus:ring-[var(--color-accent-teal)]" />
                <label htmlFor="autoGenerate" className="text-sm text-[var(--color-text-primary)] cursor-pointer">Auto-generate project codes for tasks and requirements</label>
                <Sparkles size={14} className="text-[var(--color-accent-violet)] ml-auto" />
              </div>
            </section>

            {/* Actions */}
            <div className="flex items-center justify-end gap-4 mt-4">
              <Button type="button" variant="ghost" onClick={() => navigate(-1)}>Cancel</Button>
              <Button type="button" variant="secondary" icon={<Save size={14} />}>Save Draft</Button>
              <Button type="submit" variant="primary" icon={<Plus size={14} />}>Create Project</Button>
            </div>
            
          </form>
        </main>
      </div>
    </div>
  );
}
