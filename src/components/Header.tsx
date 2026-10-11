'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NAV } from '@/content/site';
import { Logo } from './Logo';

export function Header() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  // Menu is "open for" a specific path, so navigating closes it without an effect.
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;
  const setOpen = (v: boolean | ((o: boolean) => boolean)) => setOpenFor((cur) => ((typeof v === 'function' ? v(cur === pathname) : v) ? pathname : null));

  // Mark hydration complete and replay a menu tap that happened before React was ready (see layout.tsx).
  useEffect(() => {
    const w = window as unknown as { __gnReady?: boolean; __gnEarlyTap?: boolean };
    w.__gnReady = true;
    if (w.__gnEarlyTap) {
      w.__gnEarlyTap = false;
      buttonRef.current?.click();
    }
  }, []);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 16);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const button = buttonRef.current;
    const close = () => setOpenFor(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close();
        button?.focus(); // return focus to the toggle
        return;
      }
      if (e.key !== 'Tab') return;
      // Keep Tab inside the open menu (toggle button + menu links).
      const items = [button, ...(menuRef.current?.querySelectorAll<HTMLElement>('a[href]') ?? [])].filter(Boolean) as HTMLElement[];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    // Move focus to the first link once the menu has mounted.
    const t = setTimeout(() => menuRef.current?.querySelector<HTMLElement>('a[href]')?.focus(), 30);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,border-color,backdrop-filter] duration-300 ${
        scrolled || open ? 'border-b border-white/10 bg-ink/80 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-3 sm:gap-6">
        <Logo priority width={104} />

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-9">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={`relative py-2 text-sm font-medium transition-colors hover:text-white ${
                    isActive(item.href) ? 'text-white' : 'text-muted-light'
                  }`}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded bg-violet"
                      transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {/* The wrapper (not the .btn itself) carries `hidden`: .btn is unlayered CSS and would override Tailwind's display utilities. Below 34rem the CTA lives in the mobile menu instead. */}
          <div className="hidden min-[34rem]:block">
            <Link href="/contact" className="btn btn-outline btn-sm whitespace-nowrap" style={{ minHeight: "2.75rem" }}>
              Request a Consultation <ArrowRight size={15} className="arrow" aria-hidden="true" />
            </Link>
          </div>
          <button
            ref={buttonRef}
            type="button"
            data-menu-toggle
            className="grid size-11 shrink-0 touch-manipulation place-items-center rounded-full border border-white/15 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            className="fixed inset-x-0 top-[var(--header-h)] bottom-0 z-40 overflow-y-auto bg-ink/95 backdrop-blur-xl md:hidden"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <nav aria-label="Mobile" className="container-x py-8">
              <ul className="space-y-1">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? 'page' : undefined}
                      className={`block rounded-xl px-3 py-4 text-2xl font-bold tracking-tight ${
                        isActive(item.href) ? 'text-violet-soft' : 'text-white'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn btn-primary mt-8 w-full">
                Request a Consultation <ArrowRight size={16} className="arrow" aria-hidden="true" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
