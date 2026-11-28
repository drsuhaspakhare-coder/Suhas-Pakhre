import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, ZoomIn } from 'lucide-react';
import type { GalleryPhoto } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import SafeImage from './SafeImage';
import ScrollReveal, { ACADEMIC_EASE, SectionReveal, VIEWPORT_CONFIG } from './ScrollReveal';

const CATEGORIES: Array<'All' | GalleryPhoto['category']> = [
  'All',
  'Campus & Leadership',
  'Academic Events',
  'Felicitations & Outreach',
  'Awards & Certificates',
  'Media & Press',
];

const INITIAL_VISIBLE_COUNT = 8;

interface GallerySectionProps {
  onOpenPhoto: (index: number) => void;
}

export default function GallerySection({ onOpenPhoto }: GallerySectionProps) {
  const { allGalleryPhotos } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryPhoto['category']>('All');
  const [showAll, setShowAll] = useState(false);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: allGalleryPhotos.length };
    for (const p of allGalleryPhotos) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, [allGalleryPhotos]);

  const filteredPhotos = useMemo(
    () =>
      selectedCategory === 'All'
        ? allGalleryPhotos
        : allGalleryPhotos.filter((p) => p.category === selectedCategory),
    [allGalleryPhotos, selectedCategory]
  );

  const visiblePhotos = showAll ? filteredPhotos : filteredPhotos.slice(0, INITIAL_VISIBLE_COUNT);
  const hiddenCount = Math.max(0, filteredPhotos.length - INITIAL_VISIBLE_COUNT);

  return (
    <SectionReveal id="gallery" className="py-12 sm:py-14 lg:py-16 border-t border-gold-500/12">
      <div className="portfolio-container">
        <ScrollReveal className="mb-8">
          <div className="space-y-1.5">
            <span className="block text-xs font-medium uppercase tracking-[0.18em] text-gold-500 tabular-nums">
              11 · Visual Archive · {allGalleryPhotos.length} Photographs
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight text-balance">
              Photo <span className="gold-text-gradient">Gallery</span>
            </h2>
            <p className="text-sm text-ink-100 max-w-3xl">
              Academic programmes, campus cohorts, guest felicitations, press features and award
              ceremonies
            </p>
          </div>
        </ScrollReveal>

        <div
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
                onClick={() => {
                  setSelectedCategory(cat);
                  setShowAll(false);
                }}
                className={`relative min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 ${
                  active
                    ? 'text-navy-950 font-semibold'
                    : 'bg-navy-800/60 text-ink-100 border border-gold-500/18 hover:border-gold-500/45 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="galleryCategoryHighlight"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-gold-500"
                  />
                )}
                <span className="relative z-10">
                  {cat} ({count})
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {visiblePhotos.map((photo, idx) => {
            const globalIndex = allGalleryPhotos.findIndex((p) => p.id === photo.id);
            const isCertificate = photo.category === 'Awards & Certificates';
            const isPress = photo.category === 'Media & Press';
            const fitMode =
              photo.fitMode ?? (isCertificate || isPress ? 'contain' : 'cover-upper');

            const imageClasses =
              fitMode === 'contain'
                ? `w-full h-full object-contain ${
                    isCertificate || isPress ? 'p-2' : 'p-1.5'
                  } bg-navy-950 group-hover:scale-105 transition-transform duration-300`
                : fitMode === 'cover-top'
                  ? 'w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300'
                  : 'w-full h-full object-cover object-[50%_18%] group-hover:scale-105 transition-transform duration-300';

            return (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.36,
                  delay: Math.min((idx % 4) * 0.05, 0.2),
                  ease: ACADEMIC_EASE,
                }}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-gold-500/20 hover:border-gold-500/55 bg-navy-950 transition-all duration-250 hover:-translate-y-0.5 hover:shadow-xl m-0"
              >
                <SafeImage
                  src={photo.src}
                  slotKey={photo.slotKey}
                  alt={`${photo.title} — ${photo.category}`}
                  width={photo.width ?? 1200}
                  height={photo.height ?? 900}
                  loading="lazy"
                  variant={isCertificate ? 'award' : 'gallery'}
                  onInspect={() => onOpenPhoto(globalIndex)}
                  inspectLabel={`Open full view: ${photo.title}`}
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

        {hiddenCount > 0 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-gold-500/40 bg-navy-800/80 text-gold-300 text-sm font-semibold hover:bg-gold-500 hover:text-navy-950 transition-colors cursor-pointer tabular-nums"
            >
              {showAll ? (
                <>
                  <span>Show Fewer Images</span>
                  <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>See More Images ({hiddenCount} more)</span>
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </SectionReveal>
  );
}
