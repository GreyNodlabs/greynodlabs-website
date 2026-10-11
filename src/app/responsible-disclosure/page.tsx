import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { SITE } from '@/content/site';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = buildMetadata({
  title: 'Responsible Disclosure',
  description: 'How to report a security issue affecting GreyNod Labs, what we ask of researchers, and what this policy does and does not authorise.',
  path: '/responsible-disclosure',
  eyebrow: 'Legal',
});

export default function Page() {
  return (
    <LegalPage title="Responsible Disclosure" path="/responsible-disclosure" intro="How to report a security issue affecting GreyNod Labs, and what we ask of you.">
      <h2>This page does not authorise testing</h2>
      <p>Nothing on this page gives you permission to test, scan or probe any system, whether it belongs to GreyNod Labs, our clients or anyone else. Testing requires prior written authorisation and an agreed scope. Testing without authorisation may be unlawful, and this page does not change that.</p>

      <h2>What is in scope</h2>
      <p>Only assets owned by GreyNod Labs, or that the owner has explicitly authorised in writing for testing, are eligible. This website, at greynodlabs.com, is ours. Client websites and third-party platforms are not eligible for testing under this page.</p>

      <h2>How to report</h2>
      <p>Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> with the subject &quot;Security report&quot;. Please include:</p>
      <ul>
        <li>what you found and where (URL, feature or system);</li>
        <li>clear steps to reproduce it;</li>
        <li>the impact you believe it has;</li>
        <li>how we can reach you, and whether you would like to be acknowledged.</li>
      </ul>
      <p>If you come across a possible issue by chance, please report it without exploring it further.</p>

      <h2>Safe reporting and minimal verification</h2>
      <ul>
        <li>Verify only as far as needed to show that the issue is real. Use your own accounts and data where possible.</li>
        <li>Do not access, copy, keep or share more data than the minimum needed. Stop and tell us straight away if you encounter personal or sensitive data.</li>
        <li>Stop and tell us if anything you do affects the availability or integrity of a service.</li>
      </ul>

      <h2>Not permitted</h2>
      <ul>
        <li>Denial-of-service or load testing.</li>
        <li>Phishing, social engineering or physical attacks.</li>
        <li>Destructive actions, such as modifying or deleting data.</li>
        <li>Persistence, such as leaving backdoors, and any use of malware.</li>
        <li>Unnecessary access to sensitive data, or using access you gained to reach other systems.</li>
        <li>Testing third-party systems, or any system you are not authorised to test.</li>
      </ul>

      <h2>Confidentiality and coordinated remediation</h2>
      <p>We will treat your report as confidential and use it to fix the issue. Please keep the details private until we have had a reasonable opportunity to fix it, and talk to us before disclosing publicly. We may ask you for more information, and may ask you to confirm a fix.</p>

      <h2>Acknowledgement</h2>
      <p>If you would like credit, tell us how you would like to be named. Acknowledgement is optional and at our discretion, and we will not name you without your agreement.</p>

      <h2>What we do not promise</h2>
      <p>We do not offer a bounty or reward, and we do not promise a particular response or fix time. We cannot promise immunity from legal action or any automatic safe harbour. We will consider each report on its own facts.</p>

      <h2>Clients and their systems</h2>
      <p>If you find an issue in a client&apos;s website that we built or maintain, report it to us in the same way, without testing further, and we will pass it to the client. Authorised client engagements are covered by our <a href="/vapt-scope">VAPT scope and rules of engagement</a>.</p>
    </LegalPage>
  );
}
