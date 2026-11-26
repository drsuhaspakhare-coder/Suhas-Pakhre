import type { ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

export const ACADEMIC_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.08,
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
  y = 24,
  duration = 0.5,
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
