import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { SITE } from '@/content/site';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy',
  description: 'How the GreyNod Labs website handles information, including the WhatsApp contact form, hosting records, cookies and third-party providers.',
  path: '/privacy',
  eyebrow: 'Legal',
});

export default function Page() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy" intro="How information is handled when you use this website or contact GreyNod Labs.">
      <h2>Scope of this policy</h2>
      <p>This policy explains how information is handled when you visit this website, use its contact form, or get in touch with GreyNod Labs. It describes what the website&apos;s own code does, which we have checked, and it identifies the separate providers that process information under their own policies. It is a general statement and does not replace any confidentiality terms in a signed agreement.</p>

      <h2>The contact form and WhatsApp</h2>
      <ul>
        <li>The form on this website does not send what you type to a GreyNod server or database. The website code makes no request to submit the form and does not store the details in your browser.</li>
        <li>When you press the button, your browser builds a message from the name, email, service and project details you entered, and opens WhatsApp (<code>wa.me</code>) with that message pre-filled. This only <em>prepares</em> the message on your device.</li>
        <li>GreyNod Labs receives the message only if you then press Send in WhatsApp. Nothing reaches us before that.</li>
        <li>Once sent, the message is handled by WhatsApp (Meta) under its own terms and privacy policy, as well as by us.</li>
      </ul>

      <h2>Contact details shown on this website</h2>
      <p>The website publishes our business contact details: {SITE.email}, {SITE.phoneDisplay} (phone and WhatsApp) and {SITE.location}. If you email, call or message us, we receive the information you choose to give us.</p>

      <h2>What the website code does and does not do</h2>
      <ul>
        <li>As at the date above, the website does not include analytics, advertising or tracking scripts, does not use third-party embedded content, and does not set cookies or use browser storage of its own.</li>
        <li>Fonts and images are served from the website itself rather than from third-party font or image services.</li>
        <li>We have not verified settings that exist only at the hosting-provider level (see below), and we do not claim anything about them here.</li>
      </ul>

      <h2>Hosting, security logs and similar technical records</h2>
      <p>Like most websites, this one is served by a hosting provider and may use a content delivery network. Providers of this kind commonly keep technical records, such as IP addresses, request times, requested pages and browser details, to run and secure the service, and some offer optional analytics. These records are held by the provider under its own policy, and their content and retention are not set by this website&apos;s code. We will name the provider and any analytics tool here once confirmed, and update this page if analytics are added.</p>

      <h2>Third parties you may reach from this website</h2>
      <ul>
        <li><strong>WhatsApp (Meta)</strong>, if you message us there.</li>
        <li><strong>Your email provider</strong>, if you email us.</li>
        <li><strong>Social platforms</strong> (Instagram, LinkedIn, GitHub), if you open our profiles. They may collect information about your visit under their own policies.</li>
        <li><strong>Client and project websites</strong> that we link to, which are run by their owners.</li>
      </ul>
      <p>These providers may process information outside India. We do not control their practices.</p>

      <h2>Why we use information</h2>
      <p>We use the information you send us to reply to your enquiry, prepare quotations, carry out agreed work, keep records of our engagements, meet legal obligations, and protect our systems and rights. We do not sell your information.</p>

      <h2>Client projects and security assessments</h2>
      <p>When we work on a project, we handle the information you give us for that work. Assessment data and findings are confidential and used only for the engagement. Testers aim to access and keep only the minimum data needed to show a finding. Specific handling of project data, including how long it is kept, is set out in your quotation or agreement.</p>

      <h2>Retention</h2>
      <p>We keep enquiry and project information for as long as it is needed for the purposes above and to meet legal or accounting requirements. We have not set fixed retention periods for this page. Messages held by WhatsApp or other providers follow their own retention.</p>

      <h2>Security</h2>
      <p>The website is served over HTTPS and sends standard security headers. We take reasonable steps to protect information we hold, but no system or transmission method is completely secure. Please do not send passwords, payment card numbers or other sensitive data in an enquiry.</p>

      <h2>Your rights and choices</h2>
      <p>Depending on applicable law, including India&apos;s data protection law, you may be able to ask to access, correct or delete information we hold about you, or to withdraw consent you have given. Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> with your request and we will respond as the law requires. We cannot delete messages held by WhatsApp or other providers on their systems; contact them for that.</p>

      <h2>Children</h2>
      <p>This website is for businesses and is not directed at children. We do not knowingly collect information from children.</p>

      <h2>Changes to this policy</h2>
      <p>We will update this page if the website&apos;s handling of information changes, for example if analytics are added or a hosting provider is confirmed.</p>

      <h2>Contact</h2>
      <p>Questions about privacy: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
    </LegalPage>
  );
}
