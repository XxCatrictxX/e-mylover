import type { InputHTMLAttributes } from 'react';

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  count?: string;
}

export function Field({ label, error, count, id, className = '', ...props }: FieldProps) {
  const fieldId = id ?? label.toLowerCase().replaceAll(' ', '-');
  const errorId = `${fieldId}-error`;

  return (
    <label className="grid gap-2 text-sm font-semibold text-ink" htmlFor={fieldId}>
      {label}
      <input
        aria-describedby={error ? errorId : undefined}
        aria-invalid={Boolean(error)}
        className={`min-h-[var(--spacing-header)] rounded-field border border-line-strong bg-surface px-4 text-base font-normal text-ink ${className}`}
        id={fieldId}
        {...props}
      />
      {(count || error) && (
        <span className="flex justify-between gap-4 text-sm font-normal">
          <span className="text-error" id={error ? errorId : undefined}>{error}</span>
          <span className="ml-auto text-ink-soft">{count}</span>
        </span>
      )}
    </label>
  );
}
