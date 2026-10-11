import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { SITE } from '@/content/site';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = buildMetadata({
  title: 'VAPT Scope and Rules of Engagement',
  description: 'How GreyNod Labs approaches authorised vulnerability assessment and penetration testing: written authorisation, scope, exclusions, reporting and optional retesting.',
  path: '/vapt-scope',
  eyebrow: 'Methodology',
});

export default function Page() {
  return (
    <LegalPage title="VAPT Scope and Rules of Engagement" path="/vapt-scope" intro="GreyNod Labs' general approach to authorised vulnerability assessment and penetration testing.">
      <h2>What this page is</h2>
      <p>This page describes GreyNod Labs&apos; general approach to vulnerability assessment and penetration testing (VAPT). It is not an authorisation. A VAPT engagement happens only under a project-specific agreement and a signed written authorisation, which together set the real scope and rules for that engagement and take priority over this page.</p>

      <h2>Written authorisation first</h2>
      <p>We do not begin testing until we hold written authorisation from the owner of every system in scope. You confirm that you own the systems, or are authorised to instruct us to test them, including systems operated by hosting or platform providers where their rules require notice or approval.</p>

      <h2>What the scope document records</h2>
      <ul>
        <li>the targets in scope, such as domains, applications, APIs or network ranges;</li>
        <li>the testing window;</li>
        <li>the methods and techniques that are permitted, and the accounts or access we will use;</li>
        <li>exclusions;</li>
        <li>emergency contacts for both sides;</li>
        <li>stop conditions, which say when testing must pause or end.</li>
      </ul>

      <h2>Your responsibilities</h2>
      <ul>
        <li>Give accurate scope information and the access we need, such as test accounts, VPN or network access, and documentation.</li>
        <li>Make sure the right people know when testing is happening, and be reachable on the agreed emergency contact.</li>
        <li>Take backups, and tell any providers who need notice.</li>
        <li>Review the report and arrange remediation of any issues found.</li>
      </ul>

      <h2>Excluded unless separately authorised in writing</h2>
      <ul>
        <li>Denial-of-service and load testing.</li>
        <li>Phishing and other social engineering.</li>
        <li>Destructive actions, such as deleting or corrupting data.</li>
        <li>Persistence, meaning leaving access behind, and malware.</li>
        <li>Physical testing.</li>
        <li>Third-party systems that are not covered by the authorisation.</li>
      </ul>

      <h2>How we test</h2>
      <p>Depending on the authorised scope, we combine manual testing and verification with automated tools such as Burp Suite, Nmap, Nuclei, OWASP ZAP, Nessus and SQLmap, and other suitable tools. Not every tool is used in every engagement. We aim to keep our impact on your systems and our access to sensitive data to the minimum needed to verify a finding.</p>

      <h2>Stop conditions and incident escalation</h2>
      <p>We pause and contact you straight away if we see signs of a live compromise or an unrelated incident, if we reach data outside the agreed scope or sensitive data we did not expect, or if our testing appears to be affecting a system&apos;s availability. We resume only when you confirm. Critical findings may be reported to you before the final report, so you can act quickly.</p>

      <h2>Evidence handling</h2>
      <p>We keep evidence to what is needed to demonstrate each finding, avoid copying sensitive data where possible, and treat all evidence as confidential. How long evidence is kept, and how it is deleted or returned, is agreed in the engagement documents.</p>

      <h2>Reporting</h2>
      <p>Our reports contain verified findings with supporting evidence, a severity rating where it can be justified, the impact, and recommended remediation. We can explain the findings to your developers.</p>

      <h2>Remediation and retesting</h2>
      <p>Fixing the issues is your responsibility, and we can advise. Retesting to check that fixes work is optional, is agreed separately, and is not automatically included.</p>

      <h2>Limitations</h2>
      <p>A VAPT engagement covers the agreed scope at a particular point in time. It reduces risk, but we cannot guarantee that all vulnerabilities will be found, or that your systems cannot be compromised afterwards. New vulnerabilities can appear as systems change.</p>

      <p>Commercial terms are in our <a href="/terms">Terms of Service</a> and your quotation. To discuss an engagement, contact <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
    </LegalPage>
  );
}
