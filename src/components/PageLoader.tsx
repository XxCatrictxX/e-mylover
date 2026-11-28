import { useEffect, useState } from 'react';

export function PageLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => setVisible(true), 200);
    return () => window.clearTimeout(timeout);
  }, []);

  if (!visible) return null;

  return (
    <div className="grid min-h-dvh place-items-center bg-surface px-gutter" role="status">
      <div className="grid justify-items-center gap-4">
        <img alt="" className="w-24 animate-heart-pulse" src="/heart.svg" />
        <p className="text-sm text-ink-soft">Cargando…</p>
      </div>
    </div>
  );
}
