'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Service } from '@/content/types';
import { ServiceIcon } from './Icons';

export function ServicesCarousel({ items, label = 'Services' }: { items: Pick<Service, 'id' | 'slug' | 'cardTitle' | 'summary' | 'icon' | 'hasPage'>[]; label?: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    update();
    const el = ref.current;
    el?.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el?.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [update]);

  const scrollBy = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <div>
      <div className="mb-6 flex justify-end gap-2">
        {([-1, 1] as const).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => scrollBy(d)}
            disabled={d === -1 ? atStart : atEnd}
            aria-label={d === -1 ? `Previous ${label.toLowerCase()}` : `Next ${label.toLowerCase()}`}
            className="grid size-11 place-items-center rounded-full border border-violet-deep/30 bg-white text-violet-deep transition hover:bg-violet-deep hover:text-white disabled:pointer-events-none disabled:opacity-35"
          >
            {d === -1 ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </button>
        ))}
      </div>
      <ul
        ref={ref}
        className="relative -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-8 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label={label}
      >
        {items.map((s) => (
          <li key={s.id} className="w-[84%] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]">
            <Link
              href={s.hasPage ? `/services/${s.slug}` : `/services#${s.slug}`}
              className="card-light group flex h-full flex-col p-7"
            >
              <span className="icon-chip">
                <ServiceIcon name={s.icon} />
              </span>
              <h3 className="mt-6 text-xl font-bold leading-snug tracking-tight">{s.cardTitle}</h3>
              <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted-dark">{s.summary}</p>
              <span className="mt-6 inline-flex size-10 items-center justify-center self-end rounded-full bg-violet/15 text-violet-deep transition group-hover:bg-violet-deep group-hover:text-white">
                <ArrowRight size={17} aria-hidden="true" />
                <span className="sr-only">Learn more about {s.cardTitle}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
