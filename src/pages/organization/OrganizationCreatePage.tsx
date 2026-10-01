// ── Organization Create Page ─────────────────────────────────────────────────
// Route: /organization/create

import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  Globe,
  ArrowRight,
  Sparkles,
  ChevronLeft,
} from 'lucide-react';

import { createOrganization } from '../../api/organization';
import { generateSlug, isValidUrl } from '../../utils/helpers';
import type { FormErrors, OrganizationSize } from '../../types/organization';

import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Textarea from '../../components/ui/Textarea';
import Button from '../../components/ui/Button';
import LogoUpload from '../../components/organization/LogoUpload';
import SlugField from '../../components/organization/SlugField';

import {
  INDUSTRY_OPTIONS,
  SIZE_OPTIONS,
  COUNTRY_OPTIONS,
  TIMEZONE_OPTIONS,
} from '../../data/formOptions';

// ── Form state ────────────────────────────────────────────────────────────────
interface FormState {
  name: string;
  slug: string;
  website: string;
  industry: string;
  size: string;
  country: string;
  timezone: string;
  description: string;
  logo?: string;
}

const INITIAL_STATE: FormState = {
  name: '',
  slug: '',
  website: '',
  industry: '',
  size: '',
  country: '',
  timezone: '',
  description: '',
  logo: undefined,
};

