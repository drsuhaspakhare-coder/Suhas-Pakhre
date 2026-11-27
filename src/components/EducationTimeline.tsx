import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { QUALIFICATIONS } from '../data/portfolioData';
import ScrollReveal, { ACADEMIC_EASE, SectionReveal, VIEWPORT_CONFIG } from './ScrollReveal';

export default function EducationTimeline() {
  return (
    <SectionReveal
      id="qualifications"
      className="py-14 sm:py-16 lg:py-20 bg-navy-850/40 border-t border-gold-500/12"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 space-y-1.5">
          <span className="block text-xs font-medium uppercase tracking-[0.18em] text-gold-500">
            03 · Credentials
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight text-balance">
            Academic <span className="gold-text-gradient">Qualifications</span>
          </h2>
          <p className="text-sm text-ink-100">
            Formal degrees across engineering, management, and doctoral research
          </p>
        </ScrollReveal>

        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-7 left-[16%] right-[16%] h-px bg-gold-500/35"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {QUALIFICATIONS.map((q, index) => (
              <motion.div
                key={q.year}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.5, delay: index * 0.06, ease: ACADEMIC_EASE }}
                className="flex flex-col items-center text-center h-full"
              >
                <div className="relative z-10 w-14 h-14 rounded-full bg-navy-900 border border-gold-500 flex items-center justify-center text-gold-300 mb-4 sm:mb-5">
                  <span className="font-serif font-semibold text-base tabular-nums">{q.year}</span>
                </div>

                <div className="w-full glass-navy rounded-xl p-6 space-y-2.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 text-gold-500 text-xs font-medium uppercase tracking-wider">
                      <GraduationCap className="w-4 h-4" strokeWidth={1.6} />
                      <span>{q.degree}</span>
                    </div>
                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-white leading-snug">
                      {q.degree} in {q.field}
                    </h3>
                  </div>
                  <p className="text-sm text-ink-100 pt-3 border-t border-gold-500/12">
                    {q.university}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}
