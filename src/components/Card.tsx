import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'soft' | 'plain' | 'rose';
  children: ReactNode;
}

export function Card({ variant = 'soft', children, className = '', ...props }: CardProps) {
  const variants = {
    soft: 'bg-sky-soft',
    plain: 'border border-line bg-surface',
    rose: 'bg-accent-soft',
  };

  return <div className={`rounded-card p-5 ${variants[variant]} ${className}`} {...props}>{children}</div>;
}
