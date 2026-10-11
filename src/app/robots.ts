import type { MetadataRoute } from 'next';
import { SITE } from '@/content/site';

/**
 * Open to all well-behaved crawlers, including search and AI-search bots; only the API is excluded.
 * We deliberately do NOT block AI crawlers (see docs/seo.md for the reasoning and how to change it).
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
