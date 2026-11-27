import { motion } from 'framer-motion';
import { Award, Globe, MapPin, ZoomIn } from 'lucide-react';
import {
  INTERNATIONAL_EXPOSURE,
  RESEARCH_CONTRIBUTIONS,
  RESEARCH_INTERESTS,
} from '../data/portfolioData';
import type { StandaloneLightboxPhoto } from './LightboxModal';
import SafeImage from './SafeImage';
import ScrollReveal, { ACADEMIC_EASE, SectionReveal, VIEWPORT_CONFIG } from './ScrollReveal';

interface ResearchSectionProps {
  onOpenImage: (photo: StandaloneLightboxPhoto) => void;
}

export default function ResearchSection({ onOpenImage }: ResearchSectionProps) {
  return (
    <>
      {/* 04 · Research Interests */}
      <SectionReveal id="research" className="py-12 sm:py-14 lg:py-16 border-t border-gold-500/12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-1.5">
            <span className="block text-xs font-medium uppercase tracking-[0.18em] text-gold-500">
              04 · Domain Expertise
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight text-balance">
              Research <span className="gold-text-gradient">Interests</span>
            </h2>
            <p className="text-sm text-ink-100">
              Core interdisciplinary domains spanning management, corporate strategy, technology, and
              higher education
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 min-[375px]:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {RESEARCH_INTERESTS.map((area, idx) => (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: ACADEMIC_EASE }}
                className="glass-navy rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-3 h-full"
              >
                <span className="font-serif text-lg sm:text-xl font-semibold text-gold-500 tabular-nums">
                  {area.id}
                </span>
                <h3 className="text-sm sm:text-base font-medium text-white leading-snug">
                  {area.title}
                </h3>
              </motion.div>
            ))}
          </div>

          <ScrollReveal delay={0.05} className="mt-10 sm:mt-12 mb-5 flex items-center gap-4">
            <div className="h-px flex-1 bg-gold-500/15" />
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-gold-500 text-center">
              Research Contributions, Doctoral Guidance &amp; Consultancy
            </span>
            <div className="h-px flex-1 bg-gold-500/15" />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {RESEARCH_CONTRIBUTIONS.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: ACADEMIC_EASE }}
                className="glass-navy rounded-xl p-5 space-y-2 h-full"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-gold-500">
                  {item.label}
                </p>
                <h3 className="font-serif text-lg font-semibold text-white">{item.value}</h3>
                <p className="text-xs sm:text-sm text-ink-100 leading-relaxed">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* 05 · International Academic Exposure */}
      <SectionReveal
        id="international-exposure"
        className="py-12 sm:py-14 lg:py-16 bg-navy-850/40 border-t border-gold-500/12"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-1.5">
            <span className="block text-xs font-medium uppercase tracking-[0.18em] text-gold-500">
              05 · Global Conferences
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight text-balance">
              International Academic <span className="gold-text-gradient">Exposure</span>
            </h2>
            <p className="text-sm text-ink-100">
              International research presentations supported by the SPPU Young Teacher Travel Grant
              Scheme
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <ScrollReveal className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="group relative w-full max-w-[380px] lg:max-w-none rounded-xl overflow-hidden border border-gold-500/25 hover:border-gold-500/50 transition-colors bg-navy-950 shadow-xl aspect-[1175/1155]">
                <SafeImage
                  src="/images/intl-exposure.webp"
                  slotKey="intl-exposure"
                  alt="Dr. Suhas Babasaheb Pakhare with international students"
                  width={1175}
                  height={1155}
                  onInspect={() =>
                    onOpenImage({
                      src: '/images/intl-exposure.webp',
                      slotKey: 'intl-exposure',
                      title: 'Academic Interaction with International Students',
                      category: 'Academic Events',
                    })
                  }
                  inspectLabel="Open full view: International Academic Exposure"
                  fallbackLabel="International Academic Exposure"
                  fallbackSublabel="Hua Hin, Thailand · Venice, Italy"
                  className="w-full h-full min-h-[240px] object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute bottom-3 right-3 p-1.5 rounded-lg bg-navy-950/85 border border-gold-500/35 text-gold-300 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-7 flex flex-col justify-between gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 flex-1">
                {INTERNATIONAL_EXPOSURE.map((item, idx) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.48, delay: idx * 0.06, ease: ACADEMIC_EASE }}
                    className="glass-navy rounded-xl p-5 sm:p-6 space-y-3 flex flex-col justify-between h-full"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-serif text-2xl font-semibold text-gold-300 tabular-nums">
                          {item.year}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-ink-100 font-medium">
                          <Globe className="w-3.5 h-3.5 text-gold-500" strokeWidth={1.6} />
                          <span>International</span>
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-white font-semibold text-base">
                        <MapPin className="w-4 h-4 text-gold-500 shrink-0" strokeWidth={1.6} />
                        <span>{item.location}</span>
                      </div>
                      <p className="text-sm text-ink-100 leading-relaxed">{item.event}</p>
                    </div>
                    <p className="text-xs text-gold-300 flex items-center gap-1.5 pt-3 border-t border-gold-500/12">
                      <Award className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
                      <span>{item.grant}</span>
                    </p>
                  </motion.div>
                ))}
              </div>

              <ScrollReveal
                delay={0.08}
                className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-4 glass-navy rounded-xl p-5 text-center"
              >
                <div>
                  <span className="font-serif text-2xl font-semibold text-white tabular-nums">
                    8
                  </span>
                  <p className="text-xs text-ink-100 mt-1">State Conferences</p>
                </div>
                <div className="min-[420px]:border-x border-y min-[420px]:border-y-0 py-3 min-[420px]:py-0 border-gold-500/15">
                  <span className="font-serif text-2xl font-semibold text-white tabular-nums">
                    8
                  </span>
                  <p className="text-xs text-ink-100 mt-1">National Conferences</p>
                </div>
                <div>
                  <span className="font-serif text-2xl font-semibold text-white tabular-nums">
                    4
                  </span>
                  <p className="text-xs text-ink-100 mt-1">International Conferences</p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
