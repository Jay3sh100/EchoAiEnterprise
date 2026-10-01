// ── Organization Settings Page ───────────────────────────────────────────────
// Route: /organization/settings

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  Palette,
  Shield,
  CreditCard,
  Blocks,
  BrainCircuit,
  AlertTriangle,
  Save,
  CheckCircle2,
  Trash2,
  Lock,
  ExternalLink,
} from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Textarea from '../../components/ui/Textarea';
import Button from '../../components/ui/Button';
import LogoUpload from '../../components/organization/LogoUpload';
import DeleteConfirmModal from '../../components/organization/DeleteConfirmModal';
import { useAppData } from '../../hooks/useAppData';
import { cn } from '../../utils/helpers';
import {
  INDUSTRY_OPTIONS,
  COUNTRY_OPTIONS,
  TIMEZONE_OPTIONS,
} from '../../data/formOptions';

type SettingsTab =
  | 'general'
  | 'branding'
  | 'security'
  | 'billing'
  | 'billing'
  | 'integrations'
  | 'danger-zone';

const TABS: { id: SettingsTab; label: string; icon: React.ReactNode }[] = [
  { id: 'general', label: 'General', icon: <Building2 size={15} /> },
  { id: 'branding', label: 'Branding', icon: <Palette size={15} /> },
  { id: 'security', label: 'Security', icon: <Shield size={15} /> },
  { id: 'billing', label: 'Billing', icon: <CreditCard size={15} /> },
  { id: 'integrations', label: 'Integrations', icon: <Blocks size={15} /> },
  { id: 'danger-zone', label: 'Danger Zone', icon: <AlertTriangle size={15} /> },
];

