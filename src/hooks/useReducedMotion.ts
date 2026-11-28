import { useEffect, useState } from 'react';

const storageKey = 'reduceMotion';

function initialPreference() {
  const saved = window.localStorage.getItem(storageKey);
  if (saved === 'true') return true;
  if (saved === 'false') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(initialPreference);

  useEffect(() => {
    document.documentElement.dataset.reduceMotion = String(reducedMotion);
    window.localStorage.setItem(storageKey, String(reducedMotion));
  }, [reducedMotion]);

  return { reducedMotion, setReducedMotion };
}
