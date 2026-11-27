import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Download, Globe, GraduationCap, Mail, ZoomIn } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { resolveAssetUrl } from '../utils/assetUrl';
import type { StandaloneLightboxPhoto } from './LightboxModal';
import SafeImage from './SafeImage';
import SocialLinks from './SocialLinks';

const HERO_PILLARS = [
  {
    label: 'Doctoral Credential',
    value: 'Ph.D. in Commerce & Management',
    detail: 'Recognised Ph.D. Guide (SPPU) · B.E. (IT), COEP · MBA',
  },
  {
    label: 'Institutional Governance',
    value: 'Director & Dean – Administration',
    detail: '15 Executive Committees Headed · Navsahyadri Group',
  },
  {
    label: 'Mentoring & Research',
    value: '5,000+ Mentored · 33 Books',
    detail: '1,000+ Students Placed · 25 Papers & 3 Patents',
  },
  {
    label: 'Global & Advisory Reach',
    value: '500+ Expert Talks · 15 Countries',
    detail: '5 Consultancy Projects · 20 Professional Memberships',
  },
];

interface HeroProps {
  onOpenImage: (photo: StandaloneLightboxPhoto) => void;
}

export default function Hero({ onOpenImage }: HeroProps) {
  return (
    <section id="home" className="relative pt-24 pb-10 sm:pt-24 sm:pb-12 lg:pt-24 lg:pb-12">
      <div className="portfolio-container">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(300px,380px)_minmax(0,1fr)] xl:grid-cols-[420px_minmax(0,1fr)] gap-7 lg:gap-10 xl:gap-12 items-center">
          {/* Left Side: Professional Profile Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:justify-start"
          >
            <div className="group relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-none rounded-xl overflow-hidden border border-gold-500/25 hover:border-gold-500/50 transition-colors bg-navy-800/40 shadow-xl">
              <div className="aspect-[1168/1215] w-full overflow-hidden">
                <SafeImage
                  src="/images/director-hero.webp"
                  slotKey="director-hero"
                  alt="Dr. Suhas Babasaheb Pakhare — Director & Associate Professor"
                  width={1168}
                  height={1215}
                  loading="eager"
                  fetchPriority="high"
                  variant="portrait"
                  onInspect={() =>
                    onOpenImage({
                      src: '/images/director-hero.webp',
                      slotKey: 'director-hero',
                      title: "Director's Office Portrait — Dr. Suhas Babasaheb Pakhare",
                      category: 'Academic Profile',
                    })
                  }
                  inspectLabel="Open full view: Dr. Suhas Babasaheb Pakhare Portrait"
                  fallbackLabel="Dr. Suhas Babasaheb Pakhare"
                  fallbackSublabel="Director & Academic Leader"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>

              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute top-3 right-3 p-1.5 rounded-lg bg-navy-950/80 border border-gold-500/35 text-gold-300 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ZoomIn className="w-4 h-4" />
              </span>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy-950/92 via-navy-950/50 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 px-4 py-3">
                <p className="text-xs font-semibold text-gold-300 truncate">
                  Director &amp; Dean – Administration
                </p>
                <p className="text-xs text-ink-100 truncate mt-0.5">
                  {PROFILE.institutionShort}, Pune
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Full Name, Designation, Short Intro & Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0 space-y-4 text-left"
          >
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-gold-500">
                {PROFILE.roleBadge} · {PROFILE.location}
              </p>

              <h1 className="font-serif text-[26px] min-[375px]:text-3xl sm:text-4xl xl:text-[44px] font-semibold text-white leading-[1.14] tracking-tight text-balance">
                {PROFILE.name}
              </h1>

              <p className="text-sm sm:text-base font-medium text-gold-300">
                Associate Professor · Researcher · Author · Academic Leader
              </p>

              <p className="text-sm text-ink-100">{PROFILE.institution}</p>
            </div>

            <div className="h-px w-16 bg-gold-500/45" />

            <p className="text-sm sm:text-base text-ink-100 leading-relaxed max-w-3xl">
              {PROFILE.overviewBio} Specialising in Marketing Management (MBA), he integrates
              information technology foundations, management education, corporate restructuring
              research, and institutional governance across postgraduate programmes.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-0.5">
              <div className="flex items-start gap-2 text-xs sm:text-sm text-white/90">
                <GraduationCap className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" strokeWidth={1.6} />
                <span>Ph.D. Guide (SPPU) · B.E. (IT) COEP</span>
              </div>
              <div className="flex items-start gap-2 text-xs sm:text-sm text-white/90">
                <BookOpen className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" strokeWidth={1.6} />
                <span>5,000+ Mentored · 1,000+ Placed</span>
              </div>
              <div className="flex items-start gap-2 text-xs sm:text-sm text-white/90">
                <Globe className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" strokeWidth={1.6} />
                <span>500+ Expert Talks · 15 Countries</span>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="pt-1 flex flex-col min-[375px]:flex-row flex-wrap items-stretch min-[375px]:items-center gap-3">
              <a
                href="#about"
                className="min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-lg bg-gold-500 text-navy-950 text-sm font-semibold hover:bg-gold-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
              >
                <span>View Profile</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              {PROFILE.cvUrl ? (
                <a
                  href={resolveAssetUrl(PROFILE.cvUrl) ?? '#'}
                  download={PROFILE.cvFilename}
                  className="min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-lg border border-gold-500/45 bg-navy-800/70 text-gold-300 text-sm font-semibold hover:bg-gold-500 hover:text-navy-950 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
                >
                  <Download className="w-4 h-4" />
                  <span>Download CV</span>
                </a>
              ) : null}
              <a
                href="#contact"
                className="min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-lg border border-gold-500/40 text-white text-sm font-medium hover:border-gold-300 hover:text-gold-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
              >
                <Mail className="w-4 h-4 text-gold-500" />
                <span>Contact</span>
              </a>
              <SocialLinks size="sm" showLabels />
            </div>
          </motion.div>
        </div>

        {/* Verified Academic Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 lg:mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 glass-navy rounded-xl divide-y sm:divide-y-0 border border-gold-500/15 overflow-hidden"
        >
          {HERO_PILLARS.map((item, idx) => (
            <div
              key={item.label}
              className={`p-4 sm:p-5 space-y-1 ${
                idx % 2 === 1 ? 'sm:border-l sm:border-gold-500/15' : ''
              } ${idx >= 2 ? 'sm:border-t lg:border-t-0 sm:border-gold-500/15' : ''} ${
                idx === 2 ? 'lg:border-l lg:border-gold-500/15' : ''
              }`}
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-gold-500">
                {item.label}
              </p>
              <p className="font-serif text-[15px] font-semibold text-white leading-snug">
                {item.value}
              </p>
              <p className="text-xs text-ink-100 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