export default function OrganizationSettingsPage() {
  const { org: MOCK_ORG } = useAppData();

  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saving, setSaving] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // ── General Form State ──
  const [generalForm, setGeneralForm] = useState({
    name: MOCK_ORG.name,
    website: 'https://acme.com',
    industry: MOCK_ORG.industry,
    country: 'US',
    timezone: 'America/New_York',
    description: 'We build beautiful enterprise AI projects.',
  });

  // ── Branding Form State ──
  const [brandingForm, setBrandingForm] = useState({
    logo: MOCK_ORG.logo,
    primaryColor: '#18D2D1',
    secondaryColor: '#7C3AED',
    companyIcon: '',
  });

  // ── Security Form State ──
  const [securityForm, setSecurityForm] = useState({
    allowedDomains: 'acme.com, acme.org',
    passwordPolicy: 'strong',
    sessionTimeout: '24h',
    mfaEnabled: true,
  });

  // ── Handle Save ──
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setSaveSuccess(true);
      // Update mock global name (purely local UI feedback)
      MOCK_ORG.name = generalForm.name;
      MOCK_ORG.industry = generalForm.industry;
      MOCK_ORG.logo = brandingForm.logo;
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 1000);
  };

  // ── Handle Delete ──
  const handleDeleteConfirm = () => {
    setIsDeleteModalOpen(false);
    navigate('/organization/create');
  };

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}
    >
      {/* Sidebar */}
      <Sidebar org={MOCK_ORG} />

      {/* Main Workspace Content */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />

        <main className="flex-1 p-6 flex flex-col gap-6 max-w-5xl w-full mx-auto animate-fadeIn">
          {/* Header */}
          <div>
            <h2 className="text-xl font-bold tracking-tight">Organization Settings</h2>
            <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
              Manage your identity, branding, security configurations, and provider API keys.
            </p>
          </div>

          {/* Success toast / message banner */}
          {saveSuccess && (
            <div
              className="flex items-center gap-2 rounded-[var(--radius-sm)] px-4 py-3 text-sm border animate-fadeIn"
              style={{
                background: 'var(--color-success)/10',
                borderColor: 'var(--color-success)/30',
                color: 'var(--color-success)',
              }}
            >
              <CheckCircle2 size={16} />
              Changes saved successfully.
            </div>
          )}

          {/* Layout Grid (Left Tabs, Right Form) */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
            {/* Tabs List */}
            <div
              className="flex flex-row md:flex-col overflow-x-auto md:overflow-visible gap-1 pb-2 md:pb-0 border-b md:border-b-0 md:border-r"
              style={{ borderColor: 'var(--color-border)' }}
              role="tablist"
            >
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  id={`settings-tab-${tab.id}`}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex items-center gap-2.5 px-4 py-2.5 rounded-[var(--radius-sm)] text-sm font-medium transition-all cursor-pointer whitespace-nowrap md:mr-4',
                    activeTab === tab.id
                      ? tab.id === 'danger-zone'
                        ? 'bg-[var(--color-error)]/10 text-[var(--color-error)]'
                        : 'bg-[var(--color-accent-teal)]/10 text-[var(--color-accent-teal)]'
                      : 'text-[var(--color-text-muted)] hover:bg-[var(--color-bg-card)] hover:text-[var(--color-text-primary)]',
                  )}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Form Content Panel */}
            <div
              className="md:col-span-3 rounded-[var(--radius-md)] border p-6"
              style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}
            >
              {/* ── GENERAL TAB ── */}
              {activeTab === 'general' && (
                <form id="settings-general-form" onSubmit={handleSave} className="flex flex-col gap-6">
                  <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent-teal)' }}>
                    General Info
                  </h3>
                  <div className="flex flex-col gap-4">
                    <Input
                      id="sett-org-name"
                      label="Organization Name"
                      required
                      value={generalForm.name}
                      onChange={(e) => setGeneralForm({ ...generalForm, name: e.target.value })}
                    />
                    <Input
                      id="sett-org-website"
                      label="Website"
                      type="url"
                      value={generalForm.website}
                      onChange={(e) => setGeneralForm({ ...generalForm, website: e.target.value })}
                    />
                    <Select
                      id="sett-org-industry"
                      label="Industry"
                      options={INDUSTRY_OPTIONS}
                      value={generalForm.industry}
                      onChange={(e) => setGeneralForm({ ...generalForm, industry: e.target.value })}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Select
                        id="sett-org-country"
                        label="Country"
                        options={COUNTRY_OPTIONS}
                        value={generalForm.country}
                        onChange={(e) => setGeneralForm({ ...generalForm, country: e.target.value })}
                      />
                      <Select
                        id="sett-org-timezone"
                        label="Timezone"
                        options={TIMEZONE_OPTIONS}
                        value={generalForm.timezone}
                        onChange={(e) => setGeneralForm({ ...generalForm, timezone: e.target.value })}
                      />
                    </div>
                    <Textarea
                      id="sett-org-desc"
                      label="Description"
                      rows={3}
                      value={generalForm.description}
                      onChange={(e) => setGeneralForm({ ...generalForm, description: e.target.value })}
                    />
                  </div>
                  <div className="flex justify-end pt-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
                    <Button id="btn-save-general" type="submit" variant="primary" loading={saving} icon={<Save size={14} />}>
                      Save Changes
                    </Button>
                  </div>
                </form>
              )}

              {/* ── BRANDING TAB ── */}
              {activeTab === 'branding' && (
                <form id="settings-branding-form" onSubmit={handleSave} className="flex flex-col gap-6">
                  <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent-teal)' }}>
                    Branding & Customizations
                  </h3>
                  <div className="flex flex-col gap-5">
                    <LogoUpload
                      value={brandingForm.logo}
                      onChange={(logo) => setBrandingForm({ ...brandingForm, logo })}
                      orgName={generalForm.name}
                    />

                    {/* Colors */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                          Primary Brand Color
                        </label>
                        <div className="flex gap-2 mt-1.5">
                          <input
                            type="color"
                            className="w-10 h-10 rounded border cursor-pointer bg-transparent"
                            style={{ borderColor: 'var(--color-border)' }}
                            value={brandingForm.primaryColor}
                            onChange={(e) => setBrandingForm({ ...brandingForm, primaryColor: e.target.value })}
                          />
                          <Input
                            id="sett-color-primary"
                            value={brandingForm.primaryColor}
                            onChange={(e) => setBrandingForm({ ...brandingForm, primaryColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                          Secondary Accent Color
                        </label>
                        <div className="flex gap-2 mt-1.5">
                          <input
                            type="color"
                            className="w-10 h-10 rounded border cursor-pointer bg-transparent"
                            style={{ borderColor: 'var(--color-border)' }}
                            value={brandingForm.secondaryColor}
                            onChange={(e) => setBrandingForm({ ...brandingForm, secondaryColor: e.target.value })}
                          />
                          <Input
                            id="sett-color-secondary"
                            value={brandingForm.secondaryColor}
                            onChange={(e) => setBrandingForm({ ...brandingForm, secondaryColor: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Company Icon Upload */}
                    <LogoUpload
                      value={brandingForm.companyIcon}
                      onChange={(companyIcon) => setBrandingForm({ ...brandingForm, companyIcon: companyIcon || '' })}
                      orgName="Company Icon"
                    />
                  </div>
                  <div className="flex justify-end pt-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
                    <Button id="btn-save-branding" type="submit" variant="primary" loading={saving} icon={<Save size={14} />}>
                      Save Brand Settings
                    </Button>
                  </div>
                </form>
              )}

              {/* ── SECURITY TAB ── */}
              {activeTab === 'security' && (
                <form id="settings-security-form" onSubmit={handleSave} className="flex flex-col gap-6">
                  <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent-teal)' }}>
                    Security Policies
                  </h3>
                  <div className="flex flex-col gap-4">
                    <Input
                      id="sett-sec-domains"
                      label="Allowed Email Domains"
                      hint="Comma separated (e.g. acme.com, partner.com)"
                      value={securityForm.allowedDomains}
                      onChange={(e) => setSecurityForm({ ...securityForm, allowedDomains: e.target.value })}
                    />
                    <Select
                      id="sett-sec-pwd"
                      label="Password Policy"
                      options={[
                        { value: 'standard', label: 'Standard (min 8 chars)' },
                        { value: 'strong', label: 'Strong (min 10 chars, symbol, number)' },
                        { value: 'enterprise', label: 'Enterprise (min 14 chars, expiry, rotation)' },
                      ]}
                      value={securityForm.passwordPolicy}
                      onChange={(e) => setSecurityForm({ ...securityForm, passwordPolicy: e.target.value })}
                    />
                    <Select
                      id="sett-sec-timeout"
                      label="Session Timeout"
                      options={[
                        { value: '1h', label: '1 hour' },
                        { value: '12h', label: '12 hours' },
                        { value: '24h', label: '24 hours' },
                        { value: '7d', label: '7 days' },
                      ]}
                      value={securityForm.sessionTimeout}
                      onChange={(e) => setSecurityForm({ ...securityForm, sessionTimeout: e.target.value })}
                    />

                    {/* MFA Toggle */}
                    <div className="flex items-center justify-between p-4 rounded-[var(--radius-sm)] border" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}>
                      <div>
                        <p className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>
                          Enforce Multi-Factor Authentication (MFA)
                        </p>
                        <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                          Force all organization members to configure and sign in with MFA.
                        </p>
                      </div>
                      <button
                        id="btn-mfa-toggle"
                        type="button"
                        className={cn(
                          'w-11 h-6 rounded-full relative transition-colors duration-200 outline-none',
                          securityForm.mfaEnabled ? 'bg-[var(--color-accent-teal)]' : 'bg-[var(--color-border)]',
                        )}
                        onClick={() => setSecurityForm({ ...securityForm, mfaEnabled: !securityForm.mfaEnabled })}
                      >
                        <span
                          className={cn(
                            'block w-4 h-4 rounded-full bg-white transition-transform duration-200 absolute top-1',
                            securityForm.mfaEnabled ? 'left-6' : 'left-1',
                          )}
                        />
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-end pt-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
                    <Button id="btn-save-security" type="submit" variant="primary" loading={saving} icon={<Save size={14} />}>
                      Save Security Config
                    </Button>
                  </div>
                </form>
              )}

              {/* ── BILLING TAB ── */}
              {activeTab === 'billing' && (
                <div className="flex flex-col gap-6">
                  <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent-teal)' }}>
                    Subscription & Billing
                  </h3>
                  
                  {/* Current Plan Overview */}
                  <div className="p-5 rounded-[var(--radius-md)] border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--color-accent-violet)' }}>
                        Current Subscription
                      </span>
                      <h4 className="text-lg font-bold mt-1" style={{ color: 'var(--color-text-primary)' }}>
                        Enterprise Plan
                      </h4>
                      <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                        Unlimited workspaces, advanced AI insights, and SSO protection.
                      </p>
                    </div>
                    <Button id="btn-upgrade" variant="secondary" size="sm" icon={<ExternalLink size={13} />} iconPosition="right">
                      Manage Portal
                    </Button>
                  </div>

                  {/* Payment Details */}
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--color-text-secondary)' }}>
                      Payment Method
                    </h4>
                    <div className="p-4 rounded-[var(--radius-sm)] border flex items-center justify-between" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-7 rounded border bg-black flex items-center justify-center font-bold text-xs" style={{ borderColor: 'var(--color-border)', color: 'var(--color-accent-teal)' }}>
                          VISA
                        </div>
                        <div>
                          <p className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>
                            Visa ending in 4242
                          </p>
                          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                            Expires 12 / 2028
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-medium" style={{ color: 'var(--color-accent-teal)' }}>
                        Active
                      </span>
                    </div>
                  </div>

                  {/* Invoice History */}
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--color-text-secondary)' }}>
                      Invoice History
                    </h4>
                    <div className="border rounded-[var(--radius-md)] overflow-hidden" style={{ borderColor: 'var(--color-border)' }}>
                      <table className="w-full text-left border-collapse text-xs block md:table">
                        <thead className="hidden md:table-header-group">
                          <tr className="border-b" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}>
                            <th className="p-3 font-semibold" style={{ color: 'var(--color-text-secondary)' }}>Invoice</th>
                            <th className="p-3 font-semibold" style={{ color: 'var(--color-text-secondary)' }}>Date</th>
                            <th className="p-3 font-semibold" style={{ color: 'var(--color-text-secondary)' }}>Amount</th>
                            <th className="p-3 font-semibold text-right" style={{ color: 'var(--color-text-secondary)' }}>Action</th>
                          </tr>
                        </thead>
                        <tbody className="block md:table-row-group divide-y-0 md:divide-y p-3 md:p-0 space-y-3 md:space-y-0" style={{ borderColor: 'var(--color-border)' }}>
                          <tr className="block md:table-row border border-[var(--color-border)] md:border-none rounded-[var(--radius-sm)] md:rounded-none">
                            <td className="flex justify-between md:table-cell p-3 border-b border-[var(--color-border)]/50 md:border-none" style={{ color: 'var(--color-text-primary)' }}>
                              <span className="md:hidden font-semibold text-[var(--color-text-muted)]">Invoice</span>
                              #EAI-8294
                            </td>
                            <td className="flex justify-between md:table-cell p-3 border-b border-[var(--color-border)]/50 md:border-none" style={{ color: 'var(--color-text-muted)' }}>
                              <span className="md:hidden font-semibold text-[var(--color-text-muted)]">Date</span>
                              Jul 01, 2026
                            </td>
                            <td className="flex justify-between md:table-cell p-3 border-b border-[var(--color-border)]/50 md:border-none" style={{ color: 'var(--color-text-primary)' }}>
                              <span className="md:hidden font-semibold text-[var(--color-text-muted)]">Amount</span>
                              $499.00
                            </td>
                            <td className="flex justify-between md:table-cell p-3 md:text-right">
                              <span className="md:hidden font-semibold text-[var(--color-text-muted)]">Action</span>
                              <a href="#" className="font-semibold transition-colors hover:text-[var(--color-accent-teal)]" style={{ color: 'var(--color-text-muted)' }}>
                                PDF
                              </a>
                            </td>
                          </tr>
                          <tr className="block md:table-row border border-[var(--color-border)] md:border-none rounded-[var(--radius-sm)] md:rounded-none">
                            <td className="flex justify-between md:table-cell p-3 border-b border-[var(--color-border)]/50 md:border-none" style={{ color: 'var(--color-text-primary)' }}>
                              <span className="md:hidden font-semibold text-[var(--color-text-muted)]">Invoice</span>
                              #EAI-7651
                            </td>
                            <td className="flex justify-between md:table-cell p-3 border-b border-[var(--color-border)]/50 md:border-none" style={{ color: 'var(--color-text-muted)' }}>
                              <span className="md:hidden font-semibold text-[var(--color-text-muted)]">Date</span>
                              Jun 01, 2026
                            </td>
                            <td className="flex justify-between md:table-cell p-3 border-b border-[var(--color-border)]/50 md:border-none" style={{ color: 'var(--color-text-primary)' }}>
                              <span className="md:hidden font-semibold text-[var(--color-text-muted)]">Amount</span>
                              $499.00
                            </td>
                            <td className="flex justify-between md:table-cell p-3 md:text-right">
                              <span className="md:hidden font-semibold text-[var(--color-text-muted)]">Action</span>
                              <a href="#" className="font-semibold transition-colors hover:text-[var(--color-accent-teal)]" style={{ color: 'var(--color-text-muted)' }}>
                                PDF
                              </a>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* ── INTEGRATIONS TAB ── */}
              {activeTab === 'integrations' && (
                <div className="flex flex-col gap-6">
                  <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent-teal)' }}>
                    App Integrations
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Integration Card 1 */}
                    <div className="p-4 rounded-[var(--radius-md)] border flex flex-col justify-between gap-4" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}>
                      <div className="flex gap-3">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: '#4A154B/15', color: '#4A154B' }}>
                          #
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>Slack</h4>
                          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                            Sync meetings alerts and project changes directly to Slack.
                          </p>
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <Button id="btn-slack-connect" variant="secondary" size="sm">Connect</Button>
                      </div>
                    </div>

                    {/* Integration Card 2 */}
                    <div className="p-4 rounded-[var(--radius-md)] border flex flex-col justify-between gap-4" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}>
                      <div className="flex gap-3">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: '#24292F/15', color: '#24292F' }}>
                          G
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>GitHub</h4>
                          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                            Import pull requests and commit activities for AI metrics.
                          </p>
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <Button id="btn-github-disconnect" variant="ghost" size="sm" className="text-[var(--color-error)] hover:bg-[var(--color-error)]/10">Disconnect</Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ── DANGER ZONE TAB ── */}
              {activeTab === 'danger-zone' && (
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-2">
                    <AlertTriangle size={18} style={{ color: 'var(--color-error)' }} />
                    <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-error)' }}>
                      Danger Zone
                    </h3>
                  </div>
                  
                  <div className="p-5 rounded-[var(--radius-md)] border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4" style={{ borderColor: 'var(--color-error)/30', background: 'var(--color-error)/5' }}>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold flex items-center gap-1.5" style={{ color: 'var(--color-error)' }}>
                        <Lock size={13} />
                        Delete this organization
                      </h4>
                      <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                        Permanently delete this organization, including all associated workspaces, projects, teams, meetings, and metadata.
                      </p>
                    </div>
                    <Button
                      id="btn-delete-org-trigger"
                      variant="danger"
                      icon={<Trash2 size={14} />}
                      onClick={() => setIsDeleteModalOpen(true)}
                    >
                      Delete Organization
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Delete Modal */}
      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        orgName={generalForm.name}
      />
    </div>
  );
}
