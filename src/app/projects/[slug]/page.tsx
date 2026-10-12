import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ExternalLink } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';
import { CATEGORY_LABELS, ENGAGEMENT_LABELS, getProject, getProjects, getRelatedProjects, isIndexable } from '@/lib/content';
import { breadcrumbLd, projectLd } from '@/lib/jsonld';
import { PageHero } from '@/components/PageHero';
import { JsonLd } from '@/components/JsonLd';
import { ContentBlocks } from '@/components/ContentBlocks';
import { ProjectCard } from '@/components/ProjectCard';
import { ButtonLink } from '@/components/ButtonLink';
import { CtaBand } from '@/components/CtaBand';
import { ProjectPreview } from '@/components/ProjectPreview';

export const dynamicParams = false;
export const generateStaticParams = () => getProjects().map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return buildMetadata({
    title: p.seo?.title ?? p.title,
    description: p.seo?.description ?? p.summary,
    path: `/projects/${p.slug}`,
    eyebrow: CATEGORY_LABELS[p.category],
    image: p.seo?.socialImage,
    indexable: isIndexable(p.seo),
  });
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const related = getRelatedProjects(p);
  const label = ENGAGEMENT_LABELS[p.engagement];
  const path = `/projects/${p.slug}`;

  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Projects', path: '/projects' }, { name: p.title, path }]), ...(isIndexable(p.seo) ? [projectLd(p)] : [])]} />
      <PageHero
        eyebrow={[CATEGORY_LABELS[p.category], label].filter(Boolean).join(' · ')}
        title={p.title}
        description={p.summary}
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Projects', href: '/projects' }, { name: p.title }]}
      >
        {p.projectUrl && <ButtonLink href={p.projectUrl} variant="ghost" external>Visit website <ExternalLink size={15} aria-hidden="true" /></ButtonLink>}
      </PageHero>

      <section className="section-light angled">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_18rem]">
          <div>
            <Image src={p.coverImage.src} alt={p.coverImage.alt} width={p.coverImage.width} height={p.coverImage.height} priority sizes="(min-width:1024px) 800px, 100vw" className="mb-10 w-full rounded-2xl border border-line-light" />
            <ContentBlocks blocks={p.content} />
            {p.objective && (<div className="prose-gn mt-8"><h2>Objective</h2><p>{p.objective}</p></div>)}
            {p.approach && (<div className="prose-gn mt-8"><h2>Approach</h2><ul>{p.approach.map((a) => <li key={a}>{a}</li>)}</ul></div>)}
            {p.outcomes && (<div className="prose-gn mt-8"><h2>Documented outcomes</h2><ul>{p.outcomes.map((a) => <li key={a}>{a}</li>)}</ul></div>)}
            {p.projectUrl && <ProjectPreview url={p.projectUrl} title={p.title} />}
            {p.gallery && p.gallery.length > 0 && (
              <ul className="mt-10 grid gap-4 sm:grid-cols-2">
                {p.gallery.map((g) => (<li key={g.src}><Image src={g.src} alt={g.alt} width={g.width} height={g.height} className="rounded-xl border border-line-light" /></li>))}
              </ul>
            )}
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="card-light p-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-violet-deep">Details</h2>
              <dl className="mt-4 space-y-4 text-sm">
                <div><dt className="font-semibold">Category</dt><dd className="text-muted-dark">{CATEGORY_LABELS[p.category]}</dd></div>
                {label && <div><dt className="font-semibold">Type</dt><dd className="text-muted-dark">{label}</dd></div>}
                <div><dt className="font-semibold">Work performed</dt><dd className="mt-1"><ul className="list-disc space-y-1 pl-4 text-muted-dark">{p.servicesDelivered.map((t) => <li key={t}>{t}</li>)}</ul></dd></div>
                {p.tags.length > 0 && <div><dt className="font-semibold">Platform</dt><dd className="mt-1 flex flex-wrap gap-2">{p.tags.filter((t) => t !== 'SEO').map((t) => <span key={t} className="rounded-full bg-violet/15 px-2.5 py-1 text-xs font-semibold text-violet-deep">{t}</span>)}</dd></div>}
              </dl>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-light angled">
          <div className="container-x">
            <h2 className="h-section">Related projects</h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (<li key={r.id}><ProjectCard project={r} /></li>))}
            </ul>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
