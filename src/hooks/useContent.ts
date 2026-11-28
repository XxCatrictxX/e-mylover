import { useEffect, useState } from 'react';
import { fetchContent } from '../lib/storage';

interface ContentState<T> {
  content: T | null;
  loading: boolean;
  error: string | null;
}

export function useContent<T>(path: string) {
  const [state, setState] = useState<ContentState<T>>({ content: null, loading: true, error: null });

  useEffect(() => {
    let active = true;
    setState({ content: null, loading: true, error: null });

    void fetchContent<T>(path)
      .then((content) => {
        if (active) setState({ content, loading: false, error: null });
      })
      .catch((error: unknown) => {
        if (!active) return;
        const message = error instanceof Error ? error.message : 'No pudimos cargar este contenido. Inténtalo de nuevo.';
        setState({ content: null, loading: false, error: message });
      });

    return () => {
      active = false;
    };
  }, [path]);

  return state;
}
