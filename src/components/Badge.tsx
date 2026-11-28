import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  tone?: 'default' | 'success' | 'error';
}

export function Badge({ children, tone = 'default' }: BadgeProps) {
  const tones = {
    default: 'bg-sky text-ink',
    success: 'bg-success-soft text-success',
    error: 'bg-error-soft text-error',
  };

  return <span className={`inline-flex min-h-tap items-center gap-2 rounded-chip px-3 text-sm font-semibold ${tones[tone]}`}>{children}</span>;
}
