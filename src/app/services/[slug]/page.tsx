import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { buildMetadata } from '@/lib/seo';
import { getArticle, getService, getServicePages } from '@/lib/content';
import { breadcrumbLd, serviceLd } from '@/lib/jsonld';
import { PageHero } from '@/components/PageHero';
import { JsonLd } from '@/components/JsonLd';
import { ButtonLink } from '@/components/ButtonLink';
import { CtaBand } from '@/components/CtaBand';
import { ArticleCard } from '@/components/ArticleCard';
import { Check } from 'lucide-react';

export const dynamicParams = false;
export const generateStaticParams = () => getServicePages().map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return buildMetadata({
    title: s.seo?.title ?? s.title,
    description: s.seo?.description ?? s.summary,
    path: `/services/${s.slug}`,
    eyebrow: s.category === 'security' ? 'Cybersecurity' : 'Web',
    image: s.seo?.socialImage,
  });
}

function List({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <section>
      <h2>{title}</h2>
      <ul className="!list-none !pl-0">
        {items.map((i) => (
          <li key={i} className="flex gap-3">
            <Check size={18} className="mt-1 shrink-0 text-violet-deep" aria-hidden="true" />
            <span>{i}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const related = (s.relatedArticles ?? []).map(getArticle).filter((a) => !!a);
  const path = `/services/${s.slug}`;

  return (
    <>
      <JsonLd data={[serviceLd(s), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: s.title, path }])]} />
      <PageHero
        eyebrow={s.category === 'security' ? 'Cybersecurity service' : 'Web service'}
        title={s.title}
        description={s.summary}
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: s.title }]}
      >
        <ButtonLink href={`/contact?service=${s.slug}`} arrow>Enquire about this service</ButtonLink>
      </PageHero>

      <section className="section-light angled">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_20rem]">
          <div className="prose-gn !max-w-none">
            {s.intro.map((p) => (<p key={p}>{p}</p>))}

            <h2>Who it is for</h2>
            <ul>{s.audience.map((a) => (<li key={a}>{a}</li>))}</ul>

            <List title="What is in scope" items={s.scope} />

            {s.approach.length > 0 && (
              <section>
                <h2>How we work</h2>
                <ol>
                  {s.approach.map((a) => (
                    <li key={a.title}><strong>{a.title}.</strong> {a.text}</li>
                  ))}
                </ol>
              </section>
            )}

            <List title="What you receive" items={s.deliverables} />

            <section>
              <h2>Limitations</h2>
              <ul>{s.limitations.map((l) => (<li key={l}>{l}</li>))}</ul>
            </section>
            <section>
              <h2>What we need from you</h2>
              <ul>{s.requirements.map((l) => (<li key={l}>{l}</li>))}</ul>
            </section>

            {s.faqs.length > 0 && (
              <section>
                <h2>Frequently asked questions</h2>
                <div className="space-y-3">
                  {s.faqs.map((f) => (
                    <details key={f.q} className="group rounded-xl border border-line-light bg-white p-4 open:shadow-sm">
                      <summary className="cursor-pointer list-none font-semibold marker:hidden">{f.q}</summary>
                      <p className="mt-3 text-muted-dark">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[1.25rem] border border-white/10 bg-ink p-6 text-white shadow-[0_18px_40px_-18px_rgba(12,13,20,.6)]">
              <p className="font-bold">Talk to us about {s.cardTitle}</p>
              <p className="mt-2 text-sm text-muted-light">Describe what you need and we will reply with next steps.</p>
              <ButtonLink href={`/contact?service=${s.slug}`} className="mt-5 w-full" arrow>Start an enquiry</ButtonLink>
              {s.category === 'security' && (
                <p className="mt-4 text-xs text-muted-light">All testing requires written authorisation. See our <a className="underline" href="/vapt-scope">VAPT scope</a>.</p>
              )}
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-light angled">
          <div className="container-x">
            <h2 className="h-section">Related reading</h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {related.map((a) => a && (<li key={a.id}><ArticleCard article={a} /></li>))}
            </ul>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
