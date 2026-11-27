import { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Award, Briefcase, Globe, GraduationCap, ShieldCheck } from 'lucide-react';
import { CAREER_TIMELINE, type CareerMilestone } from '../data/portfolioData';
import ScrollReveal, { ACADEMIC_EASE, SectionReveal, VIEWPORT_CONFIG } from './ScrollReveal';

const MILESTONE_ICONS: Record<CareerMilestone['kind'], typeof GraduationCap> = {
  'Academic Qualification': GraduationCap,
  'Industry Experience': Briefcase,
  'International Conference': Globe,
  Recognition: Award,
  'Academic Leadership': ShieldCheck,
};

export default function EducationTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>(
    CAREER_TIMELINE[CAREER_TIMELINE.length - 1]?.id ?? ''
  );

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 68%'],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <SectionReveal
      id="qualifications"
      className="py-12 sm:py-14 lg:py-16 bg-navy-850/40 border-t border-gold-500/12"
    >
      <div className="portfolio-container">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-1.5">
          <span className="block text-xs font-medium uppercase tracking-[0.18em] text-gold-500">
            03 · Academic &amp; Career Chronology
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight text-balance">
            Education &amp; Career <span className="gold-text-gradient">Timeline</span>
          </h2>
          <p className="text-sm text-ink-100">
            Verified academic qualifications, industry foundation, international conferences,
            honours, and ongoing institutional leadership
          </p>
        </ScrollReveal>

        <div ref={timelineRef} className="w-full relative">
          {/* Base timeline track */}
          <div
            aria-hidden="true"
            className="absolute left-[18px] sm:left-6 top-3 bottom-3 w-px bg-gold-500/18"
          />
          {/* Scroll-animated gold progress line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale, originY: 0 }}
            className="absolute left-[18px] sm:left-6 top-3 bottom-3 w-[2px] -translate-x-[0.5px] bg-gradient-to-b from-gold-300 via-gold-500 to-gold-500/35"
          />

          <ol className="space-y-5 sm:space-y-6">
            {CAREER_TIMELINE.map((item, index) => {
              const Icon = MILESTONE_ICONS[item.kind];
              const isActive = activeId === item.id;
              return (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.46, delay: (index % 4) * 0.04, ease: ACADEMIC_EASE }}
                  onMouseEnter={() => setActiveId(item.id)}
                  onFocus={() => setActiveId(item.id)}
                  onClick={() => setActiveId(item.id)}
                  className="relative pl-12 sm:pl-16 group cursor-pointer"
                >
                  <div
                    aria-hidden="true"
                    className={`absolute left-0 top-1.5 w-9 h-9 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-250 ${
                      isActive
                        ? 'bg-navy-800 border-2 border-gold-300 text-gold-300 scale-105 shadow-[0_0_18px_rgba(214,173,85,0.32)]'
                        : 'bg-navy-900 border border-gold-500/50 text-gold-300/85 group-hover:border-gold-300 group-hover:scale-105 shadow-md'
                    }`}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.6} />
                  </div>

                  <div
                    tabIndex={0}
                    className={`rounded-xl p-4 sm:p-6 space-y-2 border transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 ${
                      isActive
                        ? 'bg-navy-800/85 border-gold-500/50 shadow-[0_18px_38px_-18px_rgba(0,0,0,0.75)]'
                        : 'glass-navy hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium">
                        <span className="text-gold-300 font-semibold tabular-nums">
                          {item.period}
                        </span>
                        <span aria-hidden="true" className="text-gold-500/60">
                          ·
                        </span>
                        <span className="text-gold-500 uppercase tracking-[0.12em]">
                          {item.kind}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-gold-100/90">
                        {item.institution}
                      </p>
                    </div>

                    <h3 className="font-serif text-base sm:text-lg font-semibold text-white leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-ink-100 leading-relaxed pt-0.5 max-w-4xl">
                      {item.description}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </SectionReveal>
  );
}
