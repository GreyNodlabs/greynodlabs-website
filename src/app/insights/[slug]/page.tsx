import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { buildMetadata } from '@/lib/seo';
import { CATEGORY_LABELS, getArticle, getArticles, getFounder, getRelatedArticles, isIndexable, readingMinutes } from '@/lib/content';
import { absoluteUrl } from '@/lib/seo';
import { articleLd, breadcrumbLd } from '@/lib/jsonld';
import { formatDate } from '@/lib/format';
import { PageHero } from '@/components/PageHero';
import { JsonLd } from '@/components/JsonLd';
import { ContentBlocks } from '@/components/ContentBlocks';
import { ArticleCard } from '@/components/ArticleCard';
import { CtaBand } from '@/components/CtaBand';
import { SITE } from '@/content/site';

export const dynamicParams = false;
export const generateStaticParams = () => getArticles().map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return buildMetadata({
    title: a.seo?.title ?? a.title,
    description: a.seo?.description ?? a.summary,
    path: `/insights/${a.slug}`,
    type: 'article',
    publishedTime: a.publishedAt,
    modifiedTime: a.updatedAt,
    tags: a.tags,
    eyebrow: CATEGORY_LABELS[a.category],
    image: a.seo?.socialImage ?? a.coverImage.src,
    imageAlt: a.coverImage.alt,
    indexable: isIndexable(a.seo),
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const author = a.authorId ? getFounder(a.authorId) : undefined;
  const related = getRelatedArticles(a);
  const path = `/insights/${a.slug}`;

  return (
    <>
      <JsonLd data={[articleLd(a, author?.name, author ? absoluteUrl(`/founders/${author.slug}`) : undefined), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Insights', path: '/insights' }, { name: a.title, path }])]} />
      <PageHero
        eyebrow={CATEGORY_LABELS[a.category]}
        title={a.title}
        description={a.summary}
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Insights', href: '/insights' }, { name: a.title }]}
      >
        <p className="text-sm text-muted-light">
          By {author ? <Link className="underline" href={`/founders/${author.slug}`}>{author.name}</Link> : SITE.name} ·{' '}
          <time dateTime={a.publishedAt}>{formatDate(a.publishedAt)}</time>
          {a.updatedAt !== a.publishedAt && <> · Updated <time dateTime={a.updatedAt}>{formatDate(a.updatedAt)}</time></>} · {readingMinutes(a)} min read
        </p>
      </PageHero>

      <article className="section-light angled">
        <div className="container-x">
          <Image src={a.coverImage.src} alt={a.coverImage.alt} width={a.coverImage.width} height={a.coverImage.height} priority sizes="(min-width:1024px) 720px, 100vw" className="mx-auto mb-10 w-full max-w-3xl rounded-2xl border border-line-light" />
          <div className="mx-auto max-w-3xl">
            <ContentBlocks blocks={a.content} />
            {a.sources && a.sources.length > 0 && (
              <div className="prose-gn mt-10 border-t border-line-light pt-6">
                <h2>Sources</h2>
                <ul>{a.sources.map((s) => (<li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a></li>))}</ul>
              </div>
            )}
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tags">
              {a.tags.map((t) => (<li key={t} className="rounded-full bg-violet/15 px-3 py-1 text-xs font-semibold text-violet-deep">{t}</li>))}
            </ul>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section-light angled">
          <div className="container-x">
            <h2 className="h-section">Keep reading</h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {related.map((r) => (<li key={r.id}><ArticleCard article={r} /></li>))}
            </ul>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