// ── Section wrapper ───────────────────────────────────────────────────────────
function FormSection({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-widest" style={{ color: 'var(--color-accent-teal)' }}>
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
            {subtitle}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function OrganizationCreatePage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [slugAvailable, setSlugAvailable] = useState<boolean | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const slugWasManuallyEdited = useRef(false);

  // Auto-generate slug from name
  useEffect(() => {
    if (!slugWasManuallyEdited.current) {
      setForm((prev) => ({ ...prev, slug: generateSlug(prev.name) }));
    }
  }, [form.name]);

  const setField = useCallback(
    <K extends keyof FormState>(key: K, value: FormState[K]) => {
      setForm((prev) => ({ ...prev, [key]: value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    },
    [],
  );

  const handleSlugChange = useCallback((slug: string) => {
    slugWasManuallyEdited.current = true;
    setForm((prev) => ({ ...prev, slug }));
    setErrors((prev) => ({ ...prev, slug: undefined }));
  }, []);

  // ── Validation ──────────────────────────────────────────────────────────────
  function validate(): boolean {
    const next: FormErrors = {};

    if (!form.name.trim()) {
      next.name = 'Organization name is required.';
    }

    if (!form.slug.trim()) {
      next.slug = 'Slug is required.';
    } else if (slugAvailable === false) {
      next.slug = 'This slug is already taken or invalid.';
    } else if (slugAvailable === null && form.slug) {
      next.slug = 'Please wait while we verify the slug.';
    }

    if (form.website && !isValidUrl(form.website)) {
      next.website = 'Please enter a valid URL (e.g. https://example.com).';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  // ── Submit ──────────────────────────────────────────────────────────────────
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await createOrganization({
        name: form.name.trim(),
        slug: form.slug.trim(),
        website: form.website || undefined,
        industry: form.industry || undefined,
        size: (form.size as OrganizationSize) || undefined,
        country: form.country || undefined,
        timezone: form.timezone || undefined,
        description: form.description || undefined,
        logo: form.logo,
      });

      navigate('/organization/dashboard');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      if (msg === 'SLUG_TAKEN') {
        setErrors({ slug: 'This slug is already taken.' });
      } else {
        setErrors({ general: 'Something went wrong. Please try again.' });
      }
    } finally {
      setSubmitting(false);
    }
  }

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <div
      className="min-h-screen"
      style={{ background: 'var(--color-bg-primary)' }}
    >
      {/* ── Background gradient blobs ── */}
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-[0.07] blur-[120px]"
          style={{ background: 'var(--color-accent-teal)' }}
        />
        <div
          className="absolute top-1/2 -right-40 w-[500px] h-[500px] rounded-full opacity-[0.06] blur-[140px]"
          style={{ background: 'var(--color-accent-violet)' }}
        />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* ── Top nav bar ── */}
        <header
          className="flex items-center justify-between px-6 py-4 border-b"
          style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-primary)/80' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'var(--color-accent-teal)' }}
            >
              <Sparkles size={16} color="var(--color-bg-primary)" />
            </div>
            <span
              className="text-sm font-semibold tracking-tight"
              style={{ color: 'var(--color-text-primary)' }}
            >
              EchoAI Enterprise
            </span>
          </div>

          <Button
            variant="ghost"
            size="sm"
            icon={<ChevronLeft size={14} />}
            iconPosition="left"
            onClick={() => navigate(-1)}
            id="btn-cancel-top"
          >
            Cancel
          </Button>
        </header>

        {/* ── Main content ── */}
        <main className="flex-1 flex items-start justify-center px-4 py-12">
          <div className="w-full max-w-2xl">
            {/* Page title */}
            <div className="text-center mb-10 animate-fadeIn">
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4 text-xs font-medium border"
                style={{
                  background: 'var(--color-accent-teal)/10',
                  border: '1px solid var(--color-accent-teal)/30',
                  color: 'var(--color-accent-teal)',
                }}
              >
                <Building2 size={12} />
                New Organization
              </div>
              <h1
                className="text-3xl font-bold tracking-tight"
                style={{ color: 'var(--color-text-primary)' }}
              >
                Set up your workspace
              </h1>
              <p className="mt-2 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                Your organization is the root of all projects, teams, and AI intelligence.
              </p>
            </div>

            {/* Form card */}
            <div
              className="rounded-[var(--radius-lg)] border p-8 animate-fadeIn"
              style={{
                background: 'var(--color-bg-card)',
                borderColor: 'var(--color-border)',
                boxShadow: '0 0 60px rgba(0,0,0,0.4)',
              }}
            >
              {errors.general && (
                <div
                  className="mb-6 rounded-[var(--radius-sm)] px-4 py-3 text-sm border"
                  style={{
                    background: 'var(--color-error)/10',
                    borderColor: 'var(--color-error)/30',
                    color: 'var(--color-error)',
                  }}
                  role="alert"
                >
                  {errors.general}
                </div>
              )}

              <form
                id="org-create-form"
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-8"
              >
                {/* ── Section 1: Core Identity ── */}
                <FormSection
                  title="Identity"
                  subtitle="The public face of your organization on EchoAI."
                >
                  <Input
                    id="org-name"
                    label="Organization Name"
                    required
                    placeholder="Acme Corporation"
                    value={form.name}
                    onChange={(e) => setField('name', e.target.value)}
                    error={errors.name}
                    prefix={<Building2 size={14} />}
                    autoFocus
                    autoComplete="organization"
                  />

                  <SlugField
                    value={form.slug}
                    onChange={handleSlugChange}
                    onAvailabilityChange={setSlugAvailable}
                    error={errors.slug}
                  />

                  <Input
                    id="org-website"
                    label="Company Website"
                    placeholder="https://acme.com"
                    type="url"
                    value={form.website}
                    onChange={(e) => setField('website', e.target.value)}
                    error={errors.website}
                    prefix={<Globe size={14} />}
                  />

                  <LogoUpload
                    value={form.logo}
                    onChange={(logo) => setField('logo', logo as string)}
                    orgName={form.name}
                  />
                </FormSection>

                {/* Divider */}
                <div className="h-px" style={{ background: 'var(--color-border)' }} />

                {/* ── Section 2: Profile ── */}
                <FormSection
                  title="Profile"
                  subtitle="Help us tailor AI insights for your organization type."
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Select
                      id="org-industry"
                      label="Industry"
                      options={INDUSTRY_OPTIONS}
                      placeholder="Select industry"
                      value={form.industry}
                      onChange={(e) => setField('industry', e.target.value)}
                    />
                    <Select
                      id="org-size"
                      label="Organization Size"
                      options={SIZE_OPTIONS}
                      placeholder="Select size"
                      value={form.size}
                      onChange={(e) => setField('size', e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Select
                      id="org-country"
                      label="Country"
                      options={COUNTRY_OPTIONS}
                      placeholder="Select country"
                      value={form.country}
                      onChange={(e) => setField('country', e.target.value)}
                    />
                    <Select
                      id="org-timezone"
                      label="Timezone"
                      options={TIMEZONE_OPTIONS}
                      placeholder="Select timezone"
                      value={form.timezone}
                      onChange={(e) => setField('timezone', e.target.value)}
                    />
                  </div>

                  <Textarea
                    id="org-description"
                    label="Organization Description"
                    placeholder="Tell us what your organization does, its mission, and goals..."
                    value={form.description}
                    onChange={(e) => setField('description', e.target.value)}
                    hint="Optional · Markdown supported · Max 500 characters"
                    maxLength={500}
                    rows={4}
                  />
                </FormSection>

                {/* Divider */}
                <div className="h-px" style={{ background: 'var(--color-border)' }} />

                {/* ── What gets created preview ── */}
                <div
                  className="rounded-[var(--radius-sm)] px-4 py-3 flex items-start gap-3 border"
                  style={{
                    background: 'var(--color-accent-teal)/5',
                    borderColor: 'var(--color-accent-teal)/20',
                  }}
                >
                  <Sparkles size={16} className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent-teal)' }} />
                  <div>
                    <p className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>
                      What will be created
                    </p>
                    <ul className="mt-1 text-xs space-y-0.5" style={{ color: 'var(--color-text-muted)' }}>
                      <li>· Organization workspace with unique ID</li>
                      <li>· Default workspace named <strong style={{ color: 'var(--color-text-secondary)' }}>"General"</strong></li>
                      <li>· You as the organization owner</li>
                      <li>· AI Intelligence layer for your org</li>
                    </ul>
                  </div>
                </div>

                {/* ── Actions ── */}
                <div className="flex items-center justify-between pt-2 gap-3">
                  <Button
                    id="btn-cancel"
                    type="button"
                    variant="secondary"
                    size="lg"
                    onClick={() => navigate(-1)}
                    disabled={submitting}
                    className="w-full sm:w-auto"
                  >
                    Cancel
                  </Button>

                  <Button
                    id="btn-create-org"
                    type="submit"
                    variant="primary"
                    size="lg"
                    loading={submitting}
                    icon={<ArrowRight size={16} />}
                    iconPosition="right"
                    className="w-full sm:w-auto"
                  >
                    {submitting ? 'Creating…' : 'Create Organization'}
                  </Button>
                </div>
              </form>
            </div>

            {/* Footer note */}
            <p
              className="text-center text-xs mt-6"
              style={{ color: 'var(--color-text-muted)' }}
            >
              By creating an organization you agree to the EchoAI{' '}
              <a href="#" style={{ color: 'var(--color-accent-teal)' }}>
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" style={{ color: 'var(--color-accent-teal)' }}>
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
