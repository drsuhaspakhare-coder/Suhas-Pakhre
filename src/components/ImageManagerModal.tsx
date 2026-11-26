import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Camera, Image as ImageIcon, RotateCcw, Sliders, Upload, X } from 'lucide-react';
import { AWARDS, type GalleryPhoto } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import { useModalFocusTrap } from '../utils/useModalFocusTrap';

type ManagerTab = 'portraits' | 'awards' | 'gallery';

interface SlotRowProps {
  slotKey: string;
  label: string;
  sublabel: string;
  defaultSrc?: string | null;
  category?: GalleryPhoto['category'];
}

function ImageSlotRow({ slotKey, label, sublabel, defaultSrc, category }: SlotRowProps) {
  const { photosMap, getResolvedSrc, uploadPhotoToSlot, removePhotoFromSlot, openImageEditor } =
    usePortfolio();
  const inputRef = useRef<HTMLInputElement>(null);
  const [imgError, setImgError] = useState(false);
  const [rowError, setRowError] = useState<string | null>(null);

  const resolvedSrc = getResolvedSrc(slotKey, defaultSrc);
  const isCustomized = Boolean(photosMap[slotKey]?.dataUrl);

  useEffect(() => {
    setImgError(false);
  }, [resolvedSrc]);

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setRowError(null);
    try {
      await uploadPhotoToSlot(slotKey, file, { title: label, category });
    } catch (err) {
      setRowError(err instanceof Error ? err.message : 'Unable to upload image.');
    }
    e.target.value = '';
  };

  return (
    <div className="p-3.5 rounded-xl bg-navy-900/80 border border-gold-500/25 hover:border-gold-500/50 transition space-y-2">
      <div className="flex flex-col min-[480px]:flex-row min-[480px]:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-16 h-12 rounded-lg overflow-hidden border border-gold-500/40 bg-navy-850 shrink-0 flex items-center justify-center">
            {resolvedSrc && !imgError ? (
              <img
                src={resolvedSrc}
                alt={label}
                width={64}
                height={48}
                loading="lazy"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
            <ImageIcon className="w-5 h-5 text-gold-500/60" />
          )}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-white truncate">{label}</p>
          <p className="text-xs text-ink-100/65 truncate">{sublabel}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => openImageEditor(slotKey)}
          className="min-h-[38px] inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-gold-500/45 text-xs font-semibold text-gold-300 hover:bg-navy-800 transition cursor-pointer whitespace-nowrap"
        >
          <Sliders className="w-3 h-3" />
          <span>Edit</span>
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFile}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold-500 text-navy-900 text-xs font-bold hover:brightness-105 transition cursor-pointer whitespace-nowrap"
        >
          <Camera className="w-3.5 h-3.5" />
          <span>{resolvedSrc && !imgError ? 'Change' : 'Upload'}</span>
        </button>

          {isCustomized && (
            <button
              type="button"
              onClick={() => void removePhotoFromSlot(slotKey)}
              title="Reset image"
              aria-label={`Reset ${label}`}
              className="min-h-[38px] min-w-[38px] flex items-center justify-center p-1.5 rounded-lg border border-gold-500/40 text-ink-100 hover:bg-red-500/80 hover:text-white transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {rowError && (
        <p role="alert" className="text-xs text-red-300 bg-red-950/70 border border-red-400/40 rounded-lg px-3 py-1.5">
          {rowError}
        </p>
      )}
    </div>
  );
}

