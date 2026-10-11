import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowRight, ClipboardList, Globe, Mail } from 'lucide-react';
import { SITE } from '@/content/site';
import { buildMetadata } from '@/lib/seo';
import { SocialIcon } from '@/components/Icons';

export const metadata: Metadata = buildMetadata({
  absoluteTitle: 'GreyNod Labs | Connect With Us',
  description: 'Connect with GreyNod Labs for cybersecurity, VAPT, website development and e-commerce services.',
  path: '/connect',
  image: SITE.defaultOgImage,
  imageAlt: 'GreyNod Labs: Secure today. Protect tomorrow.',
});

interface Row {
  label: string;
  hint: string;
  href: string;
  external: boolean;
  icon: React.ReactNode;
  /** Icon-container tint: WhatsApp gets a restrained green accent, everything else violet. */
  tone: 'green' | 'violet';
  aria: string;
}

const ROWS: Row[] = [
  { label: 'WhatsApp', hint: SITE.phoneDisplay, href: SITE.whatsappUrl, external: true, tone: 'green', icon: <SocialIcon id="whatsapp" />, aria: `Chat with GreyNod Labs on WhatsApp, ${SITE.phoneDisplay}` },
  { label: 'Visit Our Website', hint: 'greynodlabs.com', href: 'https://greynodlabs.com/', external: true, tone: 'violet', icon: <Globe size={19} aria-hidden="true" />, aria: 'Visit the GreyNod Labs website, greynodlabs.com' },
  // Uses the existing contact page/form; a dedicated quote form may be added later.
  { label: 'Request a Quote', hint: 'Tell us about your project', href: '/contact', external: false, tone: 'violet', icon: <ClipboardList size={19} aria-hidden="true" />, aria: 'Request a quote from GreyNod Labs' },
  { label: 'Email Us', hint: SITE.email, href: `mailto:${SITE.email}`, external: false, tone: 'violet', icon: <Mail size={19} aria-hidden="true" />, aria: `Email GreyNod Labs at ${SITE.email}` },
];

