import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ZoomIn } from 'lucide-react';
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

interface GallerySectionProps {
  onOpenPhoto: (index: number) => void;
}

export default function GallerySection({ onOpenPhoto }: GallerySectionProps) {
  const { allGalleryPhotos } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryPhoto['category']>('All');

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

  return (
    <SectionReveal id="gallery" className="py-14 sm:py-16 lg:py-20 border-t border-gold-500/12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-8">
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

        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 items-stretch">
          {filteredPhotos.map((photo, idx) => {
            const globalIndex = allGalleryPhotos.findIndex((p) => p.id === photo.id);
            const isCertificate = photo.category === 'Awards & Certificates';
            const isPress = photo.category === 'Media & Press';
            const imageClasses = isCertificate
              ? 'w-full h-full object-contain p-2.5 bg-navy-950 group-hover:scale-105 transition-transform duration-300'
              : isPress
                ? 'w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300'
                : 'w-full h-full object-cover object-[50%_20%] group-hover:scale-105 transition-transform duration-300';

            return (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.42,
                  delay: (idx % 4) * 0.04,
                  ease: ACADEMIC_EASE,
                }}
                className="glass-navy rounded-xl overflow-hidden flex flex-col h-full m-0 border border-gold-500/20 hover:border-gold-500/50 transition-colors"
              >
                <div className="relative group aspect-[4/3] w-full bg-navy-950 overflow-hidden border-b border-gold-500/15 shrink-0">
                  <SafeImage
                    src={photo.src}
                    slotKey={photo.slotKey}
                    alt={`${photo.title} — ${photo.category}`}
                    width={1200}
                    height={900}
                    loading="lazy"
                    variant={isCertificate ? 'award' : 'gallery'}
                    onInspect={() => onOpenPhoto(globalIndex)}
                    inspectLabel={`Open full view: ${photo.title}`}
                    fallbackLabel={photo.title}
                    fallbackSublabel={photo.category}
                    className={imageClasses}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none hidden sm:block absolute bottom-2.5 right-2.5 p-1.5 rounded-lg bg-navy-950/85 border border-gold-500/35 text-gold-300 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </span>
                </div>

                <figcaption className="p-4 flex-1 flex flex-col justify-between gap-2.5 min-w-0">
                  <div className="space-y-1">
                    <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-gold-300 block truncate">
                      {photo.category}
                    </span>
                    <h3 className="font-serif text-sm sm:text-[15px] font-semibold text-white leading-snug line-clamp-2">
                      {photo.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenPhoto(globalIndex)}
                    className="self-start min-h-[36px] text-xs font-semibold text-gold-300 hover:text-white transition-colors cursor-pointer"
                  >
                    View Photograph →
                  </button>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </SectionReveal>
  );
}
