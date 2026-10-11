import type { Project, ProjectCategory } from './types';

/**
 * Projects, URLs and "work performed" are supplied by the owner and are the source of truth.
 * No results, testimonials, screenshots, technologies beyond the platform named, or client
 * relationships are claimed. Cover images are branded cards (not screenshots). Detail pages are
 * noindex until real case-study material is supplied. These are development projects, not
 * cybersecurity engagements.
 */
const ADDED = '2026-10-11';

interface Row {
  slug: string;
  title: string;
  category: ProjectCategory;
  url: string;
  work: string[];
  platform?: string;
  featured?: boolean;
  summary: string;
}

const rows: Row[] = [
  { slug: 'herbalever', title: 'Herbalever', category: 'ecommerce', url: 'https://herbalever.com/', platform: 'Shopify', featured: true,
    work: ['Shopify store development', 'Custom UI', 'SEO', 'Payment gateway integration'],
    summary: 'A Shopify e-commerce store: store development, custom UI, SEO and payment gateway integration.' },
  { slug: 'aura-manjus', title: 'Aura Manjus', category: 'ecommerce', url: 'https://auramanjus.com/', platform: 'Shopify',
    work: ['Shopify store development', 'Custom UI', 'SEO', 'Payment gateway integration'],
    summary: 'A Shopify e-commerce store: store development, custom UI, SEO and payment gateway integration.' },
  { slug: 'thathva', title: 'Thathva', category: 'ecommerce', url: 'https://thathva.in/', platform: 'Shopify',
    work: ['Shopify store development', 'Custom UI', 'SEO', 'Payment gateway integration'],
    summary: 'A Shopify e-commerce store: store development, custom UI, SEO and payment gateway integration.' },
  { slug: 'sugoi-merch', title: 'Sugoi Merch', category: 'ecommerce', url: 'https://www.sugoimerch.in/', platform: 'Shopify',
    work: ['Shopify store development', 'Custom UI', 'SEO'],
    summary: 'A Shopify e-commerce store: store development, custom UI and SEO.' },
  { slug: 'essal-group-uae', title: 'Essal Group UAE', category: 'ecommerce', url: 'https://essalgroupuae.com/', platform: 'WooCommerce',
    work: ['WooCommerce development', 'Custom UI', 'SEO', 'Payment gateway integration'],
    summary: 'A WooCommerce e-commerce website: development, custom UI, SEO and payment gateway integration.' },
  { slug: 'essal-uae', title: 'Essal UAE', category: 'ecommerce', url: 'https://essaluae.com/', platform: 'WooCommerce',
    work: ['WooCommerce development', 'Custom UI', 'SEO'],
    summary: 'A WooCommerce e-commerce website: development, custom UI and SEO.' },
  { slug: 'mr-analyst', title: 'MR Analyst', category: 'custom-development', url: 'https://mranalyst.co.uk/', featured: true,
    work: ['Custom website UI', 'Customer-focused features', 'Free hosting'],
    summary: 'A custom website with a bespoke UI and customer-focused features, with free hosting.' },
  { slug: 'indian-dropshipings', title: 'Indian Dropshipings', category: 'custom-development', url: 'https://indiandropshipings.com/',
    work: ['Custom website development', 'Free hosting'],
    summary: 'A custom-developed website, with free hosting.' },
  { slug: 'manchester-auto-cars', title: 'Manchester Auto Cars', category: 'custom-development', url: 'https://manchesterautocars.com/',
    work: ['Custom website development', 'Custom CMS', 'SEO', 'Free hosting'],
    summary: 'A custom-developed website with a custom CMS and SEO, with free hosting.' },
  { slug: 'godfathers-autoworks', title: "Godfather's Autoworks", category: 'custom-development', url: 'https://www.godfathersautoworks.co.uk/',
    work: ['Custom website development', 'Custom CMS', 'SEO', 'Free hosting'],
    summary: 'A custom-developed website with a custom CMS and SEO, with free hosting.' },
  { slug: 'balussery-town-lions-club', title: 'Balussery Town Lions Club', category: 'business-community', url: 'https://balusserytownlionsclub.github.io/', featured: true,
    work: ['Club website development', 'SEO', 'Free hosting'],
    summary: 'A community website for a local club: website development, SEO and free hosting.' },
];

export const projects: Project[] = rows.map((r, i) => ({
  id: `prj-${r.slug}`,
  slug: r.slug,
  title: r.title,
  summary: r.summary,
  category: r.category,
  engagement: 'unconfirmed',
  servicesDelivered: r.work,
  tags: [...(r.platform ? [r.platform] : []), ...r.work.filter((w) => w === 'SEO')],
  displayOrder: i + 1,
  coverImage: {
    src: `/images/projects/${r.slug}.webp`,
    alt: `GreyNod Labs project card for ${r.title}`,
    width: 1200,
    height: 750,
  },
  content: [
    { type: 'p', text: `${r.title} is a website project delivered by GreyNod Labs. Work performed: ${r.work.join(', ').toLowerCase().replace(/^./, (c) => c.toUpperCase())}.` },
    { type: 'callout', title: 'Full case study in preparation', text: 'Screenshots, objectives and documented outcomes will be added once they are supplied and approved.' },
  ],
  projectUrl: r.url,
  status: 'published' as const,
  featured: !!r.featured,
  publishedAt: ADDED,
  updatedAt: ADDED,
  needsConfirmation: true,
  seo: { indexable: false },
}));
