import type { Metadata } from 'next';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE, VALUES } from '@/content/site';
import { buildMetadata } from '@/lib/seo';
import { getEnquiryGroups, getFeaturedArticles, getFeaturedProjects, getFeaturedServices, getFounders } from '@/lib/content';
import { Hero } from '@/components/Hero';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { ServicesCarousel } from '@/components/ServicesCarousel';
import { ProcessTimeline } from '@/components/ProcessTimeline';
import { ProjectCard } from '@/components/ProjectCard';
import { ArticleCard } from '@/components/ArticleCard';
import { ContactForm } from '@/components/ContactForm';
import { ButtonLink } from '@/components/ButtonLink';
import { ValueIcon } from '@/components/Icons';
import { FounderCard } from '@/components/FounderCard';
import { Mascot } from '@/components/Mascot';

export const metadata: Metadata = buildMetadata({
  description: SITE.description,
  path: '/',
  imageAlt: 'GreyNod Labs: Secure today. Protect tomorrow.',
});

export default function HomePage() {
  const services = getFeaturedServices();
  const securityServices = services.filter((s) => s.category === 'security');
  const webServices = services.filter((s) => s.category === 'web');
  const groups = getEnquiryGroups();
  const projects = getFeaturedProjects();
  const articles = getFeaturedArticles();
  const founders = getFounders();

  return (
    <>
      <Hero />

      {/* WHAT WE DO */}
      <section id="services" className="section-light angled" aria-labelledby="services-title">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">What we do</p>
            <h2 id="services-title" className="h-section mt-3 max-w-2xl">
              Cybersecurity and Development, Under One Roof
            </h2>
            <p className="lead mt-4 max-w-2xl">
              Security testing to find and reduce risk, and website and e-commerce development to build, maintain and
              grow your online presence.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8">
            <h3 className="text-lg font-bold text-violet-deep">Cybersecurity</h3>
            <ServicesCarousel items={securityServices} label="Cybersecurity services" />
          </Reveal>
          <Reveal delay={0.1} className="-mt-2">
            <h3 className="text-lg font-bold text-violet-deep">Website Development &amp; Digital Services</h3>
            <ServicesCarousel items={webServices} label="Development services" />
          </Reveal>
          <div className="mt-2">
            <ButtonLink href="/services" variant="outline" arrow>
              All services, including web development
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section id="approach" className="section-dark angled bg-grid" aria-labelledby="approach-title">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">Our approach</p>
            <h2 id="approach-title" className="h-section mt-3">
              A Simple Process, From First Chat to Delivery
            </h2>
            <p className="lead mt-4">
              A clear and collaborative approach, whether you need a security assessment or a website or store built
              and improved.
            </p>
            <div className="mt-7">
              <ButtonLink href="/vapt-scope" variant="outline" arrow>
                Our Methodology
              </ButtonLink>
            </div>
          </Reveal>
          <div className="pt-1 lg:pt-4">
            <ProcessTimeline />
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section id="projects" className="section-light angled" aria-labelledby="projects-title">
        <div className="container-x">
          <Reveal className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="eyebrow">Featured projects</p>
              <h2 id="projects-title" className="h-section mt-3">
                Real Work. Real Solutions.
              </h2>
              <p className="lead mt-4 max-w-xl">A selection of the websites and online stores we have built.</p>
            </div>
            <ButtonLink href="/projects" variant="outline" size="sm" arrow>
              View All Projects
            </ButtonLink>
          </Reveal>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((p, i) => (
              <li key={p.id}>
                <Reveal delay={i * 0.07} className="h-full">
                  <ProjectCard project={p} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section-dark angled overflow-hidden" aria-labelledby="about-title">
        <div className="stars pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1fr_0.9fr_1fr]">
          <Reveal>
            <p className="eyebrow">About us</p>
            <h2 id="about-title" className="h-section mt-3">
              More Than Just a Company
            </h2>
            <p className="lead mt-4">
              GreyNod Labs offers cybersecurity testing and website development, founded by Vishnu Prasad and Abhinav,
              to help businesses build secure and effective digital solutions.
            </p>
            <div className="mt-7">
              <ButtonLink href="/about" variant="outline" arrow>
                Our Story
              </ButtonLink>
            </div>
          </Reveal>

          <div className="relative mx-auto grid aspect-square w-full max-w-[22rem] place-items-center" aria-hidden="false">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -bottom-2 left-1/2 h-5 w-[78%] -translate-x-1/2 rounded-[50%] blur-md"
                style={{ background: 'radial-gradient(ellipse at center, rgba(127,101,255,.6), rgba(127,101,255,0) 72%)' }}
              />
              <Mascot size={170} />
            </div>
            <p className="absolute bottom-[6%] right-0 rounded-xl border border-white/12 bg-ink/70 px-3 py-2 text-xs text-white backdrop-blur">
              Curious minds build a safer world.
            </p>
          </div>

          <Reveal delay={0.1}>
            <ul className="card-dark divide-y divide-white/10 overflow-hidden">
              {VALUES.slice(0, 3).map((v) => (
                <li key={v.title} className="flex items-center gap-4 p-5">
                  <span className="icon-chip shrink-0">
                    <ValueIcon name={v.icon} />
                  </span>
                  <div>
                    <p className="font-bold">{v.title}</p>
                    <p className="text-sm text-muted-light">{v.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* FOUNDERS */}
      {founders.length > 0 && (
        <section className="section-light angled" aria-labelledby="founders-title">
          <div className="container-x">
            <SectionHeading eyebrow="Leadership" title="Meet the Founders" as="h2" />
            <ul className="mt-8 grid items-stretch gap-5 md:grid-cols-2">
              {founders.map((f) => (
                <li key={f.id} className="flex">
                  <FounderCard founder={f} compact variant="dark" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* INSIGHTS */}
      <section id="insights" className="section-light angled" aria-labelledby="insights-title">
        <div className="container-x">
          <Reveal className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="eyebrow">Latest insights</p>
              <h2 id="insights-title" className="h-section mt-3">
                Knowledge for a Safer Digital World
              </h2>
              <p className="lead mt-4 max-w-xl">
                Cybersecurity tips, technical write-ups, web development insights and company updates.
              </p>
            </div>
            <ButtonLink href="/insights" variant="outline" size="sm" arrow>
              View All Articles
            </ButtonLink>
          </Reveal>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {articles.map((a, i) => (
              <li key={a.id}>
                <Reveal delay={i * 0.08} className="h-full">
                  <ArticleCard article={a} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-dark angled bg-grid" aria-labelledby="contact-title">
        <div className="container-x grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">Get in touch</p>
            <h2 id="contact-title" className="h-section mt-3">
              Let&apos;s Work Together
            </h2>
            <p className="lead mt-4 max-w-md">
              Have a project in mind or need a security assessment? Fill in the form and continue on WhatsApp, or reach us directly.
            </p>
            <ul className="mt-8 space-y-5">
              <li className="flex items-start gap-3">
                <Mail size={20} className="mt-0.5 text-violet-soft" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold">Email</p>
                  <a href={`mailto:${SITE.email}`} className="block text-sm text-muted-light hover:text-white break-all">
                    {SITE.email}
                  </a>
                  <a href={`mailto:${SITE.emailSecondary}`} className="mt-1 block text-sm text-muted-light hover:text-white break-all">
                    {SITE.emailSecondary}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={20} className="mt-0.5 text-violet-soft" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold">Location</p>
                  <p className="text-sm text-muted-light">{SITE.location}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={20} className="mt-0.5 text-violet-soft" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold">WhatsApp / Phone</p>
                  <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-light hover:text-white">
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </li>
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card-dark p-6 shadow-2xl sm:p-8">
              <ContactForm groups={groups} />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
