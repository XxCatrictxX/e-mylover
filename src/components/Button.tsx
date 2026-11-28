import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'link' | 'danger' | 'icon';
  loading?: boolean;
  loadingLabel?: string;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  loading = false,
  loadingLabel = 'Guardando…',
  children,
  className = '',
  disabled,
  type = 'button',
  ...props
}: ButtonProps) {
  const variants = {
    primary: 'min-h-[var(--spacing-header)] rounded-pill border-2 border-ink bg-accent px-7 text-lg font-semibold text-ink shadow-edge active:translate-y-0.5 active:shadow-none disabled:border-line disabled:bg-disabled disabled:text-disabled-ink disabled:shadow-none',
    secondary: 'tap-target rounded-pill border border-line-strong bg-surface px-5 font-medium text-ink disabled:border-line disabled:bg-disabled disabled:text-disabled-ink',
    link: 'tap-target rounded-pill px-3 text-sky-ink underline underline-offset-2 disabled:text-disabled-ink',
    danger: 'tap-target rounded-pill border border-error bg-surface px-5 font-medium text-error disabled:border-line disabled:bg-disabled disabled:text-disabled-ink',
    icon: 'tap-target rounded-pill text-ink disabled:text-disabled-ink',
  };

  return (
    <button
      aria-busy={loading || undefined}
      className={`${variants[variant]} transition-transform duration-quick ${className}`}
      disabled={disabled || loading}
      type={type}
      {...props}
    >
      {loading ? loadingLabel : children}
    </button>
  );
}
