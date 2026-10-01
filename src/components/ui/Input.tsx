// ── Input Component ───────────────────────────────────────────────────────────
import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '../../utils/helpers';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'> {
  label?: string;
  hint?: string;
  error?: string;
  suffix?: React.ReactNode;
  prefix?: React.ReactNode;
  required?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, hint, error, suffix, prefix, required, className, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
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

        <div className="relative flex items-center">
          {prefix && (
            <div
              className="absolute left-3 flex items-center pointer-events-none"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {prefix}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            className={cn(
              'w-full rounded-[var(--radius-sm)] px-3 py-2.5 text-sm transition-all duration-200',
              'border outline-none',
              'placeholder:text-[var(--color-text-muted)]',
              'focus:ring-2 focus:ring-[var(--color-accent-teal)]/30',
              prefix && 'pl-9',
              suffix && 'pr-9',
              error
                ? 'border-[var(--color-error)] bg-[var(--color-error)]/5'
                : 'border-[var(--color-border)] bg-[var(--color-bg-secondary)] focus:border-[var(--color-accent-teal)]',
              className,
            )}
            style={{ color: 'var(--color-text-primary)' }}
            {...props}
          />

          {suffix && (
            <div
              className="absolute right-3 flex items-center pointer-events-none"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {suffix}
            </div>
          )}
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

Input.displayName = 'Input';
export default Input;
