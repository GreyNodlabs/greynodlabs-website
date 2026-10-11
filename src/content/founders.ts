import type { Founder, HomepageFeatures } from './types';

/**
 * Single source of truth for the founders (CMS-ready: see docs/content-schema.md).
 * Names and titles are owner-confirmed. Qualifications, certifications, biographies and
 * photos are NOT yet finalised, so none are shown and none are invented. Add them here
 * (or via a future CMS) once approved; the UI picks them up automatically.
 * A /founders/[slug] profile page is generated only for a founder who has a bio.
 */
export const founders: Founder[] = [
  {
    id: 'founder-vishnu-prasad',
    slug: 'vishnu-prasad',
    name: 'Vishnu Prasad',
    role: 'Co-founder & Managing Director',
    bio: [],
    qualifications: [],
    certifications: [],
    links: [],
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'founder-abhinav',
    slug: 'abhinav',
    name: 'Abhinav',
    role: 'Co-founder & Head of Cybersecurity',
    bio: [],
    qualifications: [],
    certifications: [],
    links: [],
    displayOrder: 2,
    status: 'published',
  },
];

export const homepageFeatures: HomepageFeatures = {
  projectIds: ['prj-herbalever', 'prj-mr-analyst', 'prj-essal-group-uae', 'prj-balussery-town-lions-club'],
  articleIds: ['art-common-web-vulnerabilities', 'art-beginners-guide-penetration-testing', 'art-choosing-shopify-woocommerce-or-custom'],
  serviceIds: [
    'svc-web-app-security', 'svc-vapt', 'svc-api-security', 'svc-shopify-security',
    'svc-web-development', 'svc-shopify', 'svc-website-maintenance', 'svc-seo',
  ],
};
