/**
 * Content contract for the GreyNod Labs public website.
 *
 * Every content record the public site renders is described here. A future CMS
 * only needs to produce data that satisfies these interfaces (see docs/content-schema.md).
 * Page components never import content directly - they go through `src/lib/content.ts`,
 * which filters out drafts and sorts records.
 */

export type PublishStatus = 'draft' | 'published';

/** Optional per-record SEO overrides. */
export interface SeoFields {
  /** <title> override (the site name suffix is added automatically). */
  title?: string;
  /** Meta description override. Falls back to `summary`. */
  description?: string;
  /** Absolute path (e.g. /images/og/x.png) or absolute URL. Falls back to a generated branded card. */
  socialImage?: string;
  /** Set false to emit noindex and exclude from the sitemap. Default true. */
  indexable?: boolean;
}

export interface ImageRef {
  /** Path under /public (e.g. /images/projects/x.webp) or absolute https URL. */
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** Structured rich-text. Inline `[text](url)`, `**bold**` and `` `code` `` are supported inside text fields. */
export type ContentBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'code'; code: string; language?: string }
  | { type: 'callout'; text: string; title?: string }
  | { type: 'quote'; text: string; cite?: string };

export interface Faq {
  q: string;
  a: string;
}

/* ------------------------------ Services ------------------------------ */

export type ServiceCategory = 'security' | 'web';
export type ServiceIcon =
  | 'globe'
  | 'shield'
  | 'network'
  | 'server'
  | 'radar'
  | 'code'
  | 'shopping-bag'
  | 'wrench';

export interface Service {
  id: string;
  /** URL slug. Page exists at /services/{slug} when `hasPage` is true. */
  slug: string;
  title: string;
  /** Short card title. */
  cardTitle: string;
  category: ServiceCategory;
  status: PublishStatus;
  icon: ServiceIcon;
  /** One or two sentences, used on cards and as meta description fallback. */
  summary: string;
  /** Longer intro paragraphs for the detail page. */
  intro: string[];
  audience: string[];
  scope: string[];
  approach: { title: string; text: string }[];
  deliverables: string[];
  limitations: string[];
  requirements: string[];
  faqs: Faq[];
  /** Slugs of related articles. */
  relatedArticles?: string[];
  /** false = listed on /services only (anchor link), no dedicated page yet. */
  hasPage: boolean;
  /** Label shown in the contact form dropdown when it differs from `title`. */
  enquiryLabel?: string;
  /** Needs the team to confirm the wording is right (the service itself is owner-confirmed). */
  needsConfirmation?: boolean;
  updatedAt?: string;
  seo?: SeoFields;
}

/* ------------------------------ Projects ------------------------------ */

export type ProjectCategory = 'ecommerce' | 'custom-development' | 'business-community';
/**
 * How the work was done. The UI only shows a "Client project" label when this is 'client'.
 * 'unconfirmed' renders no engagement label until the team states what it was.
 */
export type ProjectEngagement = 'client' | 'internal' | 'personal' | 'lab' | 'unconfirmed';

export interface Project {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  engagement: ProjectEngagement;
  /** Work performed, exactly as supplied by the owner (e.g. "Shopify store development"). */
  servicesDelivered: string[];
  tags: string[];
  /** Manual ordering inside lists (lower first). */
  displayOrder: number;
  coverImage: ImageRef;
  gallery?: ImageRef[];
  /** Main case-study body. */
  content: ContentBlock[];
  objective?: string;
  approach?: string[];
  outcomes?: string[];
  /** Public website of the project, as supplied by the owner. */
  projectUrl?: string;
  status: PublishStatus;
  featured?: boolean;
  publishedAt: string; // ISO date
  updatedAt: string; // ISO date
  needsConfirmation?: boolean;
  seo?: SeoFields;
}

/* ------------------------------ Articles ------------------------------ */

export type ArticleCategory = 'cybersecurity' | 'web-development' | 'company';

export interface Article {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: ArticleCategory;
  tags: string[];
  coverImage: ImageRef;
  content: ContentBlock[];
  /** Founder/team id. Omit to attribute to the organisation. */
  authorId?: string;
  /** Reliable external sources cited by the article. */
  sources?: { title: string; url: string }[];
  status: PublishStatus;
  featured?: boolean;
  publishedAt: string; // ISO date
  updatedAt: string; // ISO date
  needsReview?: boolean;
  seo?: SeoFields;
}

/* ------------------------------ Founders ------------------------------ */

export interface Credential {
  title: string;
  issuer?: string;
  year?: string;
  url?: string;
}

export interface Founder {
  id: string;
  /** Profile route: /founders/{slug}. Only generated when the founder has a biography (enough content for a page). */
  slug: string;
  /** Full name exactly as approved for publication. */
  name: string;
  /** Public professional title (not a statutory/legal designation). */
  role: string;
  /** Optional short biography paragraphs. Empty = none supplied. */
  bio: string[];
  /** Profile photo. Omit until supplied (an initials avatar is shown). */
  portrait?: ImageRef;
  /** Confirmed academic/professional qualifications. Add/remove/reorder freely; empty = none confirmed. */
  qualifications: Credential[];
  /** Confirmed certifications. Add/remove/reorder freely; empty = none confirmed. */
  certifications: Credential[];
  skills?: string[];
  /** Verified professional profiles. Also emitted as schema.org sameAs. */
  links: { label: string; url: string }[];
  /** Lower numbers display first. */
  displayOrder: number;
  /** Profile visibility: only 'published' founders are shown anywhere. */
  status: PublishStatus;
  seo?: SeoFields;
}

/* -------------------------- Homepage selection ------------------------- */

export interface HomepageFeatures {
  /** Ordered project ids shown in "Real Work. Real Solutions." */
  projectIds: string[];
  /** Ordered article ids shown in "Knowledge for a Safer Digital World". */
  articleIds: string[];
  /** Ordered service ids shown in the services carousel. */
  serviceIds: string[];
}
