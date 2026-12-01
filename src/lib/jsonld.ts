import { SITE } from '@/content/site';
import { absoluteUrl } from './seo';
import type { Article, Founder, Project, Service } from '@/content/types';

const ORG_ID = `${SITE.url}/#organization`;
const SITE_ID = `${SITE.url}/#website`;

export const organizationLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORG_ID,
  name: SITE.name,
  url: SITE.url,
  logo: absoluteUrl(SITE.mark),
  image: absoluteUrl(SITE.defaultOgImage),
  description: SITE.description,
  slogan: SITE.tagline,
  email: SITE.email,
  telephone: SITE.phoneTel,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.streetAddress,
    addressLocality: SITE.addressLocality,
    addressRegion: SITE.addressRegion,
    postalCode: SITE.postalCode,
    addressCountry: SITE.addressCountry,
  },
  hasMap: SITE.mapsUrl,
  contactPoint: [
    { '@type': 'ContactPoint', contactType: 'customer support', email: SITE.email, telephone: SITE.phoneTel },
  ],
  sameAs: SITE.socials.map((s) => s.url),
});

export const websiteLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: SITE.url,
  name: SITE.name,
  description: SITE.shortDescription,
  inLanguage: SITE.language,
  publisher: { '@id': ORG_ID },
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: absoluteUrl(it.path),
  })),
});

export const serviceLd = (s: Service) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: s.title,
  description: s.summary,
  url: absoluteUrl(`/services/${s.slug}`),
  serviceType: s.title,
  provider: { '@id': ORG_ID },
});

export const articleLd = (a: Article, authorName?: string, authorUrl?: string) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: a.title,
  description: a.summary,
  image: absoluteUrl(a.coverImage.src),
  datePublished: a.publishedAt,
  dateModified: a.updatedAt,
  mainEntityOfPage: absoluteUrl(`/insights/${a.slug}`),
  keywords: a.tags.join(', '),
  author: authorName
    ? { '@type': 'Person', name: authorName, ...(authorUrl ? { url: authorUrl } : {}) }
    : { '@id': ORG_ID },
  publisher: { '@id': ORG_ID },
});

export const projectLd = (p: Project) => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: p.title,
  description: p.summary,
  url: absoluteUrl(`/projects/${p.slug}`),
  image: absoluteUrl(p.coverImage.src),
  dateModified: p.updatedAt,
  creator: { '@id': ORG_ID },
});

/** Visible facts only: name, title and employer (plus image/profiles when supplied). */
export const personLd = (f: Founder) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': absoluteUrl(`/about#${f.slug}`),
  name: f.name,
  jobTitle: f.role,
  ...(f.bio.length ? { url: absoluteUrl(`/founders/${f.slug}`) } : {}),
  ...(f.portrait ? { image: absoluteUrl(f.portrait.src) } : {}),
  ...(f.links.length ? { sameAs: f.links.map((l) => l.url) } : {}),
  worksFor: { '@id': ORG_ID },
});
