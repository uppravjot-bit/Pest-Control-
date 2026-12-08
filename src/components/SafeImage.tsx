import { useState } from 'react';
import { BRAND_LOGO } from '../data/siteContent';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Bareilly Pest Control',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#A10000] text-white p-6 text-center ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white p-1.5">
          <img
            src={BRAND_LOGO}
            alt="Bareilly Pest Control Logo"
            className="h-full w-full object-contain"
          />
        </div>
        <span className="font-serif-display text-xl tracking-tight">{fallbackTitle}</span>
        <span className="text-xs text-white/80 mt-1">Bareilly, Uttar Pradesh</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
