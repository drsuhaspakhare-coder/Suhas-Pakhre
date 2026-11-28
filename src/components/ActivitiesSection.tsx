import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ZoomIn } from 'lucide-react';
import {
  ACTIVITIES_HIGHLIGHTS,
  LATEST_ACTIVITIES,
  ORGANIZED_ACTIVITIES,
  type OrganizedActivityItem,
} from '../data/portfolioData';
import type { StandaloneLightboxPhoto } from './LightboxModal';
import SafeImage from './SafeImage';
import ScrollReveal, { ACADEMIC_EASE, SectionReveal, VIEWPORT_CONFIG } from './ScrollReveal';

const ACTIVITY_FILTERS: Array<'All' | OrganizedActivityItem['category']> = [
  'All',
  'Expert Talks & Lectures',
  'Conferences & Seminars',
  'Workshops & Outreach',
];

interface ActivitiesSectionProps {
  onOpenImage: (photo: StandaloneLightboxPhoto) => void;
}

export default function ActivitiesSection({ onOpenImage }: ActivitiesSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<
    'All' | OrganizedActivityItem['category']
  >('All');

  const filteredActivities =
    selectedFilter === 'All'
      ? ORGANIZED_ACTIVITIES
      : ORGANIZED_ACTIVITIES.filter((item) => item.category === selectedFilter);

  return (
    <SectionReveal id="activities" className="py-12 sm:py-14 lg:py-16 border-t border-gold-500/12">
      <div className="portfolio-container space-y-8 sm:space-y-10">
        <ScrollReveal className="text-center max-w-3xl mx-auto space-y-1.5">
          <span className="block text-xs font-medium uppercase tracking-[0.18em] text-gold-500">
            10 · Engagement &amp; Impact
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight text-balance">
            Activities &amp; <span className="gold-text-gradient">Expert Talks</span>
          </h2>
          <p className="text-sm text-ink-100">
            500+ expert talks, academic conferences, seminars, workshops, guest lectures, and
            community outreach initiatives
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACTIVITIES_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.48, delay: idx * 0.06, ease: ACADEMIC_EASE }}
              className="glass-navy rounded-xl overflow-hidden flex flex-col h-full hover:-translate-y-1"
            >
              <div className="group relative aspect-[4/3] bg-navy-950 overflow-hidden border-b border-gold-500/15">
                <SafeImage
                  src={item.imageSrc}
                  slotKey={item.imageSlot}
                  alt={item.title}
                  width={item.width ?? 1200}
                  height={item.height ?? 750}
                  onInspect={() =>
                    onOpenImage({
                      src: item.imageSrc,
                      slotKey: item.imageSlot,
                      title: item.title,
                      category: item.tag,
                    })
                  }
                  inspectLabel={`Open full view: ${item.title}`}
                  fallbackLabel={item.title}
                  fallbackSublabel={item.tag}
                  className={
                    item.fitMode === 'contain'
                      ? 'w-full h-full object-contain p-1.5 bg-navy-950 group-hover:scale-105 transition-transform duration-300'
                      : 'w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300'
                  }
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute bottom-2.5 right-2.5 p-1.5 rounded-lg bg-navy-950/85 border border-gold-500/35 text-gold-300 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="p-6 space-y-2 flex-1">
                <span className="block text-xs font-medium text-gold-500">{item.tag}</span>
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-ink-100 leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Categorized Expert Talks, Workshops, Seminars & Events */}
        <ScrollReveal delay={0.04} className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="font-serif text-lg sm:text-xl font-semibold text-white">
              Verified Talks, Seminars &amp; Workshops
            </h3>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter activities by category"
            >
              {ACTIVITY_FILTERS.map((cat) => {
                const active = selectedFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedFilter(cat)}
                    className={`relative min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 ${
                      active
                        ? 'text-navy-950 font-semibold'
                        : 'bg-navy-900/70 text-ink-100 border border-gold-500/20 hover:border-gold-500/45 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activityCategoryHighlight"
                        aria-hidden="true"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-gold-500"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredActivities.map((act, idx) => (
                <motion.div
                  key={act.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, delay: idx * 0.03, ease: ACADEMIC_EASE }}
                  className="glass-navy rounded-xl p-5 space-y-2 flex flex-col justify-between h-full hover:-translate-y-0.5"
                >
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-gold-300 tabular-nums">
                      {act.date} <span aria-hidden="true">·</span> {act.category}
                    </p>
                    <h4 className="font-serif text-base font-semibold text-white leading-snug">
                      {act.title}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-100 leading-relaxed pt-1">
                    {act.detail}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </ScrollReveal>

        {/* Preserved Recent Institutional Milestones Strip */}
        <ScrollReveal delay={0.06} className="glass-navy rounded-xl p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-gold-500/12">
            <h3 className="font-serif text-lg font-semibold text-white">
              Recent Institutional Milestones
            </h3>
            <a
              href="#media"
              className="text-xs font-semibold text-gold-300 hover:text-white transition-colors"
            >
              Explore Press Archive →
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            {LATEST_ACTIVITIES.map((act) => (
              <div key={act.title} className="space-y-1">
                <p className="text-xs font-medium text-gold-500 tabular-nums">
                  {act.badge} <span aria-hidden="true">·</span> {act.category}
                </p>
                <p className="text-sm font-medium text-white leading-snug">{act.title}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </SectionReveal>
  );
}
