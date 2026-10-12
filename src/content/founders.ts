import type { Founder, HomepageFeatures } from './types';
import data from './data/founders.json';

/**
 * Founders. CMS-managed: the records live in `./data/founders.json`. The CMS edits only
 * `name`, `role`, `portrait` and `qualifications` of existing founders; every other field
 * (id, slug, bio, certifications, skills, links, order, status, seo) is website-owned and preserved.
 * Names, titles, qualifications and certifications are owner-supplied; nothing is invented.
 * A /founders/[slug] profile page is generated only for a founder who has a bio.
 */
export const founders = data as Founder[];

/** Website-owned homepage selection (not edited by the CMS; the CMS reads this file to warn about deleted records). */
export const homepageFeatures: HomepageFeatures = {
  projectIds: ['prj-herbalever', 'prj-mr-analyst', 'prj-essal-group-uae', 'prj-balussery-town-lions-club'],
  articleIds: ['art-common-web-vulnerabilities', 'art-beginners-guide-penetration-testing', 'art-choosing-shopify-woocommerce-or-custom'],
  serviceIds: [
    'svc-web-app-security', 'svc-vapt', 'svc-api-security', 'svc-shopify-security',
    'svc-web-development', 'svc-shopify', 'svc-website-maintenance', 'svc-seo',
  ],
};
