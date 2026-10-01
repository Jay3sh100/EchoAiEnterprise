// ── Textarea Component ───────────────────────────────────────────────────────
import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { cn } from '../../utils/helpers';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
  required?: boolean;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, hint, error, required, className, id, ...props }, ref) => {
    const textareaId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={textareaId}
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

        <textarea
          ref={ref}
          id={textareaId}
          className={cn(
            'w-full rounded-[var(--radius-sm)] px-3 py-2.5 text-sm transition-all duration-200 resize-none',
            'border outline-none',
            'placeholder:text-[var(--color-text-muted)]',
            'focus:ring-2 focus:ring-[var(--color-accent-teal)]/30',
            error
              ? 'border-[var(--color-error)] bg-[var(--color-error)]/5'
              : 'border-[var(--color-border)] bg-[var(--color-bg-secondary)] focus:border-[var(--color-accent-teal)]',
            className,
          )}
          style={{ color: 'var(--color-text-primary)' }}
          rows={4}
          {...props}
        />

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

Textarea.displayName = 'Textarea';
export default Textarea;
