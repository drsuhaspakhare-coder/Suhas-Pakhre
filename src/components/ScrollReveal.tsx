import type { ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

export const ACADEMIC_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.04,
} as const;

export const SECTION_VIEWPORT_CONFIG = {
  once: true,
  amount: 0.02,
} as const;

interface ScrollRevealProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
}

export default function ScrollReveal({
  children,
  delay = 0,
  y = 14,
  duration = 0.35,
  className = '',
  ...rest
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration, delay, ease: ACADEMIC_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface SectionRevealProps extends Omit<HTMLMotionProps<'section'>, 'children'> {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
}

export function SectionReveal({
  children,
  delay = 0,
  y = 16,
  duration = 0.42,
  className = '',
  ...rest
}: SectionRevealProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SECTION_VIEWPORT_CONFIG}
      transition={{ duration, delay, ease: ACADEMIC_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.section>
  );
}

export function AnimatedDivider({
  label,
  className = '',
}: {
  label: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.55, ease: ACADEMIC_EASE }}
        style={{ originX: 1 }}
        className="h-px flex-1 bg-gradient-to-r from-transparent via-gold-500/25 to-gold-500/40"
      />
      <motion.span
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.4, delay: 0.1, ease: ACADEMIC_EASE }}
        className="text-xs font-medium uppercase tracking-[0.16em] text-gold-500 text-center"
      >
        {label}
      </motion.span>
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.55, ease: ACADEMIC_EASE }}
        style={{ originX: 0 }}
        className="h-px flex-1 bg-gradient-to-l from-transparent via-gold-500/25 to-gold-500/40"
      />
    </div>
  );
}
