import {useState} from 'react';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'lazy' | 'eager';
  priority?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  wrapperClassName = '',
  loading = 'lazy',
  priority = false,
  width,
  height,
  sizes,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-brand-dark-navy text-brand-light-grey p-6 border border-brand-steel/20 ${wrapperClassName}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className="w-8 h-8 mb-2 text-brand-teal opacity-75"
          aria-hidden="true"
        >
          <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1.25" />
          <line x1="15" y1="22" x2="33" y2="22" stroke="currentColor" strokeWidth="1.5" />
          <line x1="15" y1="27" x2="27" y2="27" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="text-xs tracking-wide text-center text-brand-light-grey/85">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${wrapperClassName}`}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={priority ? 'eager' : loading}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : undefined}
        referrerPolicy="no-referrer"
        onLoad={() => ScrollTrigger.refresh()}
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
