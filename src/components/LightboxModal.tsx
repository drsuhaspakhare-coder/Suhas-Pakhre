import { useCallback, useEffect, useRef, type Dispatch, type SetStateAction } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useModalFocusTrap } from '../utils/useModalFocusTrap';
import SafeImage from './SafeImage';

export interface StandaloneLightboxPhoto {
  src: string;
  slotKey?: string;
  title: string;
  category: string;
}

interface LightboxModalProps {
  lightboxIndex: number | null;
  standalonePhoto?: StandaloneLightboxPhoto | null;
  onClose: () => void;
  setLightboxIndex: Dispatch<SetStateAction<number | null>>;
}

export default function LightboxModal({
  lightboxIndex,
  standalonePhoto = null,
  onClose,
  setLightboxIndex,
}: LightboxModalProps) {
  const { allGalleryPhotos } = usePortfolio();
  const dialogRef = useRef<HTMLDivElement>(null);

  const isOpen = lightboxIndex !== null || standalonePhoto !== null;
  useModalFocusTrap(isOpen, dialogRef, onClose);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleArrow = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? 0 : (prev + 1) % allGalleryPhotos.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? 0 : (prev - 1 + allGalleryPhotos.length) % allGalleryPhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleArrow);
    return () => window.removeEventListener('keydown', handleArrow);
  }, [lightboxIndex, setLightboxIndex, allGalleryPhotos.length]);

  const galleryPhoto = lightboxIndex !== null ? allGalleryPhotos[lightboxIndex] : null;
  const activePhoto = galleryPhoto ?? standalonePhoto;
  if (!activePhoto) return null;

  const canNavigate = galleryPhoto !== null && lightboxIndex !== null;

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={activePhoto.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 focus:outline-none"
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close gallery viewer"
        className="min-h-[44px] min-w-[44px] flex items-center justify-center absolute top-4 right-4 sm:top-5 sm:right-5 p-2.5 rounded-lg bg-navy-900 border border-gold-500/35 text-gold-300 hover:bg-gold-500 hover:text-navy-950 transition-colors cursor-pointer z-10"
      >
        <X className="w-5 h-5" />
      </button>

      {canNavigate && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxIndex(
              (lightboxIndex - 1 + allGalleryPhotos.length) % allGalleryPhotos.length
            );
          }}
          aria-label="Previous photo"
          className="min-h-[44px] min-w-[44px] flex items-center justify-center absolute left-2.5 sm:left-6 p-2.5 sm:p-3 rounded-lg bg-navy-900/90 border border-gold-500/35 text-gold-300 hover:bg-gold-500 hover:text-navy-950 transition-colors cursor-pointer z-10"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
      )}

      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-4xl w-full flex flex-col items-center px-8 sm:px-14"
      >
        <div className="w-full max-h-[70vh] min-h-[220px] sm:min-h-[280px] rounded-xl overflow-hidden border border-gold-500/30 bg-navy-950 flex items-center justify-center">
          <SafeImage
            src={activePhoto.src}
            slotKey={activePhoto.slotKey}
            alt={activePhoto.title}
            width={1200}
            height={900}
            loading="eager"
            fallbackLabel={activePhoto.title}
            fallbackSublabel={activePhoto.category}
            className="max-h-[69vh] w-auto object-contain"
          />
        </div>
        <div className="mt-4 text-center space-y-2 max-w-2xl">
          <span className="text-xs tracking-wide text-gold-300 tabular-nums block">
            {activePhoto.category}
            {canNavigate && (
              <>
                {' '}
                <span aria-hidden="true">·</span> {lightboxIndex + 1} /{' '}
                {allGalleryPhotos.length}
              </>
            )}
          </span>
          <h3 className="font-serif text-base sm:text-lg text-white">{activePhoto.title}</h3>
        </div>
      </div>

      {canNavigate && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxIndex((lightboxIndex + 1) % allGalleryPhotos.length);
          }}
          aria-label="Next photo"
          className="min-h-[44px] min-w-[44px] flex items-center justify-center absolute right-2.5 sm:right-6 p-2.5 sm:p-3 rounded-lg bg-navy-900/90 border border-gold-500/35 text-gold-300 hover:bg-gold-500 hover:text-navy-950 transition-colors cursor-pointer z-10"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
