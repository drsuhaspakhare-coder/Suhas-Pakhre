import { motion } from 'framer-motion';
import { BookOpen, ShieldCheck, ZoomIn } from 'lucide-react';
import {
  LEADERSHIP_ROLES,
  PROFILE,
  TEACHING_AREAS,
  type LeadershipRole,
} from '../data/portfolioData';
import type { StandaloneLightboxPhoto } from './LightboxModal';
import SafeImage from './SafeImage';
import ScrollReveal, { ACADEMIC_EASE, SectionReveal, VIEWPORT_CONFIG } from './ScrollReveal';

const LEADERSHIP_GROUPS: LeadershipRole['group'][] = [
  'Leadership & Administration',
  'Committees & University Governance',
  'Professional Memberships',
];

interface LeadershipSectionProps {
  onOpenImage: (photo: StandaloneLightboxPhoto) => void;
}

export default function LeadershipSection({ onOpenImage }: LeadershipSectionProps) {
  return (
    <>
      {/* 07 · Academic Leadership */}
      <SectionReveal
        id="leadership"
        className="py-12 sm:py-14 lg:py-16 bg-navy-850/40 border-t border-gold-500/12"
      >
        <div className="portfolio-container">
          <ScrollReveal className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-1.5">
            <span className="block text-xs font-medium uppercase tracking-[0.18em] text-gold-500">
              07 · Governance &amp; Service
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight text-balance">
              Academic <span className="gold-text-gradient">Leadership</span>
            </h2>
            <p className="text-sm text-ink-100">
              Institutional administration, committee leadership, university examination
              governance, and professional body memberships
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_400px] gap-8 items-start">
            <div className="min-w-0 space-y-7">
              {LEADERSHIP_GROUPS.map((groupName) => {
                const roles = LEADERSHIP_ROLES.filter((r) => r.group === groupName);
                return (
                  <div key={groupName} className="space-y-3">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-500">
                      {groupName}
                    </h3>
                    <div
                      className={`grid grid-cols-1 ${
                        roles.length > 1 ? 'sm:grid-cols-2' : ''
                      } gap-4`}
                    >
                      {roles.map((role, idx) => {
                        const isLastOdd =
                          roles.length > 1 &&
                          idx === roles.length - 1 &&
                          roles.length % 2 === 1;
                        return (
                          <motion.div
                            key={role.title}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={VIEWPORT_CONFIG}
                            transition={{
                              duration: 0.45,
                              delay: idx * 0.04,
                              ease: ACADEMIC_EASE,
                            }}
                            className={`group rounded-xl p-5 border transition-all duration-200 h-full hover:-translate-y-0.5 ${
                              isLastOdd ? 'sm:col-span-2' : ''
                            } ${
                              role.highlight
                                ? 'bg-navy-800/80 border-gold-500/40 hover:border-gold-500/65 shadow-lg'
                                : 'glass-navy'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <ShieldCheck
                                className="w-4 h-4 text-gold-500 group-hover:text-gold-300 group-hover:scale-110 transition-all duration-200 shrink-0 mt-1"
                                strokeWidth={1.6}
                              />
                              <div className="min-w-0">
                                <h4 className="font-serif text-base font-semibold text-white leading-snug">
                                  {role.title}
                                </h4>
                                <p className="text-xs sm:text-sm text-ink-100 mt-1 leading-relaxed">
                                  {role.subtitle}
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <ScrollReveal delay={0.08} className="lg:sticky lg:top-24">
              <div className="group relative w-full max-w-[380px] mx-auto lg:max-w-none rounded-xl overflow-hidden border border-gold-500/25 hover:border-gold-500/50 transition-colors bg-navy-950 shadow-xl aspect-[4/3]">
                <SafeImage
                  src="/images/gallery-04.webp"
                  slotKey="gallery-04"
                  alt="Navsahyadri Institutional Leadership"
                  width={1400}
                  height={1050}
                  onInspect={() =>
                    onOpenImage({
                      src: '/images/gallery-04.webp',
                      slotKey: 'gallery-04',
                      title: 'Welcoming Guests in the Navsahyadri Director Office',
                      category: 'Campus & Leadership',
                    })
                  }
                  inspectLabel="Open full view: Navsahyadri Institutional Leadership"
                  fallbackLabel="Institutional Leadership"
                  fallbackSublabel="Navsahyadri Group of Institutions"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute bottom-3 right-3 p-1.5 rounded-lg bg-navy-950/85 border border-gold-500/35 text-gold-300 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </SectionReveal>

      {/* 08 · Teaching Experience */}
      <SectionReveal id="teaching" className="py-12 sm:py-14 lg:py-16 border-t border-gold-500/12">
        <div className="portfolio-container">
          <ScrollReveal className="glass-navy rounded-xl p-6 sm:p-8 lg:p-10 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="block text-xs font-medium uppercase tracking-[0.18em] text-gold-500">
                  08 · Postgraduate Pedagogy
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                  Teaching <span className="gold-text-gradient">Experience</span>
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-gold-300 font-medium">
                <BookOpen className="w-4 h-4 text-gold-500 shrink-0" strokeWidth={1.6} />
                <span>14+ Years Postgraduate Teaching</span>
              </div>
            </div>

            <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {TEACHING_AREAS.map((subject) => (
                <div
                  key={subject.name}
                  className={`px-4 py-3.5 rounded-lg text-sm border transition-all duration-200 hover:-translate-y-0.5 ${
                    subject.primary
                      ? 'bg-navy-800/80 text-gold-300 border-gold-500/40 hover:border-gold-300/65 font-semibold'
                      : 'bg-navy-900/60 text-white/90 border-gold-500/15 hover:border-gold-500/40 hover:text-white font-medium'
                  }`}
                >
                  {subject.name}
                </div>
              ))}
            </div>

            <p className="text-sm text-ink-100 leading-relaxed border-t border-gold-500/15 pt-4">
              <strong className="font-medium text-gold-300">Specialisation:</strong>{' '}
              {PROFILE.specialisation}
            </p>
          </ScrollReveal>
        </div>
      </SectionReveal>
    </>
  );
}
