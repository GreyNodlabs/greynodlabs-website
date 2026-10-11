import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { getServices } from '@/lib/content';
import { PageHero } from '@/components/PageHero';
import { ServiceIcon } from '@/components/Icons';
import { CtaBand } from '@/components/CtaBand';
import { Reveal } from '@/components/Reveal';
import { ButtonLink } from '@/components/ButtonLink';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbLd } from '@/lib/jsonld';

export const metadata: Metadata = buildMetadata({
  title: 'Cybersecurity and Web Development Services',
  description:
    'Web application security testing, VAPT, API security, internal and external penetration testing, plus web development, Shopify and website maintenance from GreyNod Labs.',
  path: '/services',
  eyebrow: 'Services',
});

export default function ServicesPage() {
  const all = getServices();
  const groups = [
    { id: 'security', title: 'Cybersecurity services', blurb: 'Independent testing that finds real, exploitable weaknesses and explains how to fix them.', items: all.filter((s) => s.category === 'security') },
    { id: 'web', title: 'Web development services', blurb: 'Websites, online stores, maintenance and SEO for businesses.', items: all.filter((s) => s.category === 'web') },
  ];
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])} />
      <PageHero
        eyebrow="Services"
        title="Cybersecurity and development, under one roof"
        description="Cybersecurity testing and website development are equally part of what we do: seven security services and four development services."
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Services' }]}
      >
        <ButtonLink href="/contact" arrow>Get a Security Assessment</ButtonLink>
      </PageHero>

      {groups.map((g, gi) => (
        <section key={g.id} id={g.id} className={`${gi % 2 === 0 ? 'section-light' : 'section-dark'} angled`}>
          <div className="container-x">
            <Reveal>
              <h2 className="h-section">{g.title}</h2>
              <p className="lead mt-3 max-w-2xl">{g.blurb}</p>
            </Reveal>
            <ul className="mt-10 grid gap-5 md:grid-cols-2">
              {g.items.map((s, i) => (
                <li key={s.id} id={s.slug} className="scroll-mt-28">
                  <Reveal delay={i * 0.05} className="h-full">
                    <article className={`${gi % 2 === 0 ? 'card-light' : 'card-dark'} flex h-full flex-col p-7`}>
                      <span className="icon-chip"><ServiceIcon name={s.icon} /></span>
                      <h3 className="mt-5 text-xl font-bold tracking-tight">{s.title}</h3>
                      <p className={`mt-3 text-[0.95rem] leading-relaxed ${gi % 2 === 0 ? 'text-muted-dark' : 'text-muted-light'}`}>{s.summary}</p>
                      {s.audience[0] && (
                        <p className={`mt-3 text-sm ${gi % 2 === 0 ? 'text-muted-dark' : 'text-muted-light'}`}><strong>Best for:</strong> {s.audience[0]}.</p>
                      )}
                      <div className="mt-auto flex flex-wrap gap-3 pt-6">
                        {s.hasPage ? (
                          <Link href={`/services/${s.slug}`} className="btn btn-outline btn-sm">Scope, deliverables and FAQ</Link>
                        ) : (
                          <span className="text-sm text-muted-light">Detailed page coming soon</span>
                        )}
                        <Link href={`/contact?service=${s.slug}`} className="btn btn-primary btn-sm">Enquire</Link>
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <CtaBand />
    </>
  );
}
