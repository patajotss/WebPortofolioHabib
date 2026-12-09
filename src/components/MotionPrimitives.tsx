'use client';

import {
  domAnimation,
  LazyMotion,
  MotionConfig,
  useReducedMotion,
} from 'motion/react';
import * as m from 'motion/react-m';
import type { ReactNode } from 'react';

export function PageMotion({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}

export function ScrollSection({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();

  return (
    <m.div
      initial={false}
      whileInView={reduced === false ? { y: [5, 0] } : undefined}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
    >
      {children}
    </m.div>
  );
}

export function PressableCard({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className: string;
  id: string;
}) {
  const reduced = useReducedMotion();

  return (
    <m.article
      id={id}
      className={className}
      whileHover={reduced === false ? { y: -3 } : undefined}
      transition={{ duration: 0.16, ease: 'easeOut' }}
    >
      {children}
    </m.article>
  );
}
