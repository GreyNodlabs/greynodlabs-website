import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { buildMetadata } from '@/lib/seo';
import { getArticles, getFounder, getFounderProfiles } from '@/lib/content';
import { breadcrumbLd, personLd } from '@/lib/jsonld';
import { PageHero } from '@/components/PageHero';
import { JsonLd } from '@/components/JsonLd';
import { ArticleCard } from '@/components/ArticleCard';
import { CtaBand } from '@/components/CtaBand';

export const dynamicParams = false;
// Only founders with a biography get a profile page (none until a bio is supplied).
export const generateStaticParams = () => getFounderProfiles().map((f) => ({ slug: f.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const f = getFounder(slug);
  if (!f) return {};
  return buildMetadata({
    title: `${f.name}, ${f.role}`,
    description: f.seo?.description ?? f.bio[0] ?? `${f.name}, ${f.role} at GreyNod Labs.`,
    path: `/founders/${f.slug}`,
    image: f.portrait?.src,
    imageAlt: f.portrait?.alt,
    eyebrow: 'Founder',
  });
}

export default async function FounderPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = getFounder(slug);
  if (!f) notFound();
  const articles = getArticles().filter((a) => a.authorId === f.id);
  const path = `/founders/${f.slug}`;
  return (
    <>
      <JsonLd data={[personLd(f), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }, { name: f.name, path }])]} />
      <PageHero eyebrow={f.role} title={f.name} breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'About', href: '/about' }, { name: f.name }]} />
      <section className="section-light angled">
        <div className="container-x grid gap-10 lg:grid-cols-[16rem_1fr]">
          {f.portrait && <Image src={f.portrait.src} alt={f.portrait.alt} width={f.portrait.width} height={f.portrait.height} className="w-full rounded-2xl" priority />}
          <div className="prose-gn">
            {f.bio.map((p) => <p key={p}>{p}</p>)}
            {f.skills && f.skills.length > 0 && (<><h2>Focus areas</h2><ul>{f.skills.map((s) => <li key={s}>{s}</li>)}</ul></>)}
            {f.qualifications.length > 0 && (<><h2>Qualifications</h2><ul>{f.qualifications.map((q) => <li key={q.title}>{q.title}{q.issuer ? `, ${q.issuer}` : ''}</li>)}</ul></>)}
            {f.certifications.length > 0 && (<><h2>Certifications</h2><ul>{f.certifications.map((q) => <li key={q.title}>{q.title}{q.issuer ? `, ${q.issuer}` : ''}</li>)}</ul></>)}
            {f.links.length > 0 && (<><h2>Profiles</h2><ul>{f.links.map((l) => <li key={l.url}><a href={l.url} rel="me noopener noreferrer" target="_blank">{l.label}</a></li>)}</ul></>)}
          </div>
        </div>
      </section>
      {articles.length > 0 && (
        <section className="section-light angled"><div className="container-x"><h2 className="h-section">Writing</h2><ul className="mt-8 grid gap-5 md:grid-cols-3">{articles.map((a) => <li key={a.id}><ArticleCard article={a} /></li>)}</ul></div></section>
      )}
      <CtaBand />
    </>
  );
}
