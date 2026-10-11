'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: 'div' | 'li' | 'section' | 'article';
}

/** Scroll-reveal wrapper. Content is always in the server HTML; <noscript> CSS in the layout un-hides it. */
export function Reveal({ children, delay = 0, y = 24, className, as = 'div' }: RevealProps) {
  const Comp = motion[as];
  // Reduced motion is handled in CSS (globals.css) so server and client markup always match.
  return (
    <Comp
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Comp>
  );
}
