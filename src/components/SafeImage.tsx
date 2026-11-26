import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Award, BookOpen, Camera, RotateCcw, Sliders, Upload } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import type { GalleryPhoto } from '../data/portfolioData';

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
  allowUpload?: boolean;
  onInspect?: () => void;
  inspectLabel?: string;
  uploadMeta?: {
    title?: string;
    category?: GalleryPhoto['category'];
  };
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
  allowUpload = false,
  onInspect,
  inspectLabel,
  uploadMeta,
}: SafeImageProps) {
  const {
    photosMap,
    getResolvedSrc,
    uploadPhotoToSlot,
    removePhotoFromSlot,
    openImageEditor,
  } = usePortfolio();
  const resolvedSrc = getResolvedSrc(slotKey, src);
  const isCustomized = Boolean(slotKey && photosMap[slotKey]?.dataUrl);
  const [hasError, setHasError] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setHasError(false);
  }, [resolvedSrc]);

  useEffect(() => {
    if (!uploadError) return;
    const timer = window.setTimeout(() => setUploadError(null), 4000);
    return () => window.clearTimeout(timer);
  }, [uploadError]);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !slotKey) return;
    setUploadError(null);
    try {
      await uploadPhotoToSlot(slotKey, file, uploadMeta);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Unable to upload image.');
    }
    e.target.value = '';
  };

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

        {uploadError && (
          <p role="alert" className="mt-2 text-[11px] text-red-300 max-w-[240px]">
            {uploadError}
          </p>
        )}

        {allowUpload && slotKey && (
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="hidden"
              aria-label={`Upload photograph for ${alt}`}
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gold-500/45 bg-navy-900 text-xs font-semibold text-gold-300 hover:bg-gold-500 hover:text-navy-950 transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload</span>
            </button>
            <button
              type="button"
              onClick={() => openImageEditor(slotKey)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gold-500/30 bg-navy-800 text-xs font-medium text-ink-100 hover:border-gold-300 hover:text-white transition-colors cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Edit</span>
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden group/img ${wrapperClassName}`}>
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

      {uploadError && (
        <div
          role="alert"
          className="absolute inset-x-2 bottom-2 z-30 rounded-md bg-red-950/95 border border-red-400/50 px-2.5 py-1.5 text-[11px] text-red-100 shadow-lg"
        >
          {uploadError}
        </div>
      )}

      {allowUpload && slotKey && (
        <>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="hidden"
            aria-label={`Change image for ${alt}`}
          />
          <div className="hidden sm:flex absolute top-2.5 right-2.5 z-20 items-center gap-1.5 opacity-0 group-hover/img:opacity-100 focus-within:opacity-100 transition-opacity">
            <button
              type="button"
              onClick={() => openImageEditor(slotKey)}
              title={`Edit ${alt} in Image Editor`}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-navy-950/90 border border-gold-500/45 text-[11px] font-semibold text-gold-300 hover:bg-gold-500 hover:text-navy-950 shadow-md transition-colors cursor-pointer"
            >
              <Sliders className="w-3 h-3" />
              <span>Edit</span>
            </button>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              title={`Change ${alt}`}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-navy-950/90 border border-gold-500/45 text-[11px] font-semibold text-gold-300 hover:bg-gold-500 hover:text-navy-950 shadow-md transition-colors cursor-pointer"
            >
              <Camera className="w-3 h-3" />
              <span>Change</span>
            </button>
            {isCustomized && (
              <button
                type="button"
                onClick={() => void removePhotoFromSlot(slotKey)}
                title="Reset to default image"
                aria-label="Reset to default image"
                className="p-1.5 rounded-md bg-navy-950/90 border border-gold-500/40 text-ink-100 hover:bg-red-600 hover:text-white shadow-md transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
