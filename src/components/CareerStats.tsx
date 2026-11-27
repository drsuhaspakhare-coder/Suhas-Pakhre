import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Compass,
  FileText,
  Globe,
  GraduationCap,
  IndianRupee,
  Lightbulb,
  Mic,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import { CAREER_STATS, IMPACT_STATS } from '../data/portfolioData';
import ScrollReveal, { ACADEMIC_EASE, SectionReveal, VIEWPORT_CONFIG } from './ScrollReveal';

const ICONS = {
  Briefcase,
  GraduationCap,
  FileText,
  Lightbulb,
  BookOpen,
  Globe,
  Users,
  UserCheck,
  Mic,
  IndianRupee,
  Building2,
  Compass,
  ShieldCheck,
  Award,
};

function AnimatedNumber({
  value,
  prefix = '',
  suffix,
}: {
  value: number;
  prefix?: string;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setCount(value);
      return;
    }

    let rafId = 0;
    const duration = 750;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setCount(value);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {count.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export default function CareerStats() {
  return (
    <SectionReveal id="highlights" className="py-14 sm:py-16 lg:py-20 border-t border-gold-500/12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-1.5">
          <span className="block text-xs font-medium uppercase tracking-[0.18em] text-gold-500">
            02 · Academic Record
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight text-balance">
            Career <span className="gold-text-gradient">Highlights</span>
          </h2>
          <p className="text-sm text-ink-100">
            Verified milestones across teaching, authorship, student mentoring, consultancy, global
            outreach, and institutional governance
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {CAREER_STATS.map((stat, idx) => {
            const Icon = ICONS[stat.icon];
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.48, delay: idx * 0.05, ease: ACADEMIC_EASE }}
                className="glass-navy rounded-xl p-5 sm:p-6 flex items-center gap-4 sm:gap-5 h-full"
              >
                <div className="w-12 h-12 rounded-lg bg-navy-900/80 border border-gold-500/25 flex items-center justify-center text-gold-500 shrink-0">
                  <Icon className="w-5 h-5" strokeWidth={1.6} />
                </div>
                <div className="min-w-0">
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                    <AnimatedNumber value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                  </div>
                  <p className="text-sm text-ink-100 mt-1 leading-snug">{stat.label}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <ScrollReveal delay={0.05} className="mt-10 sm:mt-12 mb-5 flex items-center gap-4">
          <div className="h-px flex-1 bg-gold-500/15" />
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-gold-500 text-center">
            Mentoring, Consultancy &amp; Leadership Record
          </span>
          <div className="h-px flex-1 bg-gold-500/15" />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {IMPACT_STATS.map((stat, idx) => {
            const Icon = ICONS[stat.icon];
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.46, delay: (idx % 4) * 0.05, ease: ACADEMIC_EASE }}
                className="glass-navy rounded-xl p-5 flex items-center gap-4 h-full"
              >
                <div className="w-11 h-11 rounded-lg bg-navy-900/80 border border-gold-500/25 flex items-center justify-center text-gold-500 shrink-0">
                  <Icon className="w-5 h-5" strokeWidth={1.6} />
                </div>
                <div className="min-w-0">
                  <div className="font-serif text-xl sm:text-2xl font-semibold text-white">
                    <AnimatedNumber value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                  </div>
                  <p className="text-xs sm:text-sm text-ink-100 mt-1 leading-snug">{stat.label}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionReveal>
  );
}
