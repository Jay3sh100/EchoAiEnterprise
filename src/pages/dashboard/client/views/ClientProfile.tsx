import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { User, Shield, Bell, Settings, LogOut } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function ClientProfile() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  user  } = data;

  return (
    <div className="p-6 flex flex-col gap-8 animate-fadeIn max-w-[1000px] mx-auto w-full">
      
      <div className="flex items-center gap-4 p-8 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
        <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-full bg-[var(--color-bg-secondary)] border-2 border-[var(--color-accent-teal)]" />
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">{user.name}</h1>
          <div className="flex items-center gap-3 text-sm text-[var(--color-text-muted)] mt-1">
            <span>{user.role}</span>
            <span>•</span>
            <span className="font-semibold text-[var(--color-text-secondary)]">{user.company}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div className="md:col-span-2 flex flex-col gap-6">
          <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
            <h2 className="text-base font-bold text-[var(--color-text-primary)] flex items-center gap-2 mb-6">
              <User size={18} className="text-[var(--color-accent-teal)]" /> Personal Information
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Full Name</label>
                <input type="text" defaultValue={user.name} className="bg-[var(--color-bg-secondary)] border p-2.5 rounded-lg text-sm text-[var(--color-text-primary)] outline-none" style={{ borderColor: 'var(--color-border)' }} />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Company</label>
                <input type="text" defaultValue={user.company} disabled className="bg-[var(--color-bg-primary)] border p-2.5 rounded-lg text-sm text-[var(--color-text-muted)] outline-none cursor-not-allowed" style={{ borderColor: 'var(--color-border)' }} />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Email Address</label>
                <input type="email" defaultValue="client@echoai.com" className="bg-[var(--color-bg-secondary)] border p-2.5 rounded-lg text-sm text-[var(--color-text-primary)] outline-none" style={{ borderColor: 'var(--color-border)' }} />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Timezone</label>
                <select className="bg-[var(--color-bg-secondary)] border p-2.5 rounded-lg text-sm text-[var(--color-text-primary)] outline-none" style={{ borderColor: 'var(--color-border)' }}>
                  <option>Eastern Time (EST)</option>
                  <option>Pacific Time (PST)</option>
                  <option>London (GMT)</option>
                </select>
              </div>
            </div>
            <Button variant="primary" className="mt-6 bg-[var(--color-accent-teal)] hover:bg-[var(--color-accent-teal)]/90 border-none text-black">Save Changes</Button>
          </div>

          <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
            <h2 className="text-base font-bold text-[var(--color-text-primary)] flex items-center gap-2 mb-6">
              <Shield size={18} className="text-amber-500" /> Security Settings
            </h2>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between pb-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
                <div>
                  <h3 className="text-sm font-bold text-[var(--color-text-primary)]">Change Password</h3>
                  <p className="text-xs text-[var(--color-text-muted)]">Update your login credentials securely.</p>
                </div>
                <Button variant="ghost" className="border bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)]" style={{ borderColor: 'var(--color-border)' }}>Update</Button>
              </div>
              <div className="flex items-center justify-between pt-2">
                <div>
                  <h3 className="text-sm font-bold text-[var(--color-text-primary)]">Two-Factor Authentication (2FA)</h3>
                  <p className="text-xs text-[var(--color-text-muted)]">Add an extra layer of security to your account.</p>
                </div>
                <Button variant="ghost" className="border bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)]" style={{ borderColor: 'var(--color-border)' }}>Enable 2FA</Button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
            <h2 className="text-base font-bold text-[var(--color-text-primary)] flex items-center gap-2 mb-6">
              <Bell size={18} className="text-[var(--color-accent-violet)]" /> Notification Preferences
            </h2>
            <div className="flex flex-col gap-4">
              {[
                { label: 'Email Notifications', desc: 'Receive daily summaries.' },
                { label: 'Meeting Reminders', desc: 'Alerts before meetings.' },
                { label: 'Document Alerts', desc: 'When new files are shared.' },
                { label: 'Approval Requests', desc: 'When your sign-off is needed.' }
              ].map((pref, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-[var(--color-text-primary)]">{pref.label}</h3>
                    <p className="text-[10px] text-[var(--color-text-muted)]">{pref.desc}</p>
                  </div>
                  <div className="w-8 h-4 rounded-full bg-[var(--color-accent-teal)] relative cursor-pointer">
                    <div className="absolute right-0.5 top-0.5 w-3 h-3 rounded-full bg-black"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
