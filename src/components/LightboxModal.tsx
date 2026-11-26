import { useCallback, useEffect, useRef, type Dispatch, type SetStateAction } from 'react';
import { ArrowLeft, ArrowRight, Sliders, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useModalFocusTrap } from '../utils/useModalFocusTrap';
import SafeImage from './SafeImage';

interface LightboxModalProps {
  lightboxIndex: number | null;
  setLightboxIndex: Dispatch<SetStateAction<number | null>>;
}

export default function LightboxModal({
  lightboxIndex,
  setLightboxIndex,
}: LightboxModalProps) {
  const { allGalleryPhotos, openImageEditor } = usePortfolio();
  const dialogRef = useRef<HTMLDivElement>(null);

  const closeModal = useCallback(() => setLightboxIndex(null), [setLightboxIndex]);
  useModalFocusTrap(lightboxIndex !== null, dialogRef, closeModal);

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

  const activePhoto = lightboxIndex !== null ? allGalleryPhotos[lightboxIndex] : null;
  if (!activePhoto || lightboxIndex === null) return null;

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={activePhoto.title}
      onClick={closeModal}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 focus:outline-none"
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          closeModal();
        }}
        aria-label="Close gallery viewer"
        className="min-h-[44px] min-w-[44px] flex items-center justify-center absolute top-4 right-4 sm:top-5 sm:right-5 p-2.5 rounded-lg bg-navy-900 border border-gold-500/35 text-gold-300 hover:bg-gold-500 hover:text-navy-950 transition-colors cursor-pointer z-10"
      >
        <X className="w-5 h-5" />
      </button>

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
            allowUpload
            uploadMeta={{ title: activePhoto.title, category: activePhoto.category }}
            fallbackLabel={activePhoto.title}
            fallbackSublabel={activePhoto.category}
            className="max-h-[69vh] w-auto object-contain"
          />
        </div>
        <div className="mt-4 text-center space-y-2 max-w-2xl">
          <span className="text-xs tracking-wide text-gold-300 tabular-nums block">
            {activePhoto.category} <span aria-hidden="true">·</span> {lightboxIndex + 1} /{' '}
            {allGalleryPhotos.length}
          </span>
          <h3 className="font-serif text-base sm:text-lg text-white">{activePhoto.title}</h3>
          <button
            type="button"
            onClick={() => {
              const slot = activePhoto.slotKey;
              closeModal();
              openImageEditor(slot);
            }}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gold-500 text-navy-950 text-xs font-semibold hover:bg-gold-300 transition-colors cursor-pointer"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Edit in Image Editor</span>
          </button>
        </div>
      </div>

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
    </div>
  );
}
