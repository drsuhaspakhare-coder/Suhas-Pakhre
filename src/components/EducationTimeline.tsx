import { motion } from 'framer-motion';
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

        <div className="w-full relative">
          <div
            aria-hidden="true"
            className="absolute left-[18px] sm:left-6 top-3 bottom-3 w-px bg-gold-500/25"
          />

          <ol className="space-y-5 sm:space-y-6">
            {CAREER_TIMELINE.map((item, index) => {
              const Icon = MILESTONE_ICONS[item.kind];
              return (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.46, delay: (index % 4) * 0.04, ease: ACADEMIC_EASE }}
                  className="relative pl-12 sm:pl-16"
                >
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-1.5 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-navy-900 border border-gold-500/55 flex items-center justify-center text-gold-300 shadow-md"
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.6} />
                  </div>

                  <div className="glass-navy rounded-xl p-4 sm:p-6 space-y-2">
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
