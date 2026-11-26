import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import { motion } from 'framer-motion';
import { Sliders, Upload, ZoomIn } from 'lucide-react';
import type { GalleryPhoto } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import SafeImage from './SafeImage';
import ScrollReveal, { ACADEMIC_EASE, VIEWPORT_CONFIG } from './ScrollReveal';

const CATEGORIES: Array<'All' | GalleryPhoto['category']> = [
  'All',
  'Campus & Leadership',
  'Academic Events',
  'Felicitations & Outreach',
  'Awards & Certificates',
  'Media & Press',
];

interface GallerySectionProps {
  onOpenPhoto: (index: number) => void;
}

export default function GallerySection({ onOpenPhoto }: GallerySectionProps) {
  const { allGalleryPhotos, uploadPhotoToSlot, setImageManagerOpen, openImageEditor } =
    usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryPhoto['category']>('All');
  const [uploadError, setUploadError] = useState<string | null>(null);
  const batchInputRef = useRef<HTMLInputElement>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: allGalleryPhotos.length };
    for (const p of allGalleryPhotos) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, [allGalleryPhotos]);

  const filteredPhotos =
    selectedCategory === 'All'
      ? allGalleryPhotos
      : allGalleryPhotos.filter((p) => p.category === selectedCategory);

  const handleBatchUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploadError(null);
    const errors: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const targetSlot = allGalleryPhotos[i]?.slotKey || `extra-${Date.now()}-${i}`;
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');
      try {
        await uploadPhotoToSlot(targetSlot, file, {
          title: cleanName || `Academic Photograph ${i + 1}`,
          category: selectedCategory === 'All' ? 'Academic Events' : selectedCategory,
        });
      } catch (err) {
        errors.push(`${file.name}: ${err instanceof Error ? err.message : 'Upload failed.'}`);
      }
    }
    if (errors.length > 0) {
      setUploadError(errors[0]);
    }
    e.target.value = '';
  };

  return (
    <section id="gallery" className="py-14 sm:py-16 lg:py-20 border-t border-gold-500/12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="space-y-1.5">
            <span className="block text-xs font-medium uppercase tracking-[0.18em] text-gold-500 tabular-nums">
              11 · Visual Archive · {allGalleryPhotos.length} Photographs
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight text-balance">
              Photo <span className="gold-text-gradient">Gallery</span>
            </h2>
            <p className="text-sm text-ink-100 max-w-2xl">
              Academic programmes, campus cohorts, guest felicitations, press features and award
              ceremonies
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openImageEditor('gallery-04')}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gold-500 text-navy-950 text-xs font-semibold hover:bg-gold-300 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Image Editor</span>
            </button>
            <button
              type="button"
              onClick={() => setImageManagerOpen(true)}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-gold-500/30 text-xs font-medium text-gold-300 hover:border-gold-500 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Manage Images</span>
            </button>
            <input
              ref={batchInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              onChange={handleBatchUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => batchInputRef.current?.click()}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-gold-500/30 text-xs font-medium text-gold-300 hover:border-gold-500 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload</span>
            </button>
          </div>
        </ScrollReveal>

        <ScrollReveal
          delay={0.05}
          className="flex flex-wrap gap-2 mb-8 sm:mb-10"
          role="group"
          aria-label="Filter gallery by category"
        >
          {CATEGORIES.map((cat) => {
            const count = categoryCounts[cat] ?? 0;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                  active
                    ? 'bg-gold-500 text-navy-950 font-semibold'
                    : 'bg-navy-800/60 text-ink-100 border border-gold-500/18 hover:border-gold-500/45 hover:text-white'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </ScrollReveal>

        {uploadError && (
          <div
            role="alert"
            className="mb-6 rounded-lg bg-red-950/75 border border-red-400/50 px-4 py-2.5 text-xs text-red-100"
          >
            {uploadError}
          </div>
        )}

        <div className="grid grid-cols-1 min-[375px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredPhotos.map((photo) => {
            const globalIndex = allGalleryPhotos.findIndex((p) => p.id === photo.id);
            const isCertificate = photo.category === 'Awards & Certificates';
            const isPress = photo.category === 'Media & Press';
            const imageClasses = isCertificate
              ? 'w-full h-full object-contain p-2 bg-navy-950 group-hover:scale-105 transition-transform duration-300'
              : isPress
                ? 'w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300'
                : 'w-full h-full object-cover object-[50%_20%] group-hover:scale-105 transition-transform duration-300';

            return (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.42, delay: (globalIndex % 4) * 0.04, ease: ACADEMIC_EASE }}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-gold-500/20 hover:border-gold-500/55 bg-navy-950 transition-colors m-0"
              >
                <SafeImage
                  src={photo.src}
                  slotKey={photo.slotKey}
                  alt={`${photo.title} — ${photo.category}`}
                  width={1200}
                  height={900}
                  loading="lazy"
                  variant={isCertificate ? 'award' : 'gallery'}
                  allowUpload
                  onInspect={() => onOpenPhoto(globalIndex)}
                  inspectLabel={`Open full view: ${photo.title}`}
                  uploadMeta={{ title: photo.title, category: photo.category }}
                  fallbackLabel={photo.title}
                  fallbackSublabel={photo.category}
                  className={imageClasses}
                />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 sm:inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/45 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end sm:justify-between p-3 sm:p-3.5">
                  <div className="hidden sm:block self-end p-1.5 rounded-lg bg-navy-950/80 border border-gold-500/40 text-gold-300">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-medium text-gold-300 block">
                      {photo.category}
                    </span>
                    <p className="text-xs font-medium text-white line-clamp-1 sm:line-clamp-2 mt-0.5">
                      {photo.title}
                    </p>
                  </div>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
