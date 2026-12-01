import type { Metadata } from 'next';
import {
  BadgeCheck,
  Briefcase,
  Bug,
  Check,
  ChevronDown,
  Crosshair,
  FileText,
  Globe,
  Hammer,
  Laptop,
  ListChecks,
  Mail,
  MapPin,
  MessageCircle,
  Network,
  ScanSearch,
  Scale,
  ShieldCheck,
  Terminal,
  TrendingUp,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd } from '@/lib/jsonld';
import { SITE } from '@/content/site';
import {
  APPLICATION_STEPS,
  ELIGIBLE_APPLICANTS,
  INTERNSHIP_FAQS,
  INTERNSHIP_ROUTE,
  LEARNING_AREAS,
  LEARNING_NOTE,
  PROGRAMMES,
  WHY_US,
  emailLink,
  whatsappLink,
} from '@/content/internships';
import { PageHero } from '@/components/PageHero';
import { ButtonLink } from '@/components/ButtonLink';
import { ProcessTimeline } from '@/components/ProcessTimeline';
import { Reveal } from '@/components/Reveal';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Cybersecurity Training & Internships',
  description:
    'Explore free cybersecurity internships and professional cybersecurity training programmes at GreyNod Labs. Develop practical skills in ethical hacking, vulnerability assessment and application security through hybrid learning.',
  path: INTERNSHIP_ROUTE,
  eyebrow: 'Training & Internships',
});

const ICONS: Record<string, LucideIcon> = {
  ShieldCheck,
  Network,
  Terminal,
  Bug,
  Globe,
  ScanSearch,
  Crosshair,
  ListChecks,
  Wrench,
  FileText,
  Hammer,
  Users,
  Briefcase,
  Laptop,
  Scale,
  TrendingUp,
};

function Icon({ name }: { name: string }) {
  const I = ICONS[name] ?? ShieldCheck;
  return <I size={22} aria-hidden="true" />;
}

