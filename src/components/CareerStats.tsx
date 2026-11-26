import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  BookOpen,
  Briefcase,
  FileText,
  Globe,
  GraduationCap,
  Lightbulb,
} from 'lucide-react';
import { CAREER_STATS } from '../data/portfolioData';
import ScrollReveal, { ACADEMIC_EASE, VIEWPORT_CONFIG } from './ScrollReveal';

const ICONS = {
  Briefcase,
  GraduationCap,
  FileText,
  Lightbulb,
  BookOpen,
  Globe,
};

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 750;
    const stepTime = Math.max(25, Math.floor(duration / Math.max(1, value)));
    const timer = window.setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= value) {
        window.clearInterval(timer);
      }
    }, stepTime);
    return () => window.clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function CareerStats() {
  return (
    <section id="highlights" className="py-14 sm:py-16 lg:py-20 border-t border-gold-500/12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-1.5">
          <span className="block text-xs font-medium uppercase tracking-[0.18em] text-gold-500">
            02 · Academic Record
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight text-balance">
            Career <span className="gold-text-gradient">Highlights</span>
          </h2>
          <p className="text-sm text-ink-100">
            Verified milestones across teaching, authorship, scholarly publications, and intellectual
            property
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
                    <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-sm text-ink-100 mt-1 leading-snug">{stat.label}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
