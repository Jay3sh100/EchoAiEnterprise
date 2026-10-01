// ── Button Component ─────────────────────────────────────────────────────────
import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/helpers';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidthOnMobile?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    'bg-[var(--color-accent-teal)] text-[var(--color-bg-primary)]',
    'hover:bg-[var(--color-accent-hover)]',
    'shadow-[0_0_20px_var(--color-accent-teal)/30]',
    'hover:shadow-[0_0_28px_var(--color-accent-teal)/45]',
    'disabled:bg-[var(--color-border)] disabled:text-[var(--color-text-muted)] disabled:shadow-none',
  ].join(' '),
  secondary: [
    'bg-transparent border border-[var(--color-border)]',
    'text-[var(--color-text-secondary)]',
    'hover:border-[var(--color-accent-teal)] hover:text-[var(--color-text-primary)]',
    'hover:bg-[var(--color-bg-card)]',
    'disabled:opacity-40',
  ].join(' '),
  ghost: [
    'bg-transparent text-[var(--color-text-secondary)]',
    'hover:bg-[var(--color-bg-card)] hover:text-[var(--color-text-primary)]',
    'disabled:opacity-40',
  ].join(' '),
  danger: [
    'bg-[var(--color-error)] text-white',
    'hover:bg-[var(--color-error)]/90',
    'disabled:opacity-40',
  ].join(' '),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5 max-md:min-h-[44px]',
  md: 'h-10 px-4 text-sm gap-2 max-md:min-h-[44px]',
  lg: 'h-12 px-6 text-sm gap-2 max-md:min-h-[44px]',
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      icon,
      iconPosition = 'left',
      fullWidthOnMobile = false,
      children,
      className,
      disabled,
      ...props
    },
    ref,
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={cn(
          'inline-flex items-center justify-center rounded-[var(--radius-sm)]',
          'font-medium transition-all duration-200 cursor-pointer',
          'focus-visible:outline-2 focus-visible:outline-[var(--color-accent-teal)]',
          'disabled:cursor-not-allowed',
          fullWidthOnMobile ? 'max-md:w-full' : '',
          variantStyles[variant],
          sizeStyles[size],
          className,
        )}
        {...props}
      >
        {loading ? (
          <Loader2 size={16} className="animate-spin shrink-0" />
        ) : (
          icon && iconPosition === 'left' && (
            <span className="shrink-0">{icon}</span>
          )
        )}
        {children}
        {!loading && icon && iconPosition === 'right' && (
          <span className="shrink-0">{icon}</span>
        )}
      </button>
    );
  },
);

Button.displayName = 'Button';
export default Button;