/** Lightweight layered mountain silhouette (decorative). */
function Mountains({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 400 160" preserveAspectRatio="none" className={className}>
      <defs>
        <linearGradient id="mt-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f2763" />
          <stop offset="1" stopColor="#0c0d14" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="mt-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d1943" />
          <stop offset="1" stopColor="#0c0d14" />
        </linearGradient>
      </defs>
      <polygon points="0,160 0,92 38,70 70,98 118,48 160,92 205,60 250,100 296,44 342,88 400,58 400,160" fill="url(#mt-back)" />
      <polygon points="0,160 0,122 52,96 96,124 150,84 204,126 262,92 318,128 366,100 400,118 400,160" fill="url(#mt-front)" />
      <polyline points="0,122 52,96 96,124 150,84 204,126 262,92 318,128 366,100 400,118" fill="none" stroke="rgba(155,134,255,.4)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

const rowCls =
  'group flex items-center gap-4 px-4 py-4 transition-colors duration-200 hover:bg-white/[.05] active:bg-white/[.09] focus-visible:bg-white/[.06] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-violet-soft sm:px-5';

export default function ConnectPage() {
  return (
    <div className="relative min-h-dvh bg-ink sm:px-4 sm:py-8">
      <div className="relative mx-auto flex min-h-dvh w-full max-w-[460px] flex-col overflow-hidden border-white/10 bg-[#0e0f18] sm:min-h-0 sm:rounded-[2rem] sm:border sm:shadow-[0_40px_120px_-40px_rgba(108,79,255,.45)] max-sm:border-x">
        <div className="stars pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

        {/* HERO */}
        <header className="relative overflow-hidden px-5 pb-6 pt-7">
          <p aria-hidden="true" className="absolute left-5 top-6 -rotate-6 font-light italic tracking-wide text-violet-pale/90 [font-size:clamp(1.05rem,5vw,1.35rem)]">
            Let&apos;s Connect
          </p>
          <p aria-hidden="true" className="absolute right-5 top-6 text-right text-[0.6rem] font-semibold uppercase leading-[1.6] tracking-[0.28em] text-muted-light">
            Secure<br />Assess<br />Advance
          </p>

          <div className="relative mx-auto mt-10 grid w-44 place-items-center sm:w-48">
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 size-[135%] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(circle, rgba(127,101,255,.38), rgba(127,101,255,.1) 45%, transparent 70%)' }} />
            <Image src={SITE.mark} alt="GreyNod Labs logo" width={635} height={687} priority className="relative h-auto w-full drop-shadow-[0_18px_40px_rgba(127,101,255,.35)]" />
          </div>

          <Mountains className="pointer-events-none relative -mx-5 mt-5 block h-20 w-[calc(100%+2.5rem)]" />

          <div className="relative mt-3 text-center">
            <h1 className="text-[1.9rem] font-extrabold tracking-tight">{SITE.name}</h1>
            <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-violet-soft">{SITE.tagline}</p>
          </div>
        </header>

        <div className="relative flex-1 px-5 pb-6">
          <p className="mx-auto max-w-xs text-center text-[0.95rem] leading-relaxed text-muted-light">{SITE.shortDescription}</p>

          {/* CONTACT PANEL */}
          <nav aria-label="Contact GreyNod Labs" className="relative mt-7 rounded-[1.5rem] border border-violet/45 bg-[#12131d]/90 shadow-[0_0_44px_-14px_rgba(127,101,255,.55)]">
            <ul className="divide-y divide-white/10 overflow-hidden rounded-[1.5rem]">
              {ROWS.map((r) => (
                <li key={r.label}>
                  <a href={r.href} aria-label={r.aria} className={rowCls} {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    <span
                      className={`grid size-11 shrink-0 place-items-center rounded-xl border ${
                        r.tone === 'green'
                          ? 'border-[#25d366]/35 bg-[#25d366]/12 text-[#4ae38a]'
                          : 'border-violet/35 bg-violet/15 text-violet-pale'
                      }`}
                    >
                      {r.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold leading-snug">{r.label}</span>
                      <span className="block break-words text-sm text-muted-light">{r.hint}</span>
                    </span>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-violet/40 text-violet-pale transition group-hover:border-violet-soft group-hover:bg-violet/25 group-hover:text-white" aria-hidden="true">
                      <ArrowRight size={15} />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* SOCIAL */}
          <section aria-labelledby="follow-title" className="relative mt-9">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent to-white/20" />
              <h2 id="follow-title" className="text-[0.68rem] font-bold uppercase tracking-[0.3em] text-muted-light">Follow us</h2>
              <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent to-white/20" />
            </div>
            <ul className="mt-5 flex justify-center gap-6">
              {SITE.socials.map((s) => (
                <li key={s.id}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer me" aria-label={`${SITE.name} on ${s.label}`} className="group flex w-20 flex-col items-center gap-2 rounded-xl py-1 focus-visible:outline-2 focus-visible:outline-violet-soft">
                    <span className="grid size-12 place-items-center rounded-full border border-white/15 bg-white/[.04] text-violet-pale transition group-hover:border-violet-soft group-hover:bg-violet/20 group-hover:text-white group-active:scale-95">
                      <SocialIcon id={s.id} />
                    </span>
                    <span className="text-xs text-muted-light group-hover:text-white">{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* FOOTER over the lower mountain artwork */}
        <footer className="relative mt-4 overflow-hidden px-5 pb-6 pt-14 text-center">
          <Mountains className="pointer-events-none absolute inset-x-0 bottom-0 h-full w-full opacity-80" />
          <div className="relative">
            <p className="font-bold">{SITE.name}</p>
            <p className="mt-1 text-[0.68rem] uppercase tracking-[0.25em] text-violet-soft">{SITE.tagline}</p>
            <p className="mt-3 text-xs text-muted-light">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
