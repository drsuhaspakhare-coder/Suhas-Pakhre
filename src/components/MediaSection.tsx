import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp, X, ZoomIn } from 'lucide-react';
import { NEWS_COVERAGE, type NewsCoverageItem } from '../data/portfolioData';
import { useModalFocusTrap } from '../utils/useModalFocusTrap';
import SafeImage from './SafeImage';
import ScrollReveal, { ACADEMIC_EASE, SectionReveal, VIEWPORT_CONFIG } from './ScrollReveal';

const NEWS_FILTERS: Array<'All' | NewsCoverageItem['type']> = [
  'All',
  'Authored Article',
  'Media Coverage',
  'Campus Update',
];

const INITIAL_VISIBLE_COUNT = 4;

export default function MediaSection() {
  const [newsFilter, setNewsFilter] = useState<'All' | NewsCoverageItem['type']>('All');
  const [showAll, setShowAll] = useState(false);
  const [activeClipping, setActiveClipping] = useState<NewsCoverageItem | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const closeClipping = useCallback(() => setActiveClipping(null), []);
  useModalFocusTrap(Boolean(activeClipping), modalRef, closeClipping);

  const filteredNews =
    newsFilter === 'All'
      ? NEWS_COVERAGE
      : NEWS_COVERAGE.filter((item) => item.type === newsFilter);
  const visibleNews = showAll ? filteredNews : filteredNews.slice(0, INITIAL_VISIBLE_COUNT);
  const hiddenCount = Math.max(0, filteredNews.length - INITIAL_VISIBLE_COUNT);

  return (
    <SectionReveal id="media" className="py-12 sm:py-14 lg:py-16 border-t border-gold-500/12">
      <div className="portfolio-container space-y-8">
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-1.5">
            <span className="block text-xs font-medium uppercase tracking-[0.18em] text-gold-500">
              12 · Press &amp; Articles
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight text-balance">
              Media Coverage and{' '}
              <span className="gold-text-gradient">Contributed Articles</span>
            </h2>
            <p className="text-sm text-ink-100 max-w-3xl">
              Published newspaper features, institutional milestones, and management articles
              authored or edited by Dr. Suhas Babasaheb Pakhare
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2 shrink-0"
            role="group"
            aria-label="Filter media coverage"
          >
            {NEWS_FILTERS.map((filter) => {
              const active = newsFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setNewsFilter(filter);
                    setShowAll(false);
                  }}
                  className={`relative min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 ${
                    active
                      ? 'text-navy-950 font-semibold'
                      : 'bg-navy-900/70 text-ink-100 border border-gold-500/20 hover:border-gold-500/45 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="mediaCategoryHighlight"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-gold-500"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleNews.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: 0.4,
                delay: Math.min((idx % 4) * 0.05, 0.2),
                ease: ACADEMIC_EASE,
              }}
              className="group/card glass-navy rounded-xl overflow-hidden flex flex-col h-full hover:-translate-y-1"
            >
              <div className="relative group aspect-[4/3] bg-navy-950 overflow-hidden border-b border-gold-500/15">
                <SafeImage
                  src={item.src}
                  slotKey={item.slotKey}
                  alt={item.title}
                  width={item.width ?? 995}
                  height={item.height ?? 1345}
                  loading="lazy"
                  onInspect={() => setActiveClipping(item)}
                  inspectLabel={`Read press clipping: ${item.title}`}
                  fallbackLabel={item.title}
                  fallbackSublabel={item.publication}
                  className="w-full h-full object-contain p-2 bg-navy-950 group-hover:scale-105 transition-transform duration-300"
                />
                <span className="pointer-events-none hidden sm:block absolute bottom-2.5 right-2.5 p-1.5 rounded-lg bg-navy-950/85 border border-gold-500/35 text-gold-300 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-3.5 h-3.5" />
                </span>
              </div>

              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between min-w-0">
                <div className="space-y-1.5">
                  <div className="text-xs font-medium text-gold-300 tabular-nums">
                    <span>{item.publication}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="text-ink-100">{item.date}</span>
                  </div>
                  <h3 className="font-serif text-base font-semibold text-white leading-snug line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-100 leading-relaxed line-clamp-3">
                    {item.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveClipping(item)}
                  className="self-start inline-flex items-center gap-1 min-h-[36px] text-xs font-semibold text-gold-300 hover:text-white pt-1 cursor-pointer transition-colors"
                >
                  <span>Read Full Clipping</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover/card:translate-x-1"
                  >
                    →
                  </span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {hiddenCount > 0 && (
          <div className="pt-2 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-gold-500/40 bg-navy-800/80 text-gold-300 text-sm font-semibold hover:bg-gold-500 hover:text-navy-950 transition-colors cursor-pointer tabular-nums"
            >
              {showAll ? (
                <>
                  <span>Show Fewer Articles</span>
                  <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>See More Press &amp; Articles ({hiddenCount} more)</span>
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {activeClipping && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeClipping.title}
            onClick={closeClipping}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
          >
            <motion.div
              ref={modalRef}
              tabIndex={-1}
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22, ease: ACADEMIC_EASE }}
              className="relative max-w-3xl w-full max-h-[90vh] rounded-xl bg-navy-900 border border-gold-500/35 overflow-hidden flex flex-col shadow-2xl focus:outline-none"
            >
              <div className="px-4 sm:px-5 py-3.5 bg-navy-950 border-b border-gold-500/20 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-gold-300 font-medium tabular-nums truncate">
                    {activeClipping.type} <span aria-hidden="true">·</span>{' '}
                    {activeClipping.publication} <span aria-hidden="true">·</span>{' '}
                    {activeClipping.date}
                  </p>
                  <h4 className="font-serif text-base sm:text-lg font-semibold text-white truncate">
                    {activeClipping.title}
                  </h4>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={closeClipping}
                    aria-label="Close press clipping"
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center p-2 rounded-lg border border-gold-500/35 text-gold-300 hover:bg-gold-500 hover:text-navy-950 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-5 bg-navy-950 flex flex-col items-center gap-3">
                <SafeImage
                  src={activeClipping.src}
                  slotKey={activeClipping.slotKey}
                  alt={activeClipping.title}
                  width={activeClipping.width ?? 995}
                  height={activeClipping.height ?? 1345}
                  fallbackLabel={activeClipping.title}
                  wrapperClassName="flex items-center justify-center"
                  className="max-h-[68vh] max-w-full w-auto h-auto mx-auto object-contain rounded-lg border border-gold-500/20"
                />
                <p className="text-xs sm:text-sm text-ink-100 text-center max-w-2xl leading-relaxed">
                  {activeClipping.summary}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionReveal>
  );
}
