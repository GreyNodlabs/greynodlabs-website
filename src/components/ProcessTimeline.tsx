'use client';

import { useEffect, useRef } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { PROCESS } from '@/content/site';

/** Four connected nodes. Content is plain HTML; Anime.js (lazy) only draws the connector and pulses the nodes. */
export function ProcessTimeline({ steps = PROCESS }: { steps?: readonly { step: string; title: string; text: string }[] } = {}) {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView || reduce || !ref.current) return;
    const root = ref.current;
    let cancelled = false;
    const anims: { revert: () => unknown }[] = [];
    (async () => {
      const { animate, svg, stagger } = await import('animejs');
      if (cancelled) return;
      const line = root.querySelector<SVGGeometryElement>('.proc-line');
      if (line) anims.push(animate(svg.createDrawable(line), { draw: ['0 0', '0 1'], duration: 1600, ease: 'inOutQuad' }));
      anims.push(
        animate(Array.from(root.querySelectorAll('.proc-node')), {
          scale: [0.4, 1],
          opacity: [0, 1],
          delay: stagger(380),
          duration: 700,
          ease: 'outBack',
        }),
      );
    })();
    return () => {
      cancelled = true;
      anims.forEach((a) => a.revert());
    };
  }, [inView, reduce]);

  return (
    <ol ref={ref} className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      <svg aria-hidden="true" className="absolute left-0 top-[7px] hidden h-1 w-full lg:block" preserveAspectRatio="none" viewBox="0 0 100 1">
        <line x1="2" y1="0.5" x2="98" y2="0.5" stroke="rgba(155,134,255,.25)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <line className="proc-line" x1="2" y1="0.5" x2="98" y2="0.5" stroke="#9b86ff" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      {steps.map((p) => (
        <li key={p.step} className="relative">
          <span className="proc-node relative z-10 block size-4 rounded-full bg-violet shadow-[0_0_0_6px_rgba(127,101,255,.2)]" aria-hidden="true" />
          <p className="mt-6 text-4xl font-extrabold tracking-tight text-violet-soft">{p.step}</p>
          <h3 className="mt-2 text-lg font-bold">{p.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-light">{p.text}</p>
        </li>
      ))}
    </ol>
  );
}
