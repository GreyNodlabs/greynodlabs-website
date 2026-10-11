import { Check, Infinity as InfinityIcon, ShieldCheck, Users } from 'lucide-react';
import { ButtonLink } from './ButtonLink';
import { HeroVisual } from './HeroVisual';
import { SITE } from '@/content/site';

const CHECKS = ['Manual + Automated Testing', 'Verified Findings', 'Custom Websites & Stores'];
const PRINCIPLES = [
  { icon: ShieldCheck, label: 'Security + Dev', sub: 'Both under one roof' },
  { icon: InfinityIcon, label: 'Always learning', sub: 'Continuous improvement' },
  { icon: Users, label: 'Client focus', sub: 'Your goals first' },
];

export function Hero() {
  return (
    <section className="section-dark angled-first relative overflow-hidden pb-[calc(var(--cut)+3rem)] pt-[calc(var(--header-h)+2.5rem)]" aria-labelledby="hero-title">
      <div className="stars pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
        <div>
          <p className="eyebrow">GreyNod Labs</p>
          <h1 id="hero-title" className="display mt-5 text-[clamp(2.9rem,7.4vw,5.6rem)] uppercase">
            <span className="block">Secure</span>
            <span className="block">Today.</span>
            <span className="block text-violet-soft">Protect</span>
            <span className="block">Tomorrow.</span>
          </h1>
          <p className="lead mt-7 max-w-md text-[#c9cadb]">
            Cybersecurity testing and website development for businesses: we assess and help fix security
            vulnerabilities, and we build, maintain and optimise websites and online stores.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact" arrow>
              Get a Security Assessment
            </ButtonLink>
            <ButtonLink href="/services" variant="ghost">
              Explore Services
            </ButtonLink>
            <ButtonLink href="/about#founders" variant="outline">
              Meet Our Founders
            </ButtonLink>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-light">
            {CHECKS.map((c) => (
              <li key={c} className="flex items-center gap-1.5">
                <Check size={15} className="text-violet-soft" aria-hidden="true" /> {c}
              </li>
            ))}
          </ul>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-5 border-t border-white/10 pt-7">
            {PRINCIPLES.map(({ icon: I, label, sub }) => (
              <div key={label}>
                <dt className="flex items-center gap-2 text-sm font-bold text-white sm:text-base">
                  <I size={18} className="shrink-0 text-violet-soft" aria-hidden="true" />
                  {label}
                </dt>
                <dd className="mt-1 text-xs text-muted-light">{sub}</dd>
              </div>
            ))}
          </dl>
        </div>

        <HeroVisual />
      </div>

      <p className="container-x relative mt-8 hidden justify-end text-xs uppercase tracking-[0.25em] text-muted-light lg:flex">
        {SITE.tagline}
      </p>
    </section>
  );
}
