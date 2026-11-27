import { useEffect, useState } from 'react';
import { Award, BookOpen } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface SafeImageProps {
  src?: string | null;
  slotKey?: string | null;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  wrapperClassName?: string;
  fallbackLabel?: string;
  fallbackSublabel?: string;
  variant?: 'portrait' | 'award' | 'gallery';
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  onInspect?: () => void;
  inspectLabel?: string;
}

export default function SafeImage({
  src,
  slotKey,
  alt,
  width = 800,
  height = 600,
  className = '',
  wrapperClassName = '',
  fallbackLabel,
  fallbackSublabel,
  variant = 'gallery',
  loading = 'lazy',
  fetchPriority = 'auto',
  onInspect,
  inspectLabel,
}: SafeImageProps) {
  const { getResolvedSrc } = usePortfolio();
  const resolvedSrc = getResolvedSrc(slotKey, src);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [resolvedSrc]);

  if (!resolvedSrc || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-navy-850 via-navy-900 to-navy-950 text-center p-5 select-none ${className}`}
      >
        <div className="w-12 h-12 rounded-full border border-gold-500/35 bg-navy-800/70 flex items-center justify-center text-gold-300 mb-3">
          {variant === 'portrait' ? (
            <span className="font-serif text-base font-semibold tracking-wider">SP</span>
          ) : variant === 'award' ? (
            <Award className="w-5 h-5" />
          ) : (
            <BookOpen className="w-5 h-5" />
          )}
        </div>

        <p className="font-serif text-sm font-semibold text-gold-300 leading-snug max-w-[240px]">
          {fallbackLabel || alt}
        </p>

        {fallbackSublabel && (
          <p className="text-xs text-ink-100 mt-1 max-w-[220px] leading-relaxed">
            {fallbackSublabel}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden ${wrapperClassName}`}>
      {onInspect ? (
        <button
          type="button"
          onClick={onInspect}
          aria-label={inspectLabel || `Inspect ${alt}`}
          className="block w-full h-full overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
        >
          <img
            src={resolvedSrc}
            alt={alt}
            width={width}
            height={height}
            loading={loading}
            decoding="async"
            fetchPriority={fetchPriority}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={className}
          />
        </button>
      ) : (
        <img
          src={resolvedSrc}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding="async"
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={className}
        />
      )}
    </div>
  );
}
