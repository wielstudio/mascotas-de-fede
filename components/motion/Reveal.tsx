'use client';

import { type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const REVEAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const TACTILE_EASE: [number, number, number, number] = [0.34, 1.3, 0.64, 1];

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/** Aparición suave al entrar en pantalla (respeta prefers-reduced-motion). */
export function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay, ease: REVEAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
