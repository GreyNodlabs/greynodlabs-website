import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/seo';
import { getArticles, getProjects, getServicePages, getFounderProfiles, isIndexable } from '@/lib/content';

/**
 * Generated from the content modules, so new published projects/articles appear automatically.
 * Excluded: drafts, records with seo.indexable === false, founders without a profile page, and the noindex 404 page.
 * lastModified is only emitted where a real updatedAt exists in content.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['/', '/services', '/projects', '/insights', '/internships', '/about', '/contact', '/connect', '/privacy', '/terms', '/responsible-disclosure', '/vapt-scope'];
  return [
    ...staticRoutes.map((p) => ({ url: absoluteUrl(p) })),
    ...getServicePages().filter((s) => isIndexable(s.seo)).map((s) => ({ url: absoluteUrl(`/services/${s.slug}`), ...(s.updatedAt ? { lastModified: s.updatedAt } : {}) })),
    ...getProjects().filter((p) => isIndexable(p.seo)).map((p) => ({ url: absoluteUrl(`/projects/${p.slug}`), lastModified: p.updatedAt })),
    ...getArticles().filter((a) => isIndexable(a.seo)).map((a) => ({ url: absoluteUrl(`/insights/${a.slug}`), lastModified: a.updatedAt })),
    ...getFounderProfiles().map((f) => ({ url: absoluteUrl(`/founders/${f.slug}`) })),
  ];
}
