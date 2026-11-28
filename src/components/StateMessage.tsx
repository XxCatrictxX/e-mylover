import { CircleAlert } from 'lucide-react';
import { Button } from './Button';

interface StateMessageProps {
  kind: 'error' | 'empty';
  message: string;
  onRetry?: () => void;
}

export function StateMessage({ kind, message, onRetry }: StateMessageProps) {
  return (
    <div className="grid justify-items-center gap-4 py-8 text-center">
      {kind === 'error' && <CircleAlert aria-hidden="true" className="text-error" />}
      <p className="text-ink-soft">{message}</p>
      {onRetry && <Button variant="secondary" onClick={onRetry}>Intentar de nuevo</Button>}
    </div>
  );
}
