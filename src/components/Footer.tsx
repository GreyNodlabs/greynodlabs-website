import Link from 'next/link';
import { FOOTER_GROUPS, SITE } from '@/content/site';
import { Logo } from './Logo';
import { SocialIcon } from './Icons';
import { Mascot } from './Mascot';

function Group({ title, links }: { title: string; links: readonly { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="text-sm font-bold text-white">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-sm text-muted-light transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="section-dark angled angled-last relative">
      <div className="container-x relative pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)_1fr]">
          <div>
            <Logo width={120} />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-light">
              Cybersecurity, web development and digital solutions for a safer and smarter digital world.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-muted-light">
              <li><a href={`mailto:${SITE.email}`} className="break-all hover:text-white">{SITE.email}</a></li>
              <li><a href={`mailto:${SITE.emailSecondary}`} className="break-all hover:text-white">{SITE.emailSecondary}</a></li>
              <li><a href={`tel:${SITE.phoneTel}`} className="hover:text-white">{SITE.phoneDisplay}</a></li>
              <li>
                <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {SITE.name}
                  <br />
                  {SITE.addressText}
                </a>
              </li>
            </ul>
          </div>
          <Group title="Quick Links" links={FOOTER_GROUPS.quick} />
          <Group title="Services" links={FOOTER_GROUPS.services} />
          <Group title="Legal" links={FOOTER_GROUPS.legal} />
          <div>
            <h2 className="text-sm font-bold text-white">Follow Us</h2>
            <ul className="mt-4 flex gap-2.5">
              <li>
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${SITE.name} on WhatsApp`}
                  className="grid size-10 place-items-center rounded-full border border-white/15 text-muted-light transition-colors hover:border-violet-soft hover:text-white"
                >
                  <SocialIcon id="whatsapp" />
                </a>
              </li>
              {SITE.socials.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={`${SITE.name} on ${s.label}`}
                    className="grid size-10 place-items-center rounded-full border border-white/15 text-muted-light transition-colors hover:border-violet-soft hover:text-white"
                  >
                    <SocialIcon id={s.id} />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-end gap-1">
              <Mascot size={84} />
              <p className="mb-5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs leading-snug text-violet-pale">
                Stay curious.
                <br />
                Stay secure.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-muted-light sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p className="tracking-[0.2em] uppercase">{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
