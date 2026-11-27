import { motion } from 'framer-motion';
import { Award, ZoomIn } from 'lucide-react';
import { AWARDS } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import SafeImage from './SafeImage';
import ScrollReveal, { ACADEMIC_EASE, SectionReveal, VIEWPORT_CONFIG } from './ScrollReveal';

interface AwardsSectionProps {
  onOpenPhoto: (index: number) => void;
}

export default function AwardsSection({ onOpenPhoto }: AwardsSectionProps) {
  const { allGalleryPhotos } = usePortfolio();

  const handleInspectPhoto = (slotKey: string | null) => {
    if (!slotKey) return;
    const index = allGalleryPhotos.findIndex((p) => p.slotKey === slotKey);
    if (index !== -1) onOpenPhoto(index);
  };

  return (
    <SectionReveal
      id="achievements"
      className="py-12 sm:py-14 lg:py-16 bg-navy-850/40 border-t border-gold-500/12"
    >
      <div className="portfolio-container">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-1.5">
          <span className="block text-xs font-medium uppercase tracking-[0.18em] text-gold-500">
            09 · Honours &amp; Accolades
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight text-balance">
            Awards and <span className="gold-text-gradient">Recognition</span>
          </h2>
          <p className="text-sm text-ink-100">
            State and national distinctions in teaching excellence, educational equality, and
            academic governance
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {AWARDS.map((award, idx) => (
            <motion.div
              key={award.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.48, delay: idx * 0.05, ease: ACADEMIC_EASE }}
              className="group/card glass-navy rounded-xl overflow-hidden flex flex-col h-full hover:-translate-y-1"
            >
              <div className="relative group aspect-[4/3] bg-navy-950 overflow-hidden border-b border-gold-500/15">
                <SafeImage
                  src={award.imageSrc}
                  slotKey={award.imageSlot}
                  alt={award.title}
                  width={1200}
                  height={900}
                  variant="award"
                  onInspect={() => handleInspectPhoto(award.imageSlot)}
                  inspectLabel={`Inspect ${award.title}`}
                  fallbackLabel={award.title}
                  fallbackSublabel={`${award.year} · ${award.issuer}`}
                  className="w-full h-full object-contain p-2.5 group-hover:scale-105 transition-transform duration-300"
                />
                <span className="pointer-events-none hidden sm:block absolute bottom-2.5 right-2.5 p-1.5 rounded-lg bg-navy-950/85 border border-gold-500/35 text-gold-300 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-3.5 h-3.5" />
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-gold-300 tabular-nums">
                    {award.year} <span aria-hidden="true">·</span> {award.issuer}
                  </p>
                  <h3 className="font-serif text-base font-semibold text-white leading-snug">
                    {award.title}
                  </h3>
                  <p className="text-xs text-ink-100 leading-relaxed pt-1">{award.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleInspectPhoto(award.imageSlot)}
                  className="self-start inline-flex items-center gap-1 min-h-[36px] text-xs font-semibold text-gold-300 hover:text-white transition-colors cursor-pointer"
                >
                  <span>View Certificate</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover/card:translate-x-1"
                  >
                    →
                  </span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <ScrollReveal
          delay={0.06}
          className="mt-8 glass-navy rounded-xl p-5 sm:p-6 grid grid-cols-1 md:grid-cols-[280px_minmax(0,1fr)] lg:grid-cols-[340px_minmax(0,1fr)] xl:grid-cols-[380px_minmax(0,1fr)] gap-6 lg:gap-8 items-center"
        >
          <div className="relative group aspect-[822/668] rounded-lg overflow-hidden border border-gold-500/25 bg-navy-950">
            <SafeImage
              src="/images/gallery-naac.webp"
              slotKey="gallery-naac"
              alt="NAAC Peer Team Cultural Program Felicitation"
              width={822}
              height={668}
              onInspect={() => handleInspectPhoto('gallery-naac')}
              inspectLabel="Inspect NAAC Peer Team Cultural Program Felicitation"
              fallbackLabel="NAAC Peer Team Cultural Program"
              className="w-full h-full object-cover object-[50%_20%] group-hover:scale-105 transition-transform duration-300"
            />
            <span className="pointer-events-none hidden sm:block absolute bottom-2.5 right-2.5 p-1.5 rounded-lg bg-navy-950/85 border border-gold-500/35 text-gold-300 opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="w-3.5 h-3.5" />
            </span>
          </div>

          <div className="min-w-0 space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-gold-500">
              <Award className="w-4 h-4" strokeWidth={1.6} />
              <span>NAAC Peer Team &amp; Institutional Honours</span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-white">
              Institutional Felicitation during NAAC Peer Team Cultural Programme
            </h3>
            <p className="text-sm text-ink-100 leading-relaxed max-w-3xl">
              Recognised for academic governance, institutional quality enhancement, Best Employee
              Award 2024–25, and dedicated service to postgraduate management education at
              Navsahyadri Group of Institutions, Pune.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </SectionReveal>
  );
}
