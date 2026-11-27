import { motion } from 'framer-motion';
import { ZoomIn } from 'lucide-react';
import { ABOUT_DETAILS, PROFILE } from '../data/portfolioData';
import type { StandaloneLightboxPhoto } from './LightboxModal';
import SafeImage from './SafeImage';
import { ACADEMIC_EASE, SectionReveal, VIEWPORT_CONFIG } from './ScrollReveal';

interface AboutSectionProps {
  onOpenImage: (photo: StandaloneLightboxPhoto) => void;
}

export default function AboutSection({ onOpenImage }: AboutSectionProps) {
  return (
    <SectionReveal
      id="about"
      className="py-12 sm:py-14 lg:py-16 bg-navy-850/40 border-t border-gold-500/12"
    >
      <div className="portfolio-container">
        <div className="grid grid-cols-1 lg:grid-cols-[320px_minmax(0,1fr)] xl:grid-cols-[360px_minmax(0,1fr)] gap-8 xl:gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.5, ease: ACADEMIC_EASE }}
            className="lg:sticky lg:top-24 flex justify-center lg:justify-start"
          >
            <div className="group relative w-full max-w-[320px] sm:max-w-[360px] lg:max-w-none aspect-[1129/1393] rounded-xl overflow-hidden border border-gold-500/25 hover:border-gold-500/55 transition-colors bg-navy-950 shadow-xl">
              <SafeImage
                src="/images/about-office-portrait.webp"
                slotKey="about-office-portrait"
                alt="Dr. Suhas Babasaheb Pakhare — Office Portrait"
                width={1129}
                height={1393}
                variant="portrait"
                onInspect={() =>
                  onOpenImage({
                    src: '/images/about-office-portrait.webp',
                    slotKey: 'about-office-portrait',
                    title: 'Dr. Suhas Babasaheb Pakhare — Office Portrait',
                    category: 'About Me',
                  })
                }
                inspectLabel="Open full view: Dr. Suhas Babasaheb Pakhare Office Portrait"
                fallbackLabel="Dr. Suhas Babasaheb Pakhare"
                fallbackSublabel="About portrait — office profile photograph"
                className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute bottom-3 right-3 p-1.5 rounded-lg bg-navy-950/80 border border-gold-500/35 text-gold-300 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ZoomIn className="w-4 h-4" />
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.5, delay: 0.06, ease: ACADEMIC_EASE }}
            className="min-w-0 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <span className="block text-xs font-medium uppercase tracking-[0.18em] text-gold-500">
                01 · Academic Profile
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight text-balance">
                About <span className="gold-text-gradient">Me</span>
              </h2>
              <p className="text-sm sm:text-base text-ink-100 leading-relaxed max-w-3xl">
                Serving at <strong className="font-medium text-white">{PROFILE.institution}</strong>,
                Dr. Suhas Babasaheb Pakhare brings together engineering foundations, postgraduate
                management scholarship, and institutional leadership—including prior industry
                experience at Prism IT, Pune (2008).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5">
              {ABOUT_DETAILS.map((item, idx) => (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: ACADEMIC_EASE }}
                  className="glass-navy rounded-xl p-5 space-y-2 h-full hover:-translate-y-1 group"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-serif text-sm font-semibold text-gold-500 tabular-nums group-hover:text-gold-300 transition-colors">
                      {item.num}.
                    </span>
                    <h3 className="font-serif text-base font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-ink-100 leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </div>

            <blockquote className="pt-4 border-t border-gold-500/20">
              <p className="font-serif italic text-base sm:text-lg text-white leading-relaxed">
                “{PROFILE.quote}”
              </p>
              <footer className="text-xs sm:text-sm text-gold-300 mt-1.5 font-medium">
                — {PROFILE.name}
              </footer>
            </blockquote>
          </motion.div>
        </div>
      </div>
    </SectionReveal>
  );
}
