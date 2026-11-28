import { useState } from 'react';
import { publicUrl } from '../lib/storage';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface CloudImageProps {
  path: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

export function CloudImage({ path, alt, width, height, priority = false, sizes = '100vw', className = '' }: CloudImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const { reducedMotion } = useReducedMotion();
  const source = publicUrl(`${path}-960.webp`);
  const srcSet = [480, 960, 1600].map((size) => `${publicUrl(`${path}-${size}.webp`)} ${size}w`).join(', ');
  const ratio = width && height ? `${width} / ${height}` : undefined;

  if (failed) {
    return <div className={`grid place-items-center rounded-field bg-sky-soft p-5 text-center text-sm text-ink-soft ${className}`} style={{ aspectRatio: ratio }}>No pudimos cargar la imagen</div>;
  }

  return (
    <div className={`relative overflow-hidden rounded-field bg-sky-soft ${className}`} style={{ aspectRatio: ratio }}>
      {!loaded && <div aria-hidden="true" className="absolute inset-0 bg-sky-soft" />}
      <img
        alt={alt}
        className={`h-full w-full object-cover ${loaded && !reducedMotion ? 'animate-fade-in' : ''}`}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setFailed(true)}
        onLoad={() => setLoaded(true)}
        sizes={sizes}
        src={source}
        srcSet={srcSet}
        width={width}
      />
    </div>
  );
}
