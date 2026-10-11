import { services } from '@/content/services';
import { projects } from '@/content/projects';
import { articles } from '@/content/articles';
import { founders, homepageFeatures } from '@/content/founders';
import { OTHER_ENQUIRY } from '@/content/site';
import type { Article, Founder, Project, Service } from '@/content/types';

const byDateDesc = <T extends { publishedAt: string }>(a: T, b: T) =>
  b.publishedAt.localeCompare(a.publishedAt);

const pickOrdered = <T extends { id: string }>(items: T[], ids: string[]) =>
  ids.map((id) => items.find((i) => i.id === id)).filter((i): i is T => Boolean(i));

/* Services */
export const getServices = (): Service[] => services.filter((s) => s.status === 'published');
export const getServicePages = (): Service[] => getServices().filter((s) => s.hasPage);
export const getService = (slug: string) => getServicePages().find((s) => s.slug === slug);
export const getFeaturedServices = (): Service[] =>
  pickOrdered(getServices(), homepageFeatures.serviceIds);

/* Projects */
export const getProjects = (): Project[] =>
  projects.filter((p) => p.status === 'published').sort((a, b) => a.displayOrder - b.displayOrder);
export const getProject = (slug: string) => getProjects().find((p) => p.slug === slug);
export const getFeaturedProjects = (): Project[] =>
  pickOrdered(getProjects(), homepageFeatures.projectIds);
export const getRelatedProjects = (project: Project, limit = 3): Project[] =>
  getProjects()
    .filter((p) => p.id !== project.id)
    .sort((a, b) => Number(b.category === project.category) - Number(a.category === project.category))
    .slice(0, limit);

/* Articles */
export const getArticles = (): Article[] =>
  articles.filter((a) => a.status === 'published').sort(byDateDesc);
export const getArticle = (slug: string) => getArticles().find((a) => a.slug === slug);
export const getFeaturedArticles = (): Article[] =>
  pickOrdered(getArticles(), homepageFeatures.articleIds);
export const getRelatedArticles = (article: Article, limit = 3): Article[] =>
  getArticles()
    .filter((a) => a.id !== article.id)
    .map((a) => ({
      a,
      score:
        (a.category === article.category ? 2 : 0) + a.tags.filter((t) => article.tags.includes(t)).length,
    }))
    .sort((x, y) => y.score - x.score)
    .slice(0, limit)
    .map((x) => x.a);
export const readingMinutes = (article: Article): number => {
  const words = article.content
    .map((b) => ('text' in b ? b.text : 'items' in b ? b.items.join(' ') : b.code))
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
};

/* Founders */
export const getFounders = (): Founder[] =>
  founders.filter((f) => f.status === 'published').sort((a, b) => a.displayOrder - b.displayOrder);
/** Profile pages exist only for founders who have a biography. */
export const getFounderProfiles = (): Founder[] => getFounders().filter((f) => f.bio.length > 0);
export const getFounder = (slug: string) => getFounderProfiles().find((f) => f.slug === slug);

export const isIndexable = (seo?: { indexable?: boolean }) => seo?.indexable !== false;

export const CATEGORY_LABELS: Record<string, string> = {
  'web-development': 'Web Development',
  ecommerce: 'E-commerce',
  'custom-development': 'Custom Development',
  'business-community': 'Business & Community Websites',
  cybersecurity: 'Cybersecurity',
  company: 'Company',
};
export const ENGAGEMENT_LABELS: Record<string, string | undefined> = {
  client: 'Client project',
  internal: 'Internal project',
  personal: 'Personal project',
  lab: 'Lab exercise',
  unconfirmed: undefined,
};

/* Contact-form dropdown: grouped, built from the service list so it never drifts. */
export interface EnquiryOption { value: string; label: string }
export interface EnquiryGroup { label: string; options: EnquiryOption[] }
export const getEnquiryGroups = (): EnquiryGroup[] => {
  const opt = (s: Service): EnquiryOption => ({ value: s.slug, label: s.enquiryLabel ?? s.title });
  const all = getServices();
  return [
    { label: 'Cybersecurity', options: all.filter((s) => s.category === 'security').map(opt) },
    {
      label: 'Website Development & Digital Services',
      options: [...all.filter((s) => s.category === 'web').map(opt), { ...OTHER_ENQUIRY }],
    },
  ];
};
