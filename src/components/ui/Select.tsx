// ── Select Component ─────────────────────────────────────────────────────────
import { forwardRef, type SelectHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils/helpers';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
  required?: boolean;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, hint, error, options, placeholder, required, className, id, ...props }, ref) => {
    const selectId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={selectId}
            className="text-sm font-medium"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            {label}
            {required && (
              <span className="ml-1" style={{ color: 'var(--color-error)' }}>
                *
              </span>
            )}
          </label>
        )}

        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={cn(
              'w-full appearance-none rounded-[var(--radius-sm)] px-3 py-2.5 pr-9 text-sm transition-all duration-200',
              'border outline-none cursor-pointer',
              'focus:ring-2 focus:ring-[var(--color-accent-teal)]/30',
              error
                ? 'border-[var(--color-error)] bg-[var(--color-error)]/5'
                : 'border-[var(--color-border)] bg-[var(--color-bg-secondary)] focus:border-[var(--color-accent-teal)]',
              className,
            )}
            style={{ color: props.value ? 'var(--color-text-primary)' : 'var(--color-text-muted)' }}
            {...props}
          >
            {placeholder && (
              <option value="" style={{ color: 'var(--color-text-muted)', background: 'var(--color-bg-secondary)' }}>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option
                key={opt.value}
                value={opt.value}
                style={{ color: 'var(--color-text-primary)', background: 'var(--color-bg-secondary)' }}
              >
                {opt.label}
              </option>
            ))}
          </select>

          <ChevronDown
            size={16}
            className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: 'var(--color-text-muted)' }}
          />
        </div>

        {hint && !error && (
          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            {hint}
          </p>
        )}
        {error && (
          <p className="text-xs" style={{ color: 'var(--color-error)' }}>
            {error}
          </p>
        )}
      </div>
    );
  },
);

Select.displayName = 'Select';
export default Select;
