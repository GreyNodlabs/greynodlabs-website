import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { SITE } from '@/content/site';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = buildMetadata({
  title: 'Terms of Service',
  description: 'The terms that apply to the GreyNod Labs website and to cybersecurity and website development services, including payment, cancellation and refund terms.',
  path: '/terms',
  eyebrow: 'Legal',
});

export default function Page() {
  return (
    <LegalPage title="Terms of Service" path="/terms" intro="Terms for using this website and for working with GreyNod Labs on cybersecurity and website development projects.">
      <h2>About these terms</h2>
      <p>These terms apply to your use of this website and to the cybersecurity and website development services offered under the GreyNod Labs name from {SITE.location}. By using the website or asking us to quote or carry out work, you agree to them. They are general terms: a signed quotation, project agreement or written authorisation for a specific engagement takes priority over these terms for that engagement, where it says something different.</p>
      <p>The legal entity or person that contracts with you is named in your quotation or agreement. These terms do not themselves state a company registration or other legal status for GreyNod Labs.</p>

      <h2>Using this website</h2>
      <ul>
        <li>The website gives general information about our services. It is not professional advice for your particular systems or business.</li>
        <li>You must not try to gain unauthorised access to the website, its hosting or related systems, disrupt it, or use it for anything unlawful.</li>
        <li>We try to keep the content accurate but may change or remove it at any time. Project listings describe work we have done and are not a promise of similar results.</li>
        <li>Links to other websites, including client sites and social platforms, are provided for convenience. We do not control them.</li>
      </ul>

      <h2>Enquiries, quotations and project agreements</h2>
      <p>Sending an enquiry, whether through the contact form, WhatsApp, email or phone, does not create a contract. Work starts only after we have given you a written quotation or agreement describing the scope, deliverables, timeline and price, and you have accepted it. For security testing, written authorisation is also required (see our <a href="/vapt-scope">VAPT scope and rules of engagement</a>).</p>

      <h2>Payment</h2>
      <ul>
        <li><strong>Standard terms.</strong> Unless your quotation or agreement says otherwise, 50% of the quoted price is payable in advance, before work starts, and the remaining 50% is payable on completion.</li>
        <li><strong>Completion.</strong> Completion means delivery of the deliverables listed in the approved quotation, meeting the acceptance criteria stated in it.</li>
        <li><strong>Third-party costs.</strong> Costs such as domain names, hosting, paid themes or plugins, payment gateway fees and similar are separate unless the quotation says they are included.</li>
        <li><strong>Taxes and other charges.</strong> Whether taxes or other charges apply, and any consequence of late payment, will be stated in your quotation or agreement where relevant.</li>
      </ul>

      <h2>Cancellation and refunds</h2>
      <ul>
        <li><strong>Advance payments.</strong> Our intended policy is that the advance is not refundable once work has started. This applies subject to applicable law and to any rights you have that cannot be excluded.</li>
        <li><strong>Before work starts.</strong> If you cancel before work has started, any refund is handled as set out in the quotation or agreed with us in writing.</li>
        <li><strong>After work has started.</strong> If you cancel or end the engagement, you remain responsible for work already completed and for third-party costs already committed. We will confirm in writing how any amount owed or returned has been worked out.</li>
        <li><strong>If we cannot deliver.</strong> If we are unable to deliver agreed work for reasons within our control, we will discuss a fair remedy with you, which may include correcting the work or a refund where the law requires one.</li>
      </ul>

      <h2>Your responsibilities and delays</h2>
      <ul>
        <li>You will give us accurate information, content, access, approvals and feedback when we reasonably need them.</li>
        <li>You confirm that you own, or are authorised to instruct us on, every website, application, account and system we are asked to test or work on, and that content you supply does not infringe anyone&apos;s rights.</li>
        <li>Delays on your side can move delivery dates. We are not responsible for delay caused by missing information, access or approvals.</li>
      </ul>

      <h2>Scope changes and additional work</h2>
      <p>Work outside the approved scope is quoted separately and starts only once you approve it in writing. Requests that change the agreed scope may also change the price and timeline.</p>

      <h2>Intellectual property</h2>
      <ul>
        <li><strong>Custom deliverables.</strong> Once you have paid in full, you receive ownership of, or a licence to use, the custom deliverables we create for you, in the way set out in your quotation or agreement.</li>
        <li><strong>Reusable components.</strong> We keep our rights in general-purpose components, tools, techniques and know-how that are not specific to your business, and may reuse them.</li>
        <li><strong>Pre-existing material.</strong> Each party keeps what it owned before the engagement, including your content, branding and data.</li>
        <li><strong>Third-party and open-source components.</strong> These stay under their own licences, which may carry conditions or costs. Platforms such as Shopify, WordPress and WooCommerce are licensed by their providers, not by us.</li>
      </ul>

      <h2>Confidentiality and use of your materials</h2>
      <p>We treat information about your business, systems, assessment data and findings as confidential, and use materials you give us only to deliver the agreed work. We disclose them only where you authorise it or the law requires it. We may describe a completed public project, such as a live website you have approved or that is publicly available, in our portfolio, and we will remove it if you reasonably ask us to.</p>

      <h2>Third-party platforms and hosting</h2>
      <p>Our work may depend on third-party platforms, hosting, payment gateways, app providers and similar services. Their availability, features, pricing, security and terms are outside our control, and changes they make may affect your website or store.</p>

      <h2>Limits of cybersecurity testing</h2>
      <p>A security assessment covers an agreed scope at a particular point in time, using the methods and tools agreed for it. It reduces risk but cannot guarantee that every vulnerability has been found, or that a system will not be compromised in future. We do not guarantee particular search rankings, traffic, sales or other business results from development or SEO work.</p>

      <h2>Liability</h2>
      <p>We will carry out services with reasonable skill and care. To the extent permitted by law, we are not liable for indirect or consequential losses, such as lost profits, lost business or loss of data that you could have protected by taking backups. Nothing in these terms limits or excludes liability that cannot lawfully be limited or excluded. Any financial limit on liability for a particular engagement will be stated in your quotation or agreement.</p>

      <h2>Suspension and termination</h2>
      <p>Either party may end an engagement as set out in the quotation or agreement. We may pause or end work where payment is overdue, where we do not have the authorisation we need, where continuing would be unlawful or unsafe, or where information or access we need is not provided. Ending an engagement does not affect amounts already due, confidentiality, or intellectual-property terms that are meant to continue.</p>

      <h2>Governing law and disputes</h2>
      <p>These terms are governed by the laws of India. We would like to resolve any disagreement by talking to you first. If that does not work, the courts at Kozhikode, Kerala, India have jurisdiction where they are competent to hear the matter, subject to any dispute-resolution terms in a signed agreement and to any mandatory rights or forums available to you under law.</p>

      <h2>Changes to these terms</h2>
      <p>We may update these terms from time to time. The version on this page applies to your use of the website. Terms agreed in writing for a project stay as agreed.</p>

      <h2>Contact</h2>
      <p>Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or message us on WhatsApp at {SITE.phoneDisplay}. We are based in {SITE.location}.</p>
    </LegalPage>
  );
}
