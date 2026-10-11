import type { Service } from './types';

/**
 * Service catalogue = exactly the services confirmed by the owner (cybersecurity: 7, development/digital: 4).
 * Do not add SOC, MDR, cloud security or compliance-certification services (not offered).
 * Wording rules: no guarantees, no pricing/turnaround, retesting is optional and agreed separately,
 * written authorisation is required before any security testing.
 * Entries flagged `needsConfirmation` have scope detail written from the service name and should be
 * checked by the team (see docs/missing-content.md).
 */

const TOOLS =
  'Depending on the authorised scope, we combine manual testing and verification with automated tools such as Burp Suite, Nmap, Nuclei, OWASP ZAP, Nessus and SQLmap, and other suitable tools. Not every tool is used in every engagement.';
const AUTH = 'Written authorisation from the owner of every in-scope asset before testing starts';
const RETEST = 'Retesting is optional and can be agreed separately; it is not automatically included.';
const NO_GUARANTEE =
  'A security assessment reduces risk but cannot guarantee that every vulnerability will be found or that a system will remain secure.';

export const services: Service[] = [
  /* ----------------------------- Cybersecurity ----------------------------- */
  {
    id: 'svc-web-app-security',
    slug: 'web-application-security',
    title: 'Web Application Security Testing',
    cardTitle: 'Web Application Security Testing',
    category: 'security',
    status: 'published',
    icon: 'globe',
    summary:
      'Authorised testing of a web application to identify vulnerabilities in how it handles users, access, input and data, with clear remediation guidance.',
    intro: [
      'Web application security testing is a focused assessment of one application: how it authenticates users, enforces who can see and change what, handles input, and manages sessions and data.',
      TOOLS,
    ],
    audience: [
      'Businesses that run a web application, customer portal or online store',
      'Teams preparing a launch or a major release that want an independent review',
      'Organisations that handle customer accounts, orders or personal data online',
    ],
    scope: [
      'Authentication, session management and account recovery',
      'Authorisation and access control',
      'Input handling, including injection and cross-site scripting',
      'Business-logic issues specific to your workflows',
      'Configuration and exposed functionality within the agreed scope',
    ],
    approach: [
      { title: 'Agree scope and authorisation', text: 'We document the targets, test accounts, timing, limitations and permissions in writing before testing begins.' },
      { title: 'Test', text: 'We test manually and with automated tools within the agreed scope.' },
      { title: 'Verify', text: 'Findings are verified so the report contains confirmed issues rather than unverified tool output.' },
      { title: 'Report', text: 'We deliver a written report and can explain remediation to your developers.' },
    ],
    deliverables: [
      'A written report with an executive summary and technical detail',
      'Verified findings with supporting evidence',
      'Severity ratings where justified and the potential impact of each issue',
      'Remediation recommendations',
    ],
    limitations: [
      'Testing covers only the agreed scope and time window.',
      NO_GUARANTEE,
      'Findings reflect the application at the time of testing; later changes are not covered.',
      RETEST,
    ],
    requirements: [AUTH, 'Test accounts for the relevant user roles', 'A named technical contact'],
    faqs: [
      { q: 'Do you test production or staging?', a: 'Either can be agreed in the scope. A staging environment that mirrors production is often preferable, and testing windows for production are agreed in advance.' },
      { q: 'Is this the same as running a vulnerability scanner?', a: 'No. Automated tools are part of the work, but findings are verified manually and the report reflects what was actually confirmed.' },
      { q: 'Is retesting included?', a: 'Retesting is optional and can be agreed separately after you have applied fixes.' },
    ],
    relatedArticles: ['common-web-vulnerabilities', 'beginners-guide-penetration-testing'],
    hasPage: true,
    needsConfirmation: true,
    seo: {
      title: 'Web Application Security Testing',
      description:
        'Authorised web application security testing by GreyNod Labs: manual testing and automated tools, verified findings and remediation recommendations.',
    },
  },
  {
    id: 'svc-api-security',
    slug: 'api-security',
    title: 'API Security Testing',
    cardTitle: 'API Security Testing',
    category: 'security',
    status: 'published',
    icon: 'network',
    summary:
      'Authorised testing of APIs for authentication, authorisation, data-exposure and input-handling weaknesses.',
    intro: [
      'APIs expose application logic and data directly, so a single missing check can expose many records. API security testing looks at how each endpoint authenticates callers, authorises each request and validates input.',
      TOOLS,
    ],
    audience: [
      'Businesses with public, partner-facing or mobile-app APIs',
      'Web applications and single-page apps backed by an API',
      'Teams integrating with third-party services',
    ],
    scope: [
      'Authentication and token handling',
      'Object-level and function-level authorisation',
      'Excessive data exposure',
      'Input validation and injection',
      'Abuse resistance such as missing rate limits, where in scope',
    ],
    approach: [
      { title: 'Review the API', text: 'We study the documentation or observed behaviour to understand intended use, and agree scope and authorisation in writing.' },
      { title: 'Test', text: 'We test each role against the endpoints in scope, manually and with suitable tools.' },
      { title: 'Verify and report', text: 'We verify findings and document them with evidence and remediation recommendations.' },
    ],
    deliverables: [
      'A written report with verified findings and supporting evidence',
      'Example requests and responses where they help reproduction',
      'Potential impact, severity where justified, and remediation recommendations',
    ],
    limitations: [
      'Only the endpoints and environments in the written scope are tested.',
      'Third-party APIs you do not own are out of scope unless their owner authorises testing in writing.',
      'Load and performance testing are not part of this service.',
      NO_GUARANTEE,
      RETEST,
    ],
    requirements: [AUTH, 'API documentation or a collection of requests, if available', 'Test credentials for the roles in scope'],
    faqs: [
      { q: 'Do you need our API documentation?', a: 'It improves coverage and saves time, but testing can also be based on observed behaviour if documentation is missing.' },
      { q: 'Can you test the API of a service we do not own?', a: 'Only with written authorisation from the owner of that service.' },
    ],
    relatedArticles: ['common-web-vulnerabilities'],
    hasPage: true,
    needsConfirmation: true,
    seo: {
      title: 'API Security Testing',
      description:
        'Authorised API security testing from GreyNod Labs covering authentication, authorisation and data exposure, with verified findings and remediation recommendations.',
    },
  },
  {
    id: 'svc-vapt',
    slug: 'vapt',
    title: 'Vulnerability Assessment and Penetration Testing (VAPT)',
    cardTitle: 'VAPT',
    category: 'security',
    status: 'published',
    icon: 'shield',
    summary:
      'Vulnerability assessment combined with manual penetration testing across an agreed set of assets to identify real, verifiable security issues.',
    intro: [
      'VAPT combines two activities. A vulnerability assessment identifies and catalogues weaknesses across a defined set of assets. Penetration testing then attempts to verify selected weaknesses to show what an attacker could realistically do.',
      TOOLS,
    ],
    audience: [
      'Businesses that want a broader view of the security of their applications and systems',
      'Teams asked by customers or partners about security testing',
      'Organisations that want a baseline before improving their security',
    ],
    scope: [
      'Web applications, APIs, hosts and network ranges listed in the written scope',
      'Discovery and enumeration of in-scope services',
      'Vulnerability identification and manual verification',
      'Controlled verification of selected issues, within the permitted techniques',
    ],
    approach: [
      { title: 'Define scope', text: 'We record the assets, exclusions, testing windows, permitted techniques, emergency contacts and stop conditions in writing, together with authorisation.' },
      { title: 'Assess', text: 'We enumerate the in-scope attack surface and run assessment tools, then review the results by hand.' },
      { title: 'Verify', text: 'Within the rules of engagement we verify selected issues to confirm impact.' },
      { title: 'Report', text: 'We document verified findings and prioritised remediation recommendations.' },
    ],
    deliverables: [
      'A written report with an executive summary',
      'Verified findings with supporting evidence',
      'Severity where justified, potential impact and remediation recommendations',
    ],
    limitations: [
      'Only assets listed in the written scope are tested; see the VAPT scope page.',
      'Denial-of-service, phishing, destructive actions and other excluded activities are not performed unless separately authorised in writing.',
      NO_GUARANTEE,
      RETEST,
    ],
    requirements: [AUTH, 'Confirmed ownership or control of every in-scope asset', 'Emergency contact details for the testing window'],
    faqs: [
      { q: 'What is the difference between a vulnerability assessment and a penetration test?', a: 'An assessment identifies weaknesses broadly. A penetration test verifies selected weaknesses to show real impact. VAPT includes both.' },
      { q: 'Can you test systems we do not own?', a: 'No. We only test assets the client owns or is authorised in writing to test.' },
      { q: 'Does the report give us a certification or compliance approval?', a: 'No. A report documents testing and findings. GreyNod Labs does not offer compliance certification.' },
    ],
    relatedArticles: ['beginners-guide-penetration-testing', 'common-web-vulnerabilities'],
    hasPage: true,
    needsConfirmation: true,
    seo: {
      title: 'VAPT: Vulnerability Assessment and Penetration Testing',
      description:
        'Authorised VAPT from GreyNod Labs: vulnerability assessment and manual penetration testing with verified findings and remediation recommendations.',
    },
  },
  {
    id: 'svc-external-pentest',
    slug: 'external-penetration-testing',
    title: 'External Penetration Testing',
    cardTitle: 'External Penetration Testing',
    category: 'security',
    status: 'published',
    icon: 'radar',
    summary: 'Authorised testing of internet-facing assets from the viewpoint of an outside attacker.',
    intro: [
      'External penetration testing assesses assets reachable from the internet, such as websites and servers, the way an outside attacker would approach them.',
      TOOLS,
    ],
    audience: ['Businesses with websites, servers or services exposed to the internet'],
    scope: [
      'Domains, hosts and services listed in the written scope',
      'Enumeration of exposed services and identification of vulnerabilities',
      'Manual verification of selected issues within the permitted techniques',
    ],
    approach: [
      { title: 'Agree scope and authorisation', text: 'Targets, testing windows, permitted techniques, exclusions and contacts are documented in writing first.' },
      { title: 'Assess and verify', text: 'We enumerate and test the in-scope assets and verify the findings.' },
      { title: 'Report', text: 'We deliver verified findings, potential impact and remediation recommendations.' },
    ],
    deliverables: ['A written report with verified findings and supporting evidence', 'Severity where justified and remediation recommendations'],
    limitations: ['Only listed assets are tested; third-party systems are excluded unless separately authorised in writing.', NO_GUARANTEE, RETEST],
    requirements: [AUTH, 'Confirmed ownership of every in-scope domain and host'],
    faqs: [{ q: 'Do you test third-party services we use?', a: 'Not unless the third party authorises it in a separate written scope.' }],
    hasPage: true,
    needsConfirmation: true,
    seo: {
      title: 'External Penetration Testing',
      description:
        'Authorised external penetration testing of internet-facing assets by GreyNod Labs, with verified findings and remediation recommendations.',
    },
  },
  {
    id: 'svc-internal-pentest',
    slug: 'internal-network-penetration-testing',
    title: 'Internal Network Penetration Testing',
    cardTitle: 'Internal Network Penetration Testing',
    category: 'security',
    status: 'published',
    icon: 'server',
    summary: 'Authorised testing of an internal network to understand what an attacker with internal access could reach.',
    intro: [
      'Internal network penetration testing simulates an attacker, or a malicious insider, who already has access to the internal network, and assesses what they could discover and reach.',
      TOOLS,
    ],
    audience: ['Businesses with internal networks, office systems or internal applications'],
    scope: [
      'Internal hosts, ranges and services listed in the written scope',
      'Identification and manual verification of weaknesses reachable from the agreed access point',
    ],
    approach: [
      { title: 'Agree scope and access', text: 'The agreed access method, targets, windows, permitted techniques, exclusions and stop conditions are documented in writing first.' },
      { title: 'Assess and verify', text: 'We test the in-scope systems and verify findings with minimal impact.' },
      { title: 'Report', text: 'We deliver verified findings, potential impact and remediation recommendations.' },
    ],
    deliverables: ['A written report with verified findings and supporting evidence', 'Severity where justified and remediation recommendations'],
    limitations: ['Persistence, malware deployment, denial-of-service and physical testing are excluded unless separately authorised in writing.', NO_GUARANTEE, RETEST],
    requirements: [AUTH, 'An agreed way to access the internal network', 'Emergency contacts for the testing window'],
    faqs: [{ q: 'Do you need to be on site?', a: 'The access method is decided during scoping and recorded in the written scope.' }],
    hasPage: true,
    needsConfirmation: true,
    seo: {
      title: 'Internal Network Penetration Testing',
      description:
        'Authorised internal network penetration testing from GreyNod Labs, with verified findings and remediation recommendations.',
    },
  },
  {
    id: 'svc-wordpress-security',
    slug: 'wordpress-security-assessment',
    title: 'WordPress Security Assessment',
    cardTitle: 'WordPress Security Assessment',
    category: 'security',
    status: 'published',
    icon: 'globe',
    summary: 'An authorised review of a WordPress site’s configuration, plugins, themes and access for security weaknesses.',
    intro: [
      'WordPress sites are made up of core software, themes and plugins that need ongoing attention. A WordPress security assessment reviews how your site is set up and looks for weaknesses within the agreed scope.',
      TOOLS,
    ],
    audience: ['Owners of WordPress and WooCommerce websites', 'Businesses that want an independent review of a site built by someone else'],
    scope: [
      'WordPress core, theme and plugin versions and configuration',
      'User roles, login and access settings',
      'Exposed functionality and common misconfigurations',
      'Custom code, where it is part of the agreed scope',
    ],
    approach: [
      { title: 'Agree scope and authorisation', text: 'We confirm the site, environment and permitted techniques in writing before testing.' },
      { title: 'Assess', text: 'We review the configuration and test the site manually and with suitable tools.' },
      { title: 'Report', text: 'We deliver verified findings and remediation recommendations.' },
    ],
    deliverables: ['A written report with verified findings and supporting evidence', 'Remediation recommendations you or your developer can act on'],
    limitations: ['The hosting provider’s infrastructure is out of scope unless separately authorised.', NO_GUARANTEE, RETEST],
    requirements: [AUTH, 'Access details agreed for the assessment, such as a staging copy or test accounts'],
    faqs: [{ q: 'Can you also fix the issues?', a: 'Remediation guidance is part of the report. Applying fixes can be discussed separately.' }],
    hasPage: true,
    needsConfirmation: true,
    seo: {
      title: 'WordPress Security Assessment',
      description:
        'Authorised WordPress security assessment from GreyNod Labs covering configuration, plugins, themes and access, with verified findings and recommendations.',
    },
  },
  {
    id: 'svc-shopify-security',
    slug: 'shopify-security-review',
    title: 'Shopify Security and Configuration Review',
    cardTitle: 'Shopify Security & Configuration Review',
    category: 'security',
    status: 'published',
    icon: 'shopping-bag',
    summary: 'A review of how your Shopify store is configured and customised, to identify security and configuration weaknesses you control.',
    intro: [
      'A Shopify store is hosted and secured by the platform, but each merchant controls its own settings, staff access, installed apps, theme code and integrations. This review looks at the parts you control.',
    ],
    audience: ['Shopify store owners', 'Businesses with a customised theme or several installed apps'],
    scope: [
      'Store settings, staff accounts and permissions',
      'Installed apps and the access they have',
      'Theme and custom code, where included in the agreed scope',
      'Third-party scripts and integrations in scope',
    ],
    approach: [
      { title: 'Agree scope', text: 'We confirm what will be reviewed and obtain the access and written authorisation needed.' },
      { title: 'Review and test', text: 'We review the configuration and test the customisations in scope.' },
      { title: 'Report', text: 'We deliver verified findings and remediation recommendations.' },
    ],
    deliverables: ['A written report with verified findings', 'Configuration and remediation recommendations'],
    limitations: [
      'Shopify’s own platform and infrastructure are out of scope; only merchant-controlled configuration and customisations are reviewed.',
      NO_GUARANTEE,
      RETEST,
    ],
    requirements: ['Written authorisation from the store owner', 'The access agreed for the review, for example a staff account with suitable permissions'],
    faqs: [{ q: 'Do you test Shopify itself?', a: 'No. We review the configuration and customisations that you control as the merchant.' }],
    hasPage: true,
    needsConfirmation: true,
    seo: {
      title: 'Shopify Security and Configuration Review',
      description:
        'A security and configuration review of your Shopify store from GreyNod Labs, covering staff access, apps, theme code and integrations you control.',
    },
  },

  /* ------------------- Development and digital services ------------------- */
  {
    id: 'svc-web-development',
    slug: 'web-development',
    title: 'Website Development',
    cardTitle: 'Website Development',
    category: 'web',
    status: 'published',
    icon: 'code',
    summary: 'Business websites designed and developed around your content, brand and goals, including custom designs and custom content management where needed.',
    intro: [
      'We design and develop business websites with a custom UI, from simple company sites to sites with customer-focused features and a custom CMS for managing content.',
      'The right approach depends on your content, your team and how often the site will change; we discuss this with you before starting.',
    ],
    audience: ['Businesses that need a new website or a redesign of an existing one', 'Organisations and community groups that need an online presence'],
    scope: [
      'Custom website design and development',
      'Customer-focused features agreed in the brief',
      'A custom CMS for managing website content, where agreed',
      'SEO setup as part of the build, where agreed',
    ],
    approach: [
      { title: 'Discover', text: 'We clarify goals, audience, content and requirements.' },
      { title: 'Design and build', text: 'We design and develop the site, with reviews along the way.' },
      { title: 'Launch and hand over', text: 'We test, launch and hand over what was agreed.' },
    ],
    deliverables: ['The website described in the agreed quotation', 'Handover of the agreed deliverables'],
    limitations: [
      'Hosting, domain and third-party service costs are agreed separately.',
      'Timelines depend on scope and on how quickly content and feedback are provided.',
    ],
    requirements: ['A clear brief and a decision-maker for approvals', 'Content and brand assets, or agreement on who will produce them'],
    faqs: [{ q: 'Can you redesign an existing website?', a: 'Yes. We start by reviewing the current site and agreeing what should change.' }],
    hasPage: true,
    needsConfirmation: true,
    seo: {
      title: 'Website Development',
      description:
        'Business website design and development by GreyNod Labs, including custom UI, custom CMS and SEO setup where agreed.',
    },
  },
  {
    id: 'svc-shopify',
    slug: 'shopify',
    title: 'E-commerce and Shopify Store Development',
    cardTitle: 'E-commerce & Shopify Store Development',
    enquiryLabel: 'E-commerce / Shopify Store Development',
    category: 'web',
    status: 'published',
    icon: 'shopping-bag',
    summary: 'Online stores built on Shopify or WooCommerce, with a custom UI, SEO setup and payment gateway integration where required.',
    intro: [
      'We build and customise online stores on Shopify and WooCommerce, from store setup and a custom storefront UI to SEO and payment gateway integration.',
    ],
    audience: ['Brands launching an online store', 'Existing store owners who want a better storefront'],
    scope: [
      'Shopify and WooCommerce store development',
      'Custom UI for the storefront',
      'SEO setup',
      'Payment gateway integration, where required',
    ],
    approach: [
      { title: 'Plan the store', text: 'We agree catalogue, pages, payments and shipping needs.' },
      { title: 'Build and customise', text: 'We configure the store and develop the custom UI.' },
      { title: 'Test and launch', text: 'We test the buying flow end to end before go-live.' },
    ],
    deliverables: ['A working online store as described in the agreed quotation', 'Handover guidance for managing the store'],
    limitations: [
      'Shopify, hosting, app and payment-processing fees are paid to the respective providers.',
      'Store policies and legal pages must be supplied or reviewed by the merchant.',
      'We do not guarantee sales, traffic or search rankings.',
    ],
    requirements: ['A Shopify account or WordPress hosting, or agreement on who will set it up', 'Product data, imagery and brand assets'],
    faqs: [{ q: 'Which payment gateways do you integrate?', a: 'This depends on the platform and your region. We confirm the gateway during scoping.' }],
    relatedArticles: ['choosing-shopify-woocommerce-or-custom'],
    hasPage: true,
    needsConfirmation: true,
    seo: {
      title: 'E-commerce and Shopify Store Development',
      description:
        'Shopify and WooCommerce store development from GreyNod Labs: custom UI, SEO setup and payment gateway integration.',
    },
  },
  {
    id: 'svc-website-maintenance',
    slug: 'website-maintenance',
    title: 'Website Maintenance',
    cardTitle: 'Website Maintenance',
    category: 'web',
    status: 'published',
    icon: 'wrench',
    summary: 'Ongoing updates, fixes and content changes to keep your website current and working.',
    intro: [
      'Websites need regular attention: software updates, content changes and fixes. We provide maintenance on terms agreed with you.',
    ],
    audience: ['Businesses without an in-house web team', 'Owners of sites we built, or of sites we have reviewed'],
    scope: ['Software, plugin and dependency updates', 'Content and minor design changes', 'Bug fixes', 'Other tasks agreed in writing'],
    approach: [
      { title: 'Review', text: 'We review the current state of the site and agree what maintenance will cover.' },
      { title: 'Maintain', text: 'We carry out the agreed work.' },
      { title: 'Report', text: 'We tell you what was changed.' },
    ],
    deliverables: ['The agreed maintenance tasks', 'A summary of changes made'],
    limitations: ['Maintenance reduces risk but cannot guarantee a site will never be compromised or go offline.', 'Scope and response expectations are agreed before work starts.'],
    requirements: ['Access to the site, hosting and relevant accounts', 'A named contact for approvals'],
    faqs: [{ q: 'Do you maintain sites you did not build?', a: 'Possibly. We review the site first and confirm whether we can maintain it.' }],
    relatedArticles: [],
    hasPage: true,
    needsConfirmation: true,
    seo: {
      title: 'Website Maintenance',
      description:
        'Website maintenance from GreyNod Labs: updates, fixes and content changes agreed with you to keep your site current and working.',
    },
  },
  {
    id: 'svc-seo',
    slug: 'seo-setup-optimization',
    title: 'SEO Setup and Optimization',
    cardTitle: 'SEO Setup & Optimization',
    category: 'web',
    status: 'published',
    icon: 'radar',
    summary: 'Technical and on-page SEO foundations so search engines can crawl, understand and index your website.',
    intro: [
      'SEO setup covers the technical and on-page foundations of a website: how pages are titled and described, how search engines find and read them, and how the site is structured.',
      'SEO is gradual and depends on many factors outside our control. We do not guarantee rankings or traffic.',
    ],
    audience: ['Businesses launching a new site or store', 'Owners of existing sites that need their SEO foundations reviewed'],
    scope: [
      'Page titles, descriptions and heading structure',
      'Sitemap and robots configuration',
      'Structured data where appropriate',
      'Search Console setup, where access is provided',
    ],
    approach: [
      { title: 'Review', text: 'We review the current site and agree priorities.' },
      { title: 'Implement', text: 'We make the agreed technical and on-page changes.' },
      { title: 'Hand over', text: 'We explain what was changed and what to monitor.' },
    ],
    deliverables: ['The agreed SEO setup changes', 'A short summary of what was done'],
    limitations: ['No guaranteed rankings, traffic or timelines.', 'Results depend on competition, content quality and search-engine decisions.'],
    requirements: ['Access to the website and relevant accounts', 'A clear idea of your products, services and audience'],
    faqs: [{ q: 'Can you guarantee first-page rankings?', a: 'No. Nobody can. We build a sound foundation and you can measure progress over time.' }],
    hasPage: true,
    needsConfirmation: true,
    seo: {
      title: 'SEO Setup and Optimization',
      description:
        'SEO setup and optimization from GreyNod Labs: technical and on-page foundations for your website, with no guarantee of rankings or traffic.',
    },
  },
];