export default function ImageManagerModal() {
  const {
    isImageManagerOpen,
    setImageManagerOpen,
    allGalleryPhotos,
    uploadPhotoToSlot,
  } = usePortfolio();
  const [tab, setTab] = useState<ManagerTab>('portraits');
  const [batchError, setBatchError] = useState<string | null>(null);
  const batchInputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(isImageManagerOpen, modalRef, () => setImageManagerOpen(false));

  if (!isImageManagerOpen) return null;

  const handleBatchAdd = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setBatchError(null);
    const errors: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');
      const emptyOrTargetSlot =
        allGalleryPhotos[i + 3]?.slotKey || `extra-${Date.now()}-${i}`;
      try {
        await uploadPhotoToSlot(emptyOrTargetSlot, file, {
          title: cleanName || `Gallery Photograph ${i + 1}`,
          category: 'Academic Events',
        });
      } catch (err) {
        errors.push(`${file.name}: ${err instanceof Error ? err.message : 'Upload failed.'}`);
      }
    }
    if (errors.length > 0) {
      setBatchError(errors[0]);
    }
    e.target.value = '';
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Manage & Change Website Images"
      onClick={() => setImageManagerOpen(false)}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[88vh] rounded-xl bg-navy-850 border border-gold-500/45 shadow-2xl flex flex-col overflow-hidden focus:outline-none"
      >
        <div className="px-4 sm:px-6 py-4 border-b border-gold-500/25 flex items-center justify-between gap-4 bg-navy-900">
          <div className="min-w-0">
            <h2 className="font-serif text-lg sm:text-xl font-bold text-white">
              Manage &amp; <span className="gold-text-gradient">Change Website Images</span>
            </h2>
            <p className="text-xs text-ink-100/70 mt-0.5">
              Upload or replace any original photograph — saved locally in your browser
            </p>
          </div>
          <button
            type="button"
            onClick={() => setImageManagerOpen(false)}
            aria-label="Close Image Manager"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center p-2 rounded-lg border border-gold-500/40 text-gold-300 hover:bg-gold-500 hover:text-navy-900 transition cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-4 sm:px-6 pt-4 pb-3 flex flex-wrap items-center justify-between gap-3 border-b border-gold-500/15">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'portraits', label: 'Profile Portraits' },
              { id: 'awards', label: 'Awards & Leadership' },
              { id: 'gallery', label: `Gallery (${allGalleryPhotos.length})` },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id as ManagerTab)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                  tab === t.id
                    ? 'bg-gold-500 text-navy-900'
                    : 'bg-navy-900 text-ink-100/80 border border-gold-500/25 hover:border-gold-300'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === 'gallery' && (
            <div>
              <input
                ref={batchInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                onChange={handleBatchAdd}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => batchInputRef.current?.click()}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-gold-500/60 text-xs font-semibold text-gold-300 hover:bg-gold-500 hover:text-navy-900 transition cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Batch Upload Photos</span>
              </button>
            </div>
          )}
        </div>

        {/* Slot List */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-3 flex-1">
          {batchError && (
            <div
              role="alert"
              className="rounded-lg bg-red-950/75 border border-red-400/50 px-4 py-2.5 text-xs text-red-100"
            >
              {batchError}
            </div>
          )}
          {tab === 'portraits' && (
            <>
              <ImageSlotRow
                slotKey="director-hero"
                label="Hero Director Portrait"
                sublabel="Main photograph of Dr. Suhas Babasaheb Pakhare in the hero banner"
                defaultSrc="/images/director-hero.webp"
                category="Campus & Leadership"
              />
              <ImageSlotRow
                slotKey="about-p2"
                label="About Section Portrait"
                sublabel="Displayed in the About Dr. Pakhare section"
                defaultSrc="/images/about-p2.webp"
                category="Campus & Leadership"
              />
            </>
          )}

          {tab === 'awards' && (
            <>
              <ImageSlotRow
                slotKey="gallery-04"
                label="Leadership & Boardroom Photograph"
                sublabel="Displayed alongside Academic Leadership roles"
                defaultSrc="/images/gallery-04.webp"
                category="Campus & Leadership"
              />
              {AWARDS.filter((a) => a.imageSlot).map((award) => (
                <ImageSlotRow
                  key={award.id}
                  slotKey={award.imageSlot!}
                  label={award.title}
                  sublabel={`${award.year} · ${award.issuer}`}
                  defaultSrc={award.imageSrc}
                  category="Awards & Certificates"
                />
              ))}
            </>
          )}

          {tab === 'gallery' &&
            allGalleryPhotos.map((photo, index) => (
              <ImageSlotRow
                key={photo.id}
                slotKey={photo.slotKey}
                label={`${index + 1}. ${photo.title}`}
                sublabel={photo.category}
                defaultSrc={photo.src}
                category={photo.category}
              />
            ))}
        </div>
      </div>
    </div>
  );
}
