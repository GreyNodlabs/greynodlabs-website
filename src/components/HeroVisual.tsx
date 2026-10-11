'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { Mascot } from './Mascot';
import { SITE } from '@/content/site';

/**
 * Hero artwork: the genuine GreyNod mark floating over a rocky ground scene, an orbit of
 * technical SVG lines (Anime.js, loaded lazily) and the page-mascot.
 * - Motion owns the logo (pointer parallax + float). Anime.js owns the orbit SVG only.
 * - Everything decorative is aria-hidden; reduced-motion disables parallax and Anime.js.
 */
export function HeroVisual() {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18 });
  const sy = useSpring(my, { stiffness: 80, damping: 18 });
  const x = useTransform(sx, (v) => v * 22);
  const y = useTransform(sy, (v) => v * 16);
  const rotate = useTransform(sx, (v) => v * 4);

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduce, mx, my]);

  useEffect(() => {
    if (reduce || !rootRef.current) return;
    const root = rootRef.current;
    let cancelled = false;
    const anims: { revert: () => unknown }[] = [];
    (async () => {
      const { animate, stagger } = await import('animejs');
      if (cancelled) return;
      const nodes = root.querySelectorAll('.orbit-node');
      if (nodes.length) {
        anims.push(
          animate(Array.from(nodes), {
            opacity: [0.35, 1],
            duration: 1800,
            delay: stagger(350),
            loop: true,
            alternate: true,
            ease: 'inOutSine',
          }),
        );
      }
    })();
    return () => {
      cancelled = true;
      anims.forEach((a) => a.revert());
    };
  }, [reduce]);

  return (
    <div ref={rootRef} className="relative mx-auto aspect-[1/1.02] w-full max-w-[560px] select-none" aria-hidden={false}>
      <div aria-hidden="true" className="stars absolute inset-0 opacity-80" />

      {/* decorative nodes (Anime.js pulse). The circular orbit outline and its arcs were removed (Change #09). */}
      <svg aria-hidden="true" viewBox="0 0 500 500" className="absolute inset-0 size-full" fill="none">
        <circle className="orbit-node" cx="420" cy="120" r="5" fill="#9b86ff" />
        <circle className="orbit-node" cx="70" cy="330" r="4" fill="#cfc6ff" />
        <circle className="orbit-node" cx="440" cy="330" r="3.5" fill="#7f65ff" />
      </svg>

      {/* logo */}
      <motion.div
        className="absolute left-[11%] top-[6%] w-[62%]"
        style={{ x, y, rotate }}
      >
        <div className="float-slow">
          <Image
            src={SITE.mark}
            alt="GreyNod Labs logo mark"
            width={635}
            height={687}
            priority
            sizes="(min-width:1024px) 350px, 62vw"
            className="h-auto w-full drop-shadow-[0_30px_60px_rgba(127,101,255,.35)]"
          />
        </div>
      </motion.div>

      {/* rocks */}
      <svg aria-hidden="true" viewBox="0 0 560 220" preserveAspectRatio="none" className="absolute inset-x-[-8%] bottom-0 h-[34%] w-[116%]" style={{ maskImage: 'linear-gradient(to right, transparent, #000 18%, #000 82%, transparent)', WebkitMaskImage: 'linear-gradient(to right, transparent, #000 18%, #000 82%, transparent)' }}>
        <defs>
          <linearGradient id="rock1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a2548" />
            <stop offset="1" stopColor="#0c0d14" />
          </linearGradient>
          <linearGradient id="rock2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3b3270" />
            <stop offset="1" stopColor="#12101f" />
          </linearGradient>
        </defs>
        <polygon points="0,220 0,120 70,92 130,128 200,70 270,118 340,84 420,124 490,78 560,110 560,220" fill="url(#rock1)" />
        <polygon points="0,220 60,150 150,170 230,132 330,168 420,142 500,170 560,150 560,220" fill="url(#rock2)" opacity=".95" />
        <polyline points="0,120 70,92 130,128 200,70 270,118 340,84 420,124 490,78 560,110" fill="none" stroke="rgba(155,134,255,.45)" strokeWidth="1.5" />
      </svg>

      {/* mascot (lower right) with a soft violet ground shadow */}
      <div className="absolute bottom-[9%] right-[1%] z-10 flex origin-bottom-right scale-[.78] items-end sm:scale-100">
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -bottom-2 left-1/2 h-5 w-[78%] -translate-x-1/2 rounded-[50%] blur-md"
            style={{ background: 'radial-gradient(ellipse at center, rgba(127,101,255,.65), rgba(127,101,255,0) 72%)' }}
          />
          <Mascot size={150} />
        </div>
      </div>
      <motion.p
        className="absolute bottom-[44%] right-[1%] z-10 max-w-[9.5rem] rounded-2xl border border-white/12 bg-ink/70 px-4 py-3 text-[0.8rem] leading-snug text-white shadow-lg backdrop-blur"
        initial={{ opacity: 0, y: 8, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 1.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        Hey there!
        <br />
        Let&apos;s make the internet safer. <span aria-hidden="true">👋</span>
      </motion.p>
    </div>
  );
}
