import { useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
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
import ScrollReveal, { ACADEMIC_EASE, AnimatedDivider, SectionReveal, VIEWPORT_CONFIG } from './ScrollReveal';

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
  active,
}: {
  value: number;
  prefix?: string;
  suffix: string;
  active: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!active || hasAnimatedRef.current) return;

    if (prefersReducedMotion) {
      hasAnimatedRef.current = true;
      setCount(value);
      return;
    }

    const controls = animate(0, value, {
      duration: 1.05,
      ease: ACADEMIC_EASE,
      onUpdate: (latest) => {
        setCount(Math.round(latest));
      },
      onComplete: () => {
        hasAnimatedRef.current = true;
        setCount(value);
      },
    });

    return () => {
      controls.stop();
    };
  }, [active, prefersReducedMotion, value]);

  return (
    <span className="tabular-nums">
      {prefix}
      {count.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export default function CareerStats() {
  const sectionContainerRef = useRef<HTMLDivElement>(null);
  const [hasEnteredViewport, setHasEnteredViewport] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionContainerRef,
    offset: ['start 88%', 'end 15%'],
  });

  useEffect(() => {
    if (!hasEnteredViewport && scrollYProgress.get() > 0) {
      setHasEnteredViewport(true);
    }
  }, [hasEnteredViewport, scrollYProgress]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!hasEnteredViewport && latest > 0) {
      setHasEnteredViewport(true);
    }
  });

  return (
    <SectionReveal id="highlights" className="py-12 sm:py-14 lg:py-16 border-t border-gold-500/12">
      <div ref={sectionContainerRef} className="portfolio-container">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-1.5">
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
                className="group glass-navy rounded-xl p-5 sm:p-6 flex items-center gap-4 sm:gap-5 h-full hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-lg bg-navy-900/80 border border-gold-500/25 group-hover:border-gold-500/55 group-hover:scale-105 flex items-center justify-center text-gold-500 group-hover:text-gold-300 shrink-0 transition-all duration-200">
                  <Icon className="w-5 h-5" strokeWidth={1.6} />
                </div>
                <div className="min-w-0">
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                    <AnimatedNumber
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      active={hasEnteredViewport}
                    />
                  </div>
                  <p className="text-sm text-ink-100 mt-1 leading-snug">{stat.label}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <AnimatedDivider
          label="Mentoring, Consultancy & Leadership Record"
          className="mt-10 sm:mt-12 mb-5"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
          {IMPACT_STATS.map((stat, idx) => {
            const Icon = ICONS[stat.icon];
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.46, delay: (idx % 4) * 0.05, ease: ACADEMIC_EASE }}
                className="group glass-navy rounded-xl p-5 flex items-center gap-4 h-full hover:-translate-y-1"
              >
                <div className="w-11 h-11 rounded-lg bg-navy-900/80 border border-gold-500/25 group-hover:border-gold-500/55 group-hover:scale-105 flex items-center justify-center text-gold-500 group-hover:text-gold-300 shrink-0 transition-all duration-200">
                  <Icon className="w-5 h-5" strokeWidth={1.6} />
                </div>
                <div className="min-w-0">
                  <div className="font-serif text-xl sm:text-2xl font-semibold text-white">
                    <AnimatedNumber
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      active={hasEnteredViewport}
                    />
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
