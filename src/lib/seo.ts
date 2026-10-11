import type { Metadata } from 'next';
import { SITE } from '@/content/site';

export const absoluteUrl = (path = '/') =>
  /^https?:\/\//.test(path) ? path : `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`;

export const OG_SIZE = { width: 1200, height: 630 } as const;

/** Dynamic branded share card (see src/app/og/route.tsx). */
export function ogCardUrl(title: string, eyebrow?: string) {
  const q = new URLSearchParams({ title: title.slice(0, 110) });
  if (eyebrow) q.set('eyebrow', eyebrow.slice(0, 40));
  return `/og?${q.toString()}`;
}

export interface PageSeo {
  /** Page title WITHOUT the site-name suffix (added by the root template). Omit for the homepage. */
  title?: string;
  description: string;
  /** Canonical path, e.g. /services/vapt */
  path: string;
  /** Share image path or absolute URL. Defaults to a generated branded card (or the static default on `/`). */
  image?: string;
  imageAlt?: string;
  eyebrow?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
  indexable?: boolean;
  /** Use this exact <title> (no site-name suffix added). */
  absoluteTitle?: string;
}

export function buildMetadata(p: PageSeo): Metadata {
  const fullTitle = p.absoluteTitle ?? (p.title ? `${p.title} | ${SITE.name}` : `${SITE.name} | Cybersecurity, VAPT & Web Development`);
  const image =
    p.image ??
    (p.path === '/' ? SITE.defaultOgImage : ogCardUrl(p.title ?? SITE.name, p.eyebrow));
  const imageAlt = p.imageAlt ?? `${p.title ?? SITE.name} - ${SITE.name}`;
  const indexable = p.indexable !== false;

  return {
    title: p.title && !p.absoluteTitle ? p.title : { absolute: fullTitle },
    description: p.description,
    alternates: { canonical: p.path },
    robots: indexable
      ? { index: true, follow: true }
      : { index: false, follow: true, googleBot: { index: false, follow: true } },
    openGraph: {
      type: p.type ?? 'website',
      url: p.path,
      siteName: SITE.name,
      title: fullTitle,
      description: p.description,
      locale: SITE.locale,
      images: [{ url: image, ...OG_SIZE, alt: imageAlt }],
      ...(p.type === 'article'
        ? { publishedTime: p.publishedTime, modifiedTime: p.modifiedTime, tags: p.tags }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: p.description,
      images: [{ url: image, alt: imageAlt }],
    },
  };
}
