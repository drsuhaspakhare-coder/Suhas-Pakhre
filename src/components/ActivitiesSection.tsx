import { motion } from 'framer-motion';
import { ACTIVITIES_HIGHLIGHTS, LATEST_ACTIVITIES } from '../data/portfolioData';
import SafeImage from './SafeImage';
import ScrollReveal, { ACADEMIC_EASE, VIEWPORT_CONFIG } from './ScrollReveal';

export default function ActivitiesSection() {
  return (
    <section id="activities" className="py-14 sm:py-16 lg:py-20 border-t border-gold-500/12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <ScrollReveal className="text-center max-w-2xl mx-auto space-y-1.5">
          <span className="block text-xs font-medium uppercase tracking-[0.18em] text-gold-500">
            10 · Engagement &amp; Impact
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight text-balance">
            Institutional <span className="gold-text-gradient">Activities</span>
          </h2>
          <p className="text-sm text-ink-100">
            Academic conferences, distinguished guest felicitations, and community outreach
            programmes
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
              className="glass-navy rounded-xl overflow-hidden flex flex-col h-full"
            >
              <div className="aspect-[16/10] bg-navy-950 overflow-hidden border-b border-gold-500/15">
                <SafeImage
                  src={item.imageSrc}
                  slotKey={item.imageSlot}
                  alt={item.title}
                  allowUpload
                  uploadMeta={{ title: item.title, category: 'Academic Events' }}
                  fallbackLabel={item.title}
                  fallbackSublabel={item.tag}
                  className="w-full h-full object-cover object-[50%_20%]"
                />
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
    </section>
  );
}
