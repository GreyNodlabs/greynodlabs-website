import type { Metadata } from 'next';
import { Lock, Mail, MapPin, Phone } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';
import { SITE } from '@/content/site';
import { getEnquiryGroups } from '@/lib/content';
import { PageHero } from '@/components/PageHero';
import { ContactForm } from '@/components/ContactForm';
import { SocialIcon } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbLd } from '@/lib/jsonld';

export const metadata: Metadata = buildMetadata({
  title: 'Contact: Request a Security Assessment or Web Project',
  description: 'Contact GreyNod Labs to request a security assessment, VAPT, web development, Shopify or website maintenance. Enquiries are treated as confidential.',
  path: '/contact',
  eyebrow: 'Contact',
});

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const groups = getEnquiryGroups();
  const match = groups.flatMap((g) => g.options).find((o) => o.value === service)?.value;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])} />
      <PageHero
        eyebrow="Contact"
        title="Let's work together"
        description="Have a project in mind or need a security assessment? Fill in the form to continue on WhatsApp, or reach us directly."
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Contact' }]}
      />
      <section className="section-dark angled bg-grid">
        <div className="container-x grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <ul className="space-y-6">
              <li className="flex gap-3"><Mail className="mt-0.5 text-violet-soft" size={20} aria-hidden="true" /><div><p className="font-bold">Email</p><a className="block break-all text-muted-light hover:text-white" href={`mailto:${SITE.email}`}>{SITE.email}</a><a className="mt-1 block break-all text-muted-light hover:text-white" href={`mailto:${SITE.emailSecondary}`}>{SITE.emailSecondary}</a></div></li>
              <li className="flex gap-3"><Phone className="mt-0.5 text-violet-soft" size={20} aria-hidden="true" /><div><p className="font-bold">WhatsApp / Phone</p><a className="text-muted-light hover:text-white" href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer">{SITE.phoneDisplay}</a></div></li>
              <li className="flex gap-3"><MapPin className="mt-0.5 text-violet-soft" size={20} aria-hidden="true" /><div><p className="font-bold">Location</p><p className="text-muted-light">{SITE.name}<br />{SITE.addressText}</p><a className="mt-1 inline-block text-muted-light underline underline-offset-4 hover:text-white" href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">Get directions on Google Maps</a></div></li>
              <li className="flex gap-3"><Lock className="mt-0.5 text-violet-soft" size={20} aria-hidden="true" /><div><p className="font-bold">Confidentiality</p><p className="text-muted-light">Discuss your application, infrastructure or assessment needs confidentially. Security testing only ever starts after written authorisation.</p></div></li>
            </ul>
            <ul className="mt-8 flex gap-2.5">
              {SITE.socials.map((s) => (
                <li key={s.id}><a href={s.url} target="_blank" rel="noopener noreferrer me" aria-label={`${SITE.name} on ${s.label}`} className="grid size-10 place-items-center rounded-full border border-white/15 text-muted-light hover:border-violet-soft hover:text-white"><SocialIcon id={s.id} /></a></li>
              ))}
            </ul>
          </div>
          <div className="card-dark p-6 sm:p-8">
            <ContactForm groups={groups} variant="full" defaultService={match ?? ''} />
          </div>
        </div>
      </section>
    </>
  );
}
