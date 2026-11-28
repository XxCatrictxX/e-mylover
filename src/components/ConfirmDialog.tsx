import { useEffect } from 'react';
import { Button } from './Button';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({ open, title, description, confirmLabel = 'Eliminar', onConfirm, onCancel }: ConfirmDialogProps) {
  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [onCancel, open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-scrim px-gutter" role="presentation" onMouseDown={onCancel}>
      <div aria-describedby="confirm-description" aria-labelledby="confirm-title" aria-modal="true" className="w-full rounded-card bg-surface p-5" role="dialog" onMouseDown={(event) => event.stopPropagation()}>
        <h2 className="font-serif text-xl font-medium" id="confirm-title">{title}</h2>
        <p className="mt-4 text-ink-soft" id="confirm-description">{description}</p>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="secondary" onClick={onCancel}>Cancelar</Button>
          <Button variant="danger" onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </div>
    </div>
  );
}
