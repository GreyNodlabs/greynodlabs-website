import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { SITE, VALUES } from '@/content/site';
import { getFounders } from '@/lib/content';
import { PageHero } from '@/components/PageHero';
import { FounderCard } from '@/components/FounderCard';
import { ValueIcon } from '@/components/Icons';
import { Reveal } from '@/components/Reveal';
import { CtaBand } from '@/components/CtaBand';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbLd, personLd } from '@/lib/jsonld';

export const metadata: Metadata = buildMetadata({
  title: 'About Us',
  description: 'GreyNod Labs offers cybersecurity services and website development from Balussery, Kerala, India. Meet the co-founders, Vishnu Prasad and Abhinav.',
  path: '/about',
  eyebrow: 'About',
});

const PRINCIPLES = [
  { title: 'Practical security', text: 'Security testing combines manual verification with automated tools, and reports explain impact and how to fix issues.' },
  { title: 'Well-built websites', text: 'We build and maintain websites and online stores that are clear, fast and easy to manage.' },
  { title: 'Clear communication', text: 'Plain-language reports, quotations and updates, whether the work is security or development.' },
  { title: 'Responsible work', text: 'We test only with written authorisation and treat client information as confidential.' },
];

export default function AboutPage() {
  const founders = getFounders();
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]), ...founders.map(personLd)]} />
      <PageHero
        eyebrow="About us"
        title="More than just a company"
        description="GreyNod Labs offers cybersecurity testing and website development, helping businesses build secure and effective digital solutions."
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'About' }]}
      />

      <section className="section-light angled">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Our story</p>
            <h2 className="h-section mt-3">Cybersecurity and development, with a practical approach</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="prose-gn">
              <p>GreyNod Labs is a business based in Balussery, Kerala, India. We offer cybersecurity services, including VAPT and security testing, and development services, including websites, e-commerce and Shopify stores, maintenance and SEO.</p>
              <p>Both sides of the business share the same aim: practical, clearly explained work that helps businesses stay secure and grow online.</p>
              <h2>Our mission</h2>
              <p>To help businesses secure today and protect tomorrow with practical security testing, clear communication and well-built digital products.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-dark angled">
        <div className="container-x">
          <h2 className="h-section">How we work</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="card-dark h-full p-6">
                    <h3 className="font-bold">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-light">{p.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-light angled" aria-labelledby="values-title">
        <div className="container-x">
          <h2 id="values-title" className="h-section">Our values</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {VALUES.map((v) => (
              <li key={v.title} className="card-light p-5">
                <span className="icon-chip"><ValueIcon name={v.icon} /></span>
                <p className="mt-4 font-bold">{v.title}</p>
                <p className="mt-1 text-sm text-muted-dark">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="founders" className="section-charcoal angled" aria-labelledby="founders-title" style={{ paddingTop: 'calc(var(--cut) + 3.5rem)', paddingBottom: 'calc(var(--cut) + 3rem)' }}>
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Leadership</p>
            <h2 id="founders-title" className="h-section mt-3">Meet the founders</h2>
          </Reveal>
          <ul className="mt-8 grid items-stretch gap-5 md:grid-cols-2">
            {founders.map((f, i) => (
              <li key={f.id} className="flex">
                <Reveal delay={i * 0.08} className="h-full w-full">
                  <FounderCard founder={f} variant="dark" />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title={`Work with ${SITE.name}`} />
    </>
  );
}
