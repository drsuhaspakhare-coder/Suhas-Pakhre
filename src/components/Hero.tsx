import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Camera, Globe, GraduationCap, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import SafeImage from './SafeImage';

const HERO_PILLARS = [
  {
    label: 'Doctoral Credential',
    value: 'Ph.D. in Commerce & Management',
    detail: 'Sabarmati University (2020) · MBA & B.E. (IT), SPPU',
  },
  {
    label: 'Institutional Governance',
    value: 'Director & Dean – Administration',
    detail: 'Over 5 years leading Navsahyadri Group of Institutions',
  },
  {
    label: 'Scholarly Output',
    value: '33 Books & 25 Papers',
    detail: 'Plus 3 Granted / Published Patents',
  },
  {
    label: 'Global Forums',
    value: '20 Academic Conferences',
    detail: 'International presentations in Thailand & Italy',
  },
];

export default function Hero() {
  const { uploadPhotoToSlot } = usePortfolio();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    if (!uploadError) return;
    const timer = window.setTimeout(() => setUploadError(null), 4000);
    return () => window.clearTimeout(timer);
  }, [uploadError]);

  const handleUploadHero = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    try {
      await uploadPhotoToSlot('director-hero', file, {
        title: "Director's Office Portrait — Dr. Suhas Babasaheb Pakhare",
        category: 'Campus & Leadership',
      });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Unable to upload image.');
    }
    e.target.value = '';
  };

  return (
    <section id="home" className="relative pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-32 lg:pb-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Side: Professional Profile Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-start"
          >
            <div className="group relative w-full max-w-[320px] min-[375px]:max-w-[360px] sm:max-w-[400px] lg:max-w-[420px] rounded-xl overflow-hidden border border-gold-500/25 bg-navy-800/40 shadow-xl">
              <div className="aspect-[4/4.4] w-full overflow-hidden">
                <SafeImage
                  src="/images/director-hero.webp"
                  slotKey="director-hero"
                  alt="Dr. Suhas Babasaheb Pakhare — Director & Associate Professor"
                  width={1168}
                  height={1215}
                  loading="eager"
                  fetchPriority="high"
                  variant="portrait"
                  fallbackLabel="Dr. Suhas Babasaheb Pakhare"
                  fallbackSublabel="Director & Academic Leader"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950/92 via-navy-950/50 to-transparent" />

              {uploadError && (
                <div
                  role="alert"
                  className="absolute inset-x-3 top-3 z-20 rounded-md bg-red-950/95 border border-red-400/50 px-3 py-1.5 text-xs text-red-100 shadow-lg"
                >
                  {uploadError}
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 px-4 sm:px-5 py-3.5 sm:py-4 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-gold-300 truncate">
                    Director &amp; Dean – Administration
                  </p>
                  <p className="text-xs text-ink-100 truncate mt-0.5">
                    {PROFILE.institutionShort}, Pune
                  </p>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleUploadHero}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  title="Update profile photograph"
                  aria-label="Update profile photograph"
                  className="hidden sm:inline-flex opacity-0 group-hover:opacity-100 focus-visible:opacity-100 p-2 rounded-lg bg-navy-950/85 border border-gold-500/35 text-gold-300 hover:bg-gold-500 hover:text-navy-950 transition-all cursor-pointer shrink-0"
                >
                  <Camera className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Full Name, Designation, Short Intro & Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-5 text-left"
          >
            <div className="space-y-2.5">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-gold-500">
                {PROFILE.roleBadge} · {PROFILE.location}
              </p>

              <h1 className="font-serif text-[26px] min-[375px]:text-3xl sm:text-4xl lg:text-[44px] font-semibold text-white leading-[1.15] tracking-tight text-balance">
                {PROFILE.name}
              </h1>

              <p className="text-sm sm:text-base lg:text-lg font-medium text-gold-300">
                Associate Professor · Researcher · Author · Academic Leader
              </p>

              <p className="text-sm text-ink-100">{PROFILE.institution}</p>
            </div>

            <div className="h-px w-16 bg-gold-500/45" />

            <p className="text-sm sm:text-base text-ink-100 leading-relaxed max-w-2xl">
              {PROFILE.overviewBio} Specialising in Marketing Management (MBA), he integrates
              information technology foundations, management education, corporate restructuring
              research, and institutional governance across postgraduate programmes.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="flex items-start gap-2.5 text-sm text-white/90">
                <GraduationCap className="w-4 h-4 text-gold-500 shrink-0 mt-1" strokeWidth={1.6} />
                <span>Ph.D., MBA (Marketing), B.E. (IT)</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-white/90">
                <BookOpen className="w-4 h-4 text-gold-500 shrink-0 mt-1" strokeWidth={1.6} />
                <span>33 Books · 25 Research Papers</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-white/90">
                <Globe className="w-4 h-4 text-gold-500 shrink-0 mt-1" strokeWidth={1.6} />
                <span>SPPU Travel Grant Awardee</span>
              </div>
            </div>

            {/* Two Primary Buttons */}
            <div className="pt-2 flex flex-col min-[375px]:flex-row flex-wrap items-stretch min-[375px]:items-center gap-3">
              <a
                href="#about"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-gold-500 text-navy-950 text-sm font-semibold hover:bg-gold-300 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Profile</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg border border-gold-500/40 text-white text-sm font-medium hover:border-gold-300 hover:text-gold-300 transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4 text-gold-500" />
                <span>Contact</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Verified Academic Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 glass-navy rounded-xl divide-y sm:divide-y-0 border border-gold-500/15 overflow-hidden"
        >
          {HERO_PILLARS.map((item, idx) => (
            <div
              key={item.label}
              className={`p-5 space-y-1 ${
                idx % 2 === 1 ? 'sm:border-l sm:border-gold-500/15' : ''
              } ${idx >= 2 ? 'sm:border-t lg:border-t-0 sm:border-gold-500/15' : ''} ${
                idx === 2 ? 'lg:border-l lg:border-gold-500/15' : ''
              }`}
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-gold-500">
                {item.label}
              </p>
              <p className="font-serif text-base font-semibold text-white">{item.value}</p>
              <p className="text-xs text-ink-100 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