export default function InternshipsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Training & Internships', path: INTERNSHIP_ROUTE },
        ])}
      />

      {/* 01 Hero */}
      <PageHero
        eyebrow="CYBERSECURITY TRAINING & INTERNSHIPS"
        title="Build Your Skills. Secure Your Future."
        description="Develop practical cybersecurity skills through hands-on internships, structured training and professional technical guidance at GreyNod Labs."
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Training & Internships' }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#programmes" arrow>Explore Programmes</ButtonLink>
          <ButtonLink href="#contact" variant="outline">Contact Our Team</ButtonLink>
        </div>
      </PageHero>

      {/* 02 About */}
      <section className="section-light angled" aria-labelledby="about-programmes">
        <div className="container-x grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow">About Our Programmes</p>
            <h2 id="about-programmes" className="h-section mt-3">Learn Beyond the Classroom.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="lead">
              GreyNod Labs provides cybersecurity-focused training and internship opportunities designed to bridge the gap between academic knowledge and practical industry skills.
            </p>
            <p className="lead mt-5">
              Our programmes focus on hands-on learning, security methodologies, technical problem-solving and responsible cybersecurity practices through structured activities and professional guidance.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 03 Programmes */}
      <section id="programmes" className="section-dark angled scroll-mt-24" aria-labelledby="programmes-heading">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Our Programmes</p>
            <h2 id="programmes-heading" className="h-section mt-3">Explore Our Cybersecurity Programmes</h2>
            <p className="lead mt-4 max-w-2xl">
              Choose a learning opportunity that aligns with your interests, academic requirements and professional development goals.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {PROGRAMMES.map((p, i) => (
              <li key={p.key}>
                <Reveal delay={i * 0.06} className="h-full">
                  <article className="card-dark flex h-full flex-col p-7 sm:p-8">
                    <p
                      className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${
                        p.key === 'internship'
                          ? 'border border-transparent bg-violet/20 text-violet-pale'
                          : 'border border-white/20 text-white'
                      }`}
                    >
                      <BadgeCheck size={14} aria-hidden="true" />
                      {p.label}
                    </p>
                    <h3 className="mt-5 text-2xl font-bold tracking-tight">{p.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-light">{p.description}</p>
                    <dl className="mt-6 divide-y divide-white/10 border-y border-white/10 text-sm">
                      {p.details.map((d) => (
                        <div key={d.term} className="flex items-baseline justify-between gap-4 py-3">
                          <dt className="text-muted-light">{d.term}</dt>
                          <dd className="text-right font-semibold text-white">{d.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-auto pt-6">
                      <ButtonLink href={whatsappLink(p.key)} external arrow>Enquire Now</ButtonLink>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04 Areas of learning */}
      <section className="section-light angled" aria-labelledby="areas-heading">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Areas of Learning</p>
            <h2 id="areas-heading" className="h-section mt-3">Develop Practical Cybersecurity Skills</h2>
            <p className="lead mt-4 max-w-2xl">
              Explore essential cybersecurity concepts, tools and methodologies through structured learning and practical activities.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LEARNING_AREAS.map((a, i) => (
              <li key={a.title}>
                <Reveal delay={(i % 3) * 0.05} className="h-full">
                  <div className="card-light flex h-full items-center gap-4 p-5">
                    <span className="icon-chip shrink-0"><Icon name={a.icon} /></span>
                    <h3 className="font-bold leading-snug tracking-tight">{a.title}</h3>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-dark">{LEARNING_NOTE}</p>
        </div>
      </section>

      {/* 05 Why GreyNod Labs */}
      <section className="section-dark angled" aria-labelledby="why-heading">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Why Choose GreyNod Labs?</p>
            <h2 id="why-heading" className="h-section mt-3 max-w-3xl">Learn with a Practical, Industry-Focused Approach</h2>
          </Reveal>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_US.map((w, i) => (
              <li key={w.title}>
                <Reveal delay={(i % 3) * 0.05} className="h-full">
                  <article className="card-dark h-full p-7">
                    <span className="icon-chip"><Icon name={w.icon} /></span>
                    <h3 className="mt-5 text-lg font-bold tracking-tight">{w.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-light">{w.text}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 06 Eligibility */}
      <section className="section-light angled" aria-labelledby="eligibility-heading">
        <div className="container-x grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow">Eligibility</p>
            <h2 id="eligibility-heading" className="h-section mt-3">Who Can Apply?</h2>
            <p className="lead mt-4">
              Our cybersecurity training and internship programmes are designed for students, graduates and aspiring cybersecurity professionals interested in developing practical technical skills.
            </p>
            <p className="mt-6 font-semibold">
              Contact our team for programme-specific eligibility requirements, prerequisites and registration details.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h3 className="text-sm font-bold text-muted-dark">Suitable applicants include:</h3>
            <ul className="mt-4 space-y-3">
              {ELIGIBLE_APPLICANTS.map((e) => (
                <li key={e} className="card-light flex items-start gap-3 p-4 hover:transform-none">
                  <Check size={18} className="mt-0.5 shrink-0 text-violet-deep" aria-hidden="true" />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 07 Application process */}
      <section className="section-dark angled" aria-labelledby="process-heading">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Application Process</p>
            <h2 id="process-heading" className="h-section mt-3">How to Get Started</h2>
          </Reveal>
          <div className="mt-12">
            <ProcessTimeline steps={APPLICATION_STEPS} />
          </div>
        </div>
      </section>

      {/* 08 FAQ */}
      <section className="section-light angled" aria-labelledby="faq-heading">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-heading" className="h-section mt-3">Frequently Asked Questions</h2>
          </Reveal>
          <div className="mt-10 max-w-3xl space-y-3">
            {INTERNSHIP_FAQS.map((f) => (
              <details key={f.q} className="group rounded-xl border border-line-light bg-white p-4 open:shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown size={18} className="shrink-0 text-violet-deep transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-3 leading-relaxed text-muted-dark">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 09 Contact and final CTA */}
      <section id="contact" className="section-dark angled bg-grid scroll-mt-24" aria-labelledby="contact-heading">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Contact</p>
            <h2 id="contact-heading" className="h-section mt-3">Start Your Cybersecurity Journey.</h2>
            <p className="lead mt-4 max-w-2xl">
              Interested in our cybersecurity training or internship programmes? Connect with our team to learn more about eligibility, registration and upcoming opportunities.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            <li>
              <Reveal className="h-full">
                <div className="card-dark flex h-full flex-col p-7">
                  <span className="icon-chip"><MessageCircle size={22} aria-hidden="true" /></span>
                  <h3 className="mt-5 text-lg font-bold">WhatsApp</h3>
                  <p className="mt-2 text-sm text-muted-light">{SITE.phoneDisplay}</p>
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    <ButtonLink href={whatsappLink('internship')} external variant="primary" size="sm">Internship enquiry</ButtonLink>
                    <ButtonLink href={whatsappLink('training')} external variant="outline" size="sm">Training enquiry</ButtonLink>
                  </div>
                </div>
              </Reveal>
            </li>
            <li>
              <Reveal delay={0.05} className="h-full">
                <div className="card-dark flex h-full flex-col p-7">
                  <span className="icon-chip"><Mail size={22} aria-hidden="true" /></span>
                  <h3 className="mt-5 text-lg font-bold">Email</h3>
                  <p className="mt-2 break-all text-sm text-muted-light">{SITE.email}</p>
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    <a href={emailLink('internship')} className="btn btn-primary btn-sm">Internship enquiry</a>
                    <a href={emailLink('training')} className="btn btn-outline btn-sm">Training enquiry</a>
                  </div>
                </div>
              </Reveal>
            </li>
            <li>
              <Reveal delay={0.1} className="h-full">
                <div className="card-dark flex h-full flex-col p-7">
                  <span className="icon-chip"><ShieldCheck size={22} aria-hidden="true" /></span>
                  <h3 className="mt-5 text-lg font-bold">Contact page</h3>
                  <p className="mt-2 text-sm text-muted-light">Send us your details through the website contact page.</p>
                  <div className="mt-auto pt-6">
                    <ButtonLink href="/contact" variant="outline" size="sm">Open contact page</ButtonLink>
                  </div>
                </div>
              </Reveal>
            </li>
            <li>
              <Reveal delay={0.15} className="h-full">
                <div className="card-dark flex h-full flex-col p-7">
                  <span className="icon-chip"><MapPin size={22} aria-hidden="true" /></span>
                  <h3 className="mt-5 text-lg font-bold">Visit us</h3>
                  <p className="mt-2 text-sm text-muted-light">
                    {SITE.name}
                    <br />
                    {SITE.addressText}
                  </p>
                  <div className="mt-auto pt-6">
                    <ButtonLink href={SITE.mapsUrl} external variant="outline" size="sm">Get directions</ButtonLink>
                  </div>
                </div>
              </Reveal>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
