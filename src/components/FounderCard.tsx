import Image from 'next/image';
import Link from 'next/link';
import type { Founder } from '@/content/types';
import { SocialIcon } from './Icons';

const initials = (name: string) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join('');

/**
 * Founder card. Shows name, title, photo (initials avatar until one is supplied), and
 * qualifications / certifications / bio only when they exist. Links to a profile page only when a bio exists.
 */
export function FounderCard({ founder, compact = false, variant = 'light' }: { founder: Founder; compact?: boolean; variant?: 'light' | 'dark' }) {
  const host = (url: string) => new URL(url).hostname.replace('www.', '').split('.')[0];
  const hasProfile = founder.bio.length > 0;
  if (variant === 'dark') return <DarkFounderCard founder={founder} compact={compact} host={host} hasProfile={hasProfile} />;
  return (
    <article id={founder.slug} className="card-light flex flex-col gap-5 p-6 sm:flex-row sm:items-start">
      {founder.portrait ? (
        <Image
          src={founder.portrait.src}
          alt={founder.portrait.alt}
          width={founder.portrait.width}
          height={founder.portrait.height}
          className="size-24 shrink-0 rounded-2xl object-cover"
        />
      ) : (
        <span className="grid size-24 shrink-0 place-items-center rounded-2xl bg-violet/15 text-2xl font-extrabold text-violet-deep" aria-hidden="true">
          {initials(founder.name)}
        </span>
      )}
      <div>
        <h3 className="text-xl font-bold">
          {hasProfile ? (
            <Link href={`/founders/${founder.slug}`} className="hover:text-violet-deep">{founder.name}</Link>
          ) : (
            founder.name
          )}
        </h3>
        <p className="text-sm font-semibold text-violet-deep">{founder.role}</p>
        {!compact && founder.bio[0] && <p className="mt-3 text-sm leading-relaxed text-muted-dark">{founder.bio[0]}</p>}
        <Credentials founder={founder} tone="light" />
        {founder.links.length > 0 && (
          <ul className="mt-4 flex gap-2">
            {founder.links.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noopener noreferrer me" aria-label={`${founder.name} on ${l.label}`} className="grid size-9 place-items-center rounded-full bg-violet/12 text-violet-deep hover:bg-violet-deep hover:text-white">
                  <SocialIcon id={host(l.url)} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

/** Premium dark card used on the About page. Photo, qualifications, certifications and bio render only when supplied. */
function DarkFounderCard({ founder, compact, host, hasProfile }: { founder: Founder; compact: boolean; host: (u: string) => string; hasProfile: boolean }) {
  return (
    <article
      id={founder.slug}
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#171821] bg-gradient-to-b from-white/[.05] to-white/[.01] p-7 shadow-[0_24px_60px_-30px_rgba(0,0,0,.8)] transition duration-300 hover:-translate-y-1 hover:border-violet/45 hover:shadow-[0_28px_70px_-28px_rgba(108,79,255,.45)] sm:p-8"
    >
      <span aria-hidden="true" className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-soft/70 to-transparent" />
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        {founder.portrait ? (
          <Image
            src={founder.portrait.src}
            alt={founder.portrait.alt}
            width={founder.portrait.width}
            height={founder.portrait.height}
            className="size-24 shrink-0 rounded-full object-cover ring-2 ring-violet/40 ring-offset-4 ring-offset-ink-2 sm:size-28"
          />
        ) : (
          <span
            aria-hidden="true"
            className="grid size-24 shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(155,134,255,.55),rgba(60,40,140,.55)_60%,rgba(20,18,40,.9))] text-3xl font-extrabold tracking-tight text-white ring-2 ring-violet/40 ring-offset-4 ring-offset-ink-2 sm:size-28"
          >
            {initials(founder.name)}
          </span>
        )}
        <div className="min-w-0">
          <h3 className="text-2xl font-bold tracking-tight text-white">
            {hasProfile ? <Link href={`/founders/${founder.slug}`} className="hover:text-violet-pale">{founder.name}</Link> : founder.name}
          </h3>
          <p className="mt-1.5 text-[0.95rem] font-semibold text-violet-soft">{founder.role}</p>
        </div>
      </div>

      {!compact && founder.bio[0] && <p className="mt-6 text-sm leading-relaxed text-muted-light">{founder.bio[0]}</p>}
      <Credentials founder={founder} tone="dark" />
      {founder.links.length > 0 && (
        <ul className="mt-5 flex gap-2">
          {founder.links.map((l) => (
            <li key={l.url}>
              <a href={l.url} target="_blank" rel="noopener noreferrer me" aria-label={`${founder.name} on ${l.label}`} className="grid size-10 place-items-center rounded-full border border-white/15 text-muted-light transition hover:border-violet-soft hover:text-white">
                <SocialIcon id={host(l.url)} />
              </a>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

/** Education, certifications and focus areas as compact labelled groups. Each group renders only when supplied. */
function Credentials({ founder, tone }: { founder: Founder; tone: 'light' | 'dark' }) {
  const dark = tone === 'dark';
  const groups = [
    { label: 'Education', items: founder.qualifications.map((q) => q.title) },
    { label: 'Certifications', items: founder.certifications.map((q) => q.title) },
    { label: 'Focus', items: founder.skills ?? [] },
  ].filter((g) => g.items.length > 0);
  if (groups.length === 0) return null;
  return (
    <dl className={`mt-5 space-y-3.5 border-t pt-5 ${dark ? 'border-white/10' : 'border-line-light'}`}>
      {groups.map((g) => (
        <div key={g.label}>
          <dt className={`text-[0.7rem] font-bold uppercase tracking-wider ${dark ? 'text-violet-soft' : 'text-violet-deep'}`}>{g.label}</dt>
          <dd className="mt-1.5">
            <ul className="flex flex-wrap gap-2">
              {g.items.map((t) => (
                <li key={t} className={`rounded-full border px-3 py-1 text-[0.78rem] leading-snug ${dark ? 'border-white/12 bg-white/5 text-violet-pale' : 'border-violet/25 bg-violet/10 text-violet-deep'}`}>{t}</li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
