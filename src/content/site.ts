/** Site-wide facts. Every value here comes from the supplied ZIP / mockup. Nothing invented. */

export const SITE = {
  name: 'GreyNod Labs',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://greynodlabs.com').replace(/\/$/, ''),
  tagline: 'Secure • Assess • Advance',
  description:
    'GreyNod Labs is a business based in Balussery, Kerala, India, offering cybersecurity services (VAPT and security testing) and website development, e-commerce and Shopify development, website maintenance and SEO setup.',
  shortDescription:
    'Cybersecurity, VAPT, website development and e-commerce solutions for businesses.',
  /** Owner-confirmed contact details (see docs/missing-content.md). */
  /** Primary business email. */
  email: 'info@greynodlabs.com',
  /** Secondary email. */
  emailSecondary: 'greynodlabs@gmail.com',
  phoneDisplay: '+91 98465 14798',
  phoneTel: '+919846514798',
  whatsappNumber: '919846514798',
  whatsappUrl: 'https://wa.me/919846514798',
  /** Short form for running text. */
  location: 'Balussery, Kerala, India',
  /** Full office address as displayed on the website. */
  addressText: 'SH34, Vattoli Bazar, Balussery, Panangad, Keralam 673612, India.',
  /** Structured address fields (used in schema.org data). */
  streetAddress: 'SH34, Vattoli Bazar',
  addressLocality: 'Balussery, Panangad',
  addressRegion: 'Kerala',
  postalCode: '673612',
  addressCountry: 'IN',
  /** Google Maps sharing link for directions. */
  mapsUrl: 'https://share.google/L5prXTCyQJjaa4CyI',
  locale: 'en_IN',
  language: 'en',
  /** Owner-confirmed official profiles. (The old Medium link from the ZIP was removed until confirmed.) */
  socials: [
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/greynod.labs/' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/company/greynodlabs/' },
    { id: 'github', label: 'GitHub', url: 'https://github.com/greynodlabs' },
  ],
  defaultOgImage: '/images/og/greynodlabs-default.png',
  logo: '/brand/greynod-logo.png',
  mark: '/brand/greynod-mark.png',
} as const;

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Insights', href: '/insights' },
  { label: 'Training & Internships', href: '/internships' },
  { label: 'About', href: '/about' },
] as const;

export const FOOTER_GROUPS = {
  quick: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Projects', href: '/projects' },
    { label: 'Insights', href: '/insights' },
    { label: 'Training & Internships', href: '/internships' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  services: [
    { label: 'Web App Security', href: '/services/web-application-security' },
    { label: 'VAPT', href: '/services/vapt' },
    { label: 'API Security', href: '/services/api-security' },
    { label: 'Website Development', href: '/services/web-development' },
    { label: 'E-commerce & Shopify', href: '/services/shopify' },
    { label: 'Website Maintenance', href: '/services/website-maintenance' },
    { label: 'SEO Setup', href: '/services/seo-setup-optimization' },
  ],
  legal: [
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Responsible Disclosure', href: '/responsible-disclosure' },
    { label: 'VAPT Scope', href: '/vapt-scope' },
  ],
} as const;

export const PROCESS = [
  {
    step: '01',
    title: 'Understand',
    text: "We learn about your requirements and agree the scope. Security testing starts only after written authorisation.",
  },
  {
    step: '02',
    title: 'Assess',
    text: 'We carry out the authorised security assessment, or design and build the agreed website or store.',
  },
  {
    step: '03',
    title: 'Report',
    text: 'You receive verified findings with evidence and recommendations, or the agreed development deliverables.',
  },
  {
    step: '04',
    title: 'Improve',
    text: 'Where agreed, we provide remediation guidance, maintenance or improvements.',
  },
] as const;

export const VALUES = [
  { title: 'Security Focus', text: 'In everything we do', icon: 'shield' },
  { title: 'Practical Solutions', text: 'Real-world approach', icon: 'target' },
  { title: 'Client-Centred', text: 'Your goals matter', icon: 'handshake' },
  { title: 'Clear Communication', text: 'Plain-language reporting', icon: 'message' },
  { title: 'Continuous Learning', text: 'Always improving our craft', icon: 'infinity' },
] as const;

/** Mandatory disclosure for any simulated lab report or its card (none are published yet; see docs/lab-reports.md). */
export const LAB_DISCLAIMER =
  'Demonstration report \u2014 simulated assessment in a controlled lab. Not a real client engagement.';

export const OTHER_ENQUIRY = { value: 'other', label: 'Other / Not Sure Yet' } as const;
