// ── SlugField Component ───────────────────────────────────────────────────────
// Auto-generated slug from org name, editable, with live uniqueness check.

import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, XCircle, Loader2, Link2 } from 'lucide-react';
import { checkSlugAvailability } from '../../api/organization';
import { isValidSlug } from '../../utils/helpers';
import Input from '../ui/Input';

interface SlugFieldProps {
  value: string;
  onChange: (slug: string) => void;
  onAvailabilityChange: (available: boolean | null) => void;
  error?: string;
}

type AvailabilityState = 'idle' | 'checking' | 'available' | 'taken' | 'invalid';

export default function SlugField({
  value,
  onChange,
  onAvailabilityChange,
  error,
}: SlugFieldProps) {
  const [availability, setAvailability] = useState<AvailabilityState>('idle');
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!value) {
      setAvailability('idle');
      onAvailabilityChange(null);
      return;
    }

    if (!isValidSlug(value)) {
      setAvailability('invalid');
      onAvailabilityChange(false);
      return;
    }

    setAvailability('checking');
    onAvailabilityChange(null);

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      try {
        const available = await checkSlugAvailability(value);
        setAvailability(available ? 'available' : 'taken');
        onAvailabilityChange(available);
      } catch {
        setAvailability('idle');
        onAvailabilityChange(null);
      }
    }, 500);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [value, onAvailabilityChange]);

  const suffix = (() => {
    switch (availability) {
      case 'checking':
        return <Loader2 size={14} className="animate-spin" />;
      case 'available':
        return <CheckCircle2 size={14} style={{ color: 'var(--color-success)' }} />;
      case 'taken':
      case 'invalid':
        return <XCircle size={14} style={{ color: 'var(--color-error)' }} />;
      default:
        return null;
    }
  })();

  const availabilityMsg = (() => {
    if (error) return undefined; // Let parent error take over
    switch (availability) {
      case 'available':
        return undefined;
      case 'taken':
        return 'This slug is already taken.';
      case 'invalid':
        return 'Slug must be lowercase letters, numbers, and hyphens only.';
      default:
        return undefined;
    }
  })();

  const availabilityHint = availability === 'available' ? '✓ Slug is available' : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <Input
        id="org-slug"
        label="Organization Slug"
        value={value}
        onChange={(e) => onChange(e.target.value.toLowerCase())}
        placeholder="my-organization"
        prefix={<Link2 size={14} />}
        suffix={suffix}
        error={error ?? availabilityMsg}
        hint={availabilityHint}
      />
      <p className="text-xs -mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
        Used in URLs ·{' '}
        <span style={{ color: 'var(--color-accent-teal)' }}>
          echoai.app/{value || 'your-org'}
        </span>
      </p>
    </div>
  );
}
